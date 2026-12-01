"""Integration assertions against a disposable PostgreSQL database."""

import concurrent.futures
import json
import subprocess
import sys
import uuid

PSQL = sys.argv[1]


def query(sql, error=None):
    run = subprocess.run([PSQL, "-XqAt", "-v", "ON_ERROR_STOP=1", "-c", sql],
                         text=True, capture_output=True)
    if error:
        assert run.returncode != 0 and error in run.stderr, run.stderr
    else:
        assert run.returncode == 0, run.stderr
    return run.stdout.strip()


def user(channel, confirmed=True):
    user_id = str(uuid.uuid4())
    query(f"insert into auth.users values('{user_id}', {'now()' if confirmed else 'null'})")
    if not confirmed:
        query(f"select public.wv_profile('{user_id}')", "EMAIL_UNVERIFIED")
        return user_id
    query(f"set role service_role; select public.wv_profile('{user_id}')")
    challenge = json.loads(query(
        f"select public.wv_challenge('{user_id}', '{channel}', 'Test channel', '{uuid.uuid4().hex * 2}')"
    ))["id"]
    query(f"select public.wv_verify_attempt('{user_id}', '{challenge}')")
    assert query(f"select public.wv_finish_verification('{user_id}', '{challenge}', true)") == "t"
    query(f"select public.wv_finish_verification('{user_id}', '{challenge}', true)", "CHALLENGE_EXPIRED")
    return user_id


def submission(owner, channel, source_id, original=True):
    values = json.dumps({"id": source_id, "channelId": channel, "title": "Analysis fixture",
                         "description": "Isolated database fixture", "publishedAt": "2026-01-01T00:00:00Z",
                         "duration": "PT128S", "embeddable": False})
    key = uuid.uuid4()
    sql = f"select public.wv_submit('{owner}','{key}', '{values}', '', false, 'consent-test')"
    row = json.loads(query(sql))
    assert row == json.loads(query(sql))
    submission_id = row["id"]
    if original:
        query(f"""insert into storage.objects(bucket_id,name,metadata) values
              ('worldview-source','{owner}/{submission_id}/original','{{"size":4096}}')""")
    return submission_id


def admit(user_id, submission_id, source_id, error=None):
    result = query(f"select public.wv_admit('{user_id}','{submission_id}','{source_id}')", error)
    if not error:
        return json.loads(result)


def stage(channel, account, index):
    source = f"video{index:06}"
    return account, submission(account, channel, source), source


query("select public.wv_gate(gen_random_uuid())", "ADMISSION_PAUSED")
channels = [f"UC{index:022}" for index in range(1, 8)]
query("""update public.system_limits set admission_mode='PUBLIC',circuit_breaker=false,model_route_enabled=true,
      ai_disclosure_version='consent-test',ai_disclosure_text='Isolated database test fixture.',
      per_video_cost_limit_micros=1000,daily_cost_limit_micros=10000""")
owners = [user(channel) for channel in channels]
second = user(channels[0])
unverified = user(channels[1], confirmed=False)
for owner, channel in ((owners[0], channels[0]), (second, channels[0])):
    assert query(f"select count(*) from public.verified_channels where user_id='{owner}' and channel_id='{channel}'") == "1"

missing = submission(owners[-1], channels[-1], "missing0000", original=False)
admit(owners[-1], missing, "missing0000", "SOURCE_REQUIRED")
admit(unverified, missing, "missing0000", "SUBMISSION_NOT_FOUND")

shared = [stage(channels[0], account, index) for index, account in enumerate([owners[0], second, owners[0]], 1)]
known = admit(*shared[0])
assert admit(*shared[0]) == known
assert admit(*shared[1])["jobId"] != known["jobId"]
admit(*shared[2], error="CHANNEL_LIMIT")
same_video = """
select public.wv_submit('%s',gen_random_uuid(),'{"id":"video000001","channelId":"%s","title":"x",
"description":"x","publishedAt":"2026-01-01T00:00:00Z","duration":"PT128S","embeddable":true}','',false,'consent-test')
""" % (second, channels[0])
query(same_video, "DUPLICATE_VIDEO")
assert query("select used from public.free_analysis_daily_counters where scope_key='*'") == "2"

entries = [stage(channel, owner, index) for index, (channel, owner) in enumerate(
    [(ch, owner) for ch, owner in zip(channels[1:6], owners[1:6]) for _ in range(2)], 10
)]
def concurrent_admit(entry):
    sql = "select public.wv_admit('%s','%s','%s')" % entry
    run = subprocess.run([PSQL, "-XqAt", "-v", "ON_ERROR_STOP=1", "-c", sql], text=True, capture_output=True)
    return run.returncode, run.stderr


with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
    responses = list(executor.map(concurrent_admit, entries))
assert sum(not status for status, _ in responses) == 8, responses
assert all("GLOBAL_LIMIT" in err for status, err in responses if status), responses
assert query("select used from public.free_analysis_daily_counters where scope_key='*'") == "10"
assert query("select count(*) from public.free_analysis_usage") == "10"
assert query("select min(used)>0 and max(used)<=2 from public.free_analysis_daily_counters where scope_key<>'*'") == "t"

account = owners[0]
other = owners[-1]
known_id = known["jobId"]
for expected, uid in [("1", account), ("0", other)]:
    result = query(f"""set role authenticated; set request.jwt.claim.sub='{uid}';
                       select count(id) from public.analysis_runs where id='{known_id}'""")
    assert result == expected, result
query(f"set role authenticated; set request.jwt.claim.sub='{account}'; update public.analysis_runs set state='COMPLETE'", "permission denied")
query("set role authenticated; select public.wv_gate(gen_random_uuid())", "permission denied")
query("set role anon; select id from public.profiles", "permission denied")

burst = f"""select public.wv_rate('{account}', 'ISOLATED_RATE_TEST', 1, '1 hour')"""
query(burst)
query(burst, "RATE_LIMITED")
quota = json.loads(query(f"set time zone 'Asia/Shanghai'; select public.wv_quota('{account}')"))
assert quota["globalRemaining"] == 0 and quota["channelRemaining"] == 0
assert query(f"""select (public.wv_quota('{account}')->>'reopensAt')::timestamptz =
                (date_trunc('day',now(),'UTC') + interval '24 hours')""") == "t"

query("insert into public.worker_heartbeats(worker_id,queue,state) values('test-queue-1',1,'WORKER_READY')")
assert not query("select public.wv_claim(1,'test-queue-1',1)")
claim = json.loads(query("select public.wv_claim(1,'test-queue-1',1099511627776)"))
assert not query("select public.wv_claim(1,'test-queue-1',1099511627776)")
query(f"""select public.wv_media_result('{claim['jobId']}','{claim['leaseToken']}',
          'MEDIA_QUEUED','TEST_RETRY',null,null,'{{}}')""")
assert query("select used from public.free_analysis_daily_counters where scope_key='*'") == "10"
assert query("select count(*) from public.free_analysis_usage") == "10"

query("update public.free_analysis_daily_counters set usage_date_utc=usage_date_utc-1; "
      "update public.free_analysis_usage set usage_date_utc=usage_date_utc-1")
quota = json.loads(query(f"set time zone 'Pacific/Auckland'; select public.wv_quota('{account}')"))
assert quota["globalRemaining"] == 10 and quota["channelRemaining"] == 2
assert query(f"select state from public.analysis_runs where id='{known_id}'") in ("MEDIA_QUEUED", "MEDIA_PREPARING")
assert admit(*shared[2])["state"] == "MEDIA_QUEUED"
assert query("select count(*) from public.free_analysis_usage") == "11"

query("update public.system_limits set vip_orders_enabled=true")
campaign = query("""insert into public.coupon_campaigns(name,kind,amount,starts_at,ends_at,max_redemptions,per_user_limit)
  values('test','FULL_COMP',0,now()-interval '1 hour',now()+interval '1 hour',1,1) returning id""")
coupon_hash = "a" * 64
query(f"insert into public.coupon_codes(campaign_id,code_hash,assigned_user_id) values('{campaign}','{coupon_hash}','{account}')")
order_request = f"select row_to_json(public.wv_vip_order('{account}','{shared[0][1]}','{uuid.uuid4()}','{coupon_hash}'))"
order = json.loads(query(order_request))
assert order["payment_state"] == "COMPED" and order["due_cents"] == 0 and order["fulfillment_state"] == "NOT_STARTED"
assert json.loads(query(order_request))["id"] == order["id"]
query(f"select public.wv_vip_order('{second}','{shared[1][1]}','{uuid.uuid4()}','{coupon_hash}')", "COUPON_INELIGIBLE")
query(f"select public.wv_reverse_vip_order('{order['id']}')")
assert query(f"select payment_state from public.orders where id='{order['id']}'") == "CANCELLED"
assert query(f"select reversed_at is not null from public.coupon_redemptions where order_id='{order['id']}'") == "t"
assert query("select count(*) from public.payments") == "0"
print("PostgreSQL creator admission, concurrent quotas, shared channel, retry, UTC, RLS and COMPED tests passed.")

query("""insert into public.worker_heartbeats(worker_id,queue,state) values
      ('test-queue-2',2,'WORKER_READY')""")
active = json.loads(query("select public.wv_claim(1,'test-queue-1',1099511627776)"))
job_id = active["jobId"]
lease = active["leaseToken"]
bundle_hash = "b" * 64
media_result = f"""select public.wv_media_result('{job_id}','{lease}','BUNDLE_READY',
   'BUNDLE_READY','{bundle_hash}',4096,'{{"contract":"video-analysis-bundle/v1","sourceCleanup":"VERIFIED"}}')"""
query(media_result, "SOURCE_CLEANUP_PENDING")
query(f"""delete from storage.objects
   where bucket_id='worldview-source' and name='{active["userId"]}/{active["submissionId"]}/original'""")
query(media_result)
claim = json.loads(query("select public.wv_claim(2,'test-queue-2',null)"))
assert claim["jobId"] == job_id
start_model = f"""select public.wv_start_model('{job_id}','{claim["leaseToken"]}',
   'Isolated fixture','test-version','{bundle_hash}',1000)"""
query(start_model)
query(start_model, "STATE_INVALID")
assert query(f"select state from public.free_analysis_usage where run_id='{job_id}'") == "RESERVED"
confirm = f"select public.wv_confirm_model_started('{job_id}','{claim['leaseToken']}')"
query(confirm)
query(confirm)
assert query(f"select state from public.free_analysis_usage where run_id='{job_id}'") == "CONSUMED"
query(f"select public.wv_release_usage('{job_id}')", "MODEL_ALREADY_STARTED")
query(f"""select public.wv_analysis_result('{job_id}','{claim["leaseToken"]}',
    'QA_PENDING','{"c" * 64}',4096,'{{"cost_micros":500}}')""")
assert query(f"select count(*) from public.cost_events where run_id='{job_id}'") == "2"

document = json.dumps({"publication_status": "private", "review_status": "reviewed",
    "source_video_id": active["sourceVideoId"], "provenance": {"model": "Isolated fixture", "model_version": "test-version"},
    "coverage": {"method": "sampled"}, "dimensions": {
        name: {"review_status": "reviewed"} for name in
        ("visual_identity", "audio_identity", "temporal_experience", "artistic_originality", "emotional_experience",
         "scene_suitability", "production_quality", "discovery_potential")
    }})
qa = f"""select public.wv_qa_result('{job_id}',true,'{document}','{"d" * 64}',4096)"""
query(qa)
own_report = f"""set role authenticated; set request.jwt.claim.sub='{active["userId"]}';
    select count(id) from public.video_passports where run_id='{job_id}'"""
assert query(own_report) == "0"
receipt = json.dumps({"job_id": job_id, "cleanup_status": "COMPLETE", "cleanup_errors": []})
cleanup = f"""select public.wv_cleanup_result('{job_id}','{receipt}','{"e" * 64}',4096)"""
query(cleanup)
query(cleanup)
assert query(own_report) == "1"
assert query(own_report.replace(active["userId"], other)) == "0"
assert query(f"select published_at is null from public.video_passports where run_id='{job_id}'") == "t"
print("Queue leases, source cleanup, model charge, QA hold and private report access passed.")
owner, old_submission, video_id = stage(channels[-1], owners[-1], 999)
path = f"{owner}/{old_submission}/original"
query(f"update storage.objects set created_at=now()-interval '25 hours' where name='{path}'")
assert query("set role service_role; select public.wv_expired_uploads()") == path
assert query("set role service_role; select public.wv_expired_uploads()") == path
admit(owner, old_submission, video_id, "SUBMISSION_NOT_ELIGIBLE")
print("Expired private originals are barred from admission and remain listed until deleted.")
