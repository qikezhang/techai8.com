begin;

-- Admission stays closed until the isolated provider and actual media route have
-- been validated and configured for the intended rollout cohort.
alter table public.system_limits add column model_route_enabled boolean not null default false;
alter table public.system_limits add column ai_disclosure_version text check (length(ai_disclosure_version) between 1 and 64);
alter table public.system_limits add column ai_disclosure_text text check (length(ai_disclosure_text) between 20 and 2000);

create or replace function public.wv_gate(p_user uuid) returns void
language plpgsql set search_path = '' as $$
declare limits public.system_limits;
begin
  select * into strict limits from public.system_limits;
  if limits.admission_mode = 'DISABLED' or limits.circuit_breaker
    or not limits.model_route_enabled or limits.ai_disclosure_version is null or limits.ai_disclosure_text is null
    or limits.per_video_cost_limit_micros <= 0 or limits.daily_cost_limit_micros < limits.per_video_cost_limit_micros
    or (limits.admission_mode = 'FIRST_PARTY' and not exists (
      select 1 from public.pilot_accounts where user_id = p_user
    )) then
    raise exception 'ADMISSION_PAUSED';
  end if;
end
$$;

create function public.wv_upload_allowed(p_path text) returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('worldview-original-upload',0));
  return exists (
    select 1 from public.video_submissions s
    join auth.users u on u.id = s.user_id
    join public.verified_channels c on c.user_id = s.user_id and c.channel_id = s.channel_id
    cross join public.system_limits l
    where s.user_id = (select auth.uid()) and u.email_confirmed_at is not null
      and s.status = 'WAITING_FOR_SOURCE_MEDIA' and c.revoked_at is null and c.expires_at > now()
      and p_path = s.user_id::text || '/' || s.id::text || '/original'
      and not l.circuit_breaker and l.model_route_enabled and l.ai_disclosure_version is not null
      and l.per_video_cost_limit_micros > 0 and l.daily_cost_limit_micros >= l.per_video_cost_limit_micros
      and (l.admission_mode = 'PUBLIC' or (l.admission_mode = 'FIRST_PARTY' and exists (
        select 1 from public.pilot_accounts p where p.user_id = s.user_id
      )))
      and (select count(*) from storage.objects o where o.bucket_id = 'worldview-source') < l.max_pending_jobs
      and (select count(*) from storage.objects o where o.bucket_id = 'worldview-source'
        and split_part(o.name,'/',1) = s.user_id::text) < 2
      and not exists (select 1 from public.free_analysis_daily_counters d
        where d.usage_date_utc = timezone('UTC',now())::date
        and ((d.scope_key = '*' and d.used >= l.global_daily_limit)
          or (d.scope_key = s.channel_id and d.used >= l.channel_daily_limit)))
  );
end
$$;

drop policy worldview_upload_original on storage.objects;
create policy worldview_upload_original on storage.objects for insert to authenticated
  with check (bucket_id = 'worldview-source' and public.wv_upload_allowed(name));

create function public.wv_release_usage(p_run uuid) returns void
language plpgsql set search_path = '' as $$
declare released public.free_analysis_usage;
begin
  perform pg_advisory_xact_lock(hashtextextended('worldview-admission',0));
  if not exists (select 1 from public.analysis_runs where id = p_run and model_started_at is null
     and state not in ('MODEL_AUTHORIZED','EFFECT_UNKNOWN')) then
    raise exception 'MODEL_ALREADY_STARTED';
  end if;
  update public.free_analysis_usage set state = 'RELEASED',updated_at = now()
    where run_id = p_run and state = 'RESERVED' returning * into released;
  if found then
    update public.free_analysis_daily_counters set used = used - 1,updated_at = now()
      where usage_date_utc = released.usage_date_utc and scope_key in ('*',released.channel_id);
  end if;
end
$$;

create function public.wv_claim(p_queue int,p_worker text,p_free_bytes bigint) returns jsonb
language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
declare submission public.video_submissions;
declare limits public.system_limits;
declare worker public.worker_heartbeats;
declare expired uuid;
begin
  if p_queue not in (1,2) then raise exception 'INVALID_QUEUE'; end if;
  perform pg_advisory_xact_lock(hashtextextended('worldview-queue:' || p_queue::text,0));
  select * into strict limits from public.system_limits;
  select * into worker from public.worker_heartbeats where worker_id = p_worker and queue = p_queue;
  if not found or worker.state <> 'WORKER_READY' or worker.refreshed_at < now() - interval '2 minutes' then return null; end if;
  if p_queue = 2 then
    for expired in
      update public.analysis_runs set state = 'EFFECT_UNKNOWN',lease_token = null,lease_expires_at = null,updated_at = now()
      where state in ('MODEL_AUTHORIZED','ANALYZING') and lease_expires_at <= now() returning id
    loop
      insert into public.analysis_job_events(run_id,state,reason_code) values(expired,'EFFECT_UNKNOWN','ANALYSIS_LEASE_EXPIRED');
    end loop;
  end if;
  if limits.circuit_breaker or not limits.model_route_enabled then return null; end if;
  if p_queue = 1 and (p_free_bytes is null or p_free_bytes < limits.disk_reserve_gb::bigint * 1073741824) then return null; end if;
  if exists (select 1 from public.analysis_runs where
    (p_queue = 1 and state = 'MEDIA_PREPARING' and lease_expires_at > now())
    or (p_queue = 2 and state in ('BUNDLE_READY','WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY','MODEL_AUTHORIZED','ANALYZING')
        and lease_expires_at > now())
    or (p_queue = 2 and state = 'EFFECT_UNKNOWN')
  ) then return null; end if;
  select * into run from public.analysis_runs r
    where ((p_queue = 1 and r.state in ('MEDIA_QUEUED','MEDIA_PREPARING')) or
      (p_queue = 2 and r.state in ('BUNDLE_READY','WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY')))
      and (r.lease_expires_at is null or r.lease_expires_at <= now())
    order by r.created_at,r.id for update skip locked limit 1;
  if not found then return null; end if;
  select * into strict submission from public.video_submissions where id = run.submission_id;
  perform public.wv_gate(submission.user_id);
  update public.analysis_runs set lease_token = gen_random_uuid(),lease_expires_at = now() + interval '10 minutes',
    state = case when p_queue = 1 then 'MEDIA_PREPARING' else state end, updated_at = now(),
    attempt = attempt + case when p_queue = 1 then 1 else 0 end
    where id = run.id returning * into run;
  insert into public.analysis_job_events(run_id,state,reason_code) values(run.id,run.state,'LEASE_ACQUIRED');
  return jsonb_build_object('jobId',run.id,'leaseToken',run.lease_token,'submissionId',submission.id,
    'userId',submission.user_id,'channelId',submission.channel_id,
    'sourceVideoId',(select source_video_id from public.videos where id = submission.video_id),
    'durationIso',(select duration_iso from public.videos where id = submission.video_id),
    'attempt',run.attempt,
    'diskReserveBytes',limits.disk_reserve_gb::bigint * 1073741824,
    'leaseExpiresAt',run.lease_expires_at);
end
$$;

create function public.wv_lease(p_run uuid,p_token uuid) returns public.analysis_runs
language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
begin
  select * into run from public.analysis_runs where id = p_run and lease_token = p_token and lease_expires_at > clock_timestamp() for update;
  if not found then raise exception 'LEASE_INVALID'; end if;
  return run;
end
$$;

create function public.wv_renew(p_run uuid,p_token uuid) returns timestamptz
language plpgsql set search_path = '' as $$
declare until timestamptz;
begin
  perform public.wv_lease(p_run,p_token);
  update public.analysis_runs set lease_expires_at = clock_timestamp() + interval '10 minutes'
    where id = p_run returning lease_expires_at into until;
  return until;
end
$$;

create function public.wv_media_result(p_run uuid,p_token uuid,p_state text,p_reason text,p_digest text,p_bytes bigint,p_metadata jsonb)
returns void language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
begin
  run := public.wv_lease(p_run,p_token);
  if run.state <> 'MEDIA_PREPARING' or p_state not in ('BUNDLE_READY','QUALITY_REJECTED','MEDIA_FAILED','MEDIA_QUEUED') then
    raise exception 'STATE_INVALID';
  end if;
  if p_state = 'MEDIA_QUEUED' and run.attempt >= 3 then raise exception 'RETRY_LIMIT'; end if;
  if p_state in ('BUNDLE_READY','QUALITY_REJECTED','MEDIA_FAILED') and exists (
    select 1 from public.video_submissions s where s.id = run.submission_id
      and public.wv_source_size(s.user_id,s.id) is not null
  ) then raise exception 'SOURCE_CLEANUP_PENDING'; end if;
  if p_state = 'BUNDLE_READY' then
    if p_bytes <= 0 or p_metadata->>'contract' is distinct from 'video-analysis-bundle/v1'
      or p_metadata->>'sourceCleanup' is distinct from 'VERIFIED' then raise exception 'BUNDLE_INVALID'; end if;
    insert into public.media_artifacts(run_id,kind,digest_sha256,bytes,metadata)
      values(p_run,'BUNDLE',p_digest,p_bytes,p_metadata);
  elsif p_state in ('QUALITY_REJECTED','MEDIA_FAILED') then
    perform public.wv_release_usage(p_run);
    update public.video_submissions set status = 'NEEDS_ATTENTION',updated_at = now() where id = run.submission_id;
  end if;
  update public.analysis_runs set state = p_state,lease_token = null,lease_expires_at = null,updated_at = now() where id = p_run;
  insert into public.analysis_job_events(run_id,state,reason_code) values(p_run,p_state,p_reason);
end
$$;

create function public.wv_start_model(p_run uuid,p_token uuid,p_model text,p_version text,p_bundle_sha text,p_max_cost bigint)
returns void language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
declare limits public.system_limits;
declare actor uuid;
begin
  run := public.wv_lease(p_run,p_token);
  if run.state not in ('BUNDLE_READY','WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY')
    or run.model_started_at is not null or p_model is null or p_version is null
    or not exists (select 1 from public.media_artifacts where run_id = p_run and kind = 'BUNDLE' and digest_sha256 = p_bundle_sha)
  then raise exception 'STATE_INVALID'; end if;
  select user_id into strict actor from public.video_submissions where id = run.submission_id;
  perform public.wv_gate(actor);
  perform pg_advisory_xact_lock(hashtextextended('worldview-model-budget',0));
  select * into strict limits from public.system_limits;
  if p_max_cost is null or p_max_cost <= 0 or p_max_cost > limits.per_video_cost_limit_micros
    or p_max_cost + (select coalesce(sum(amount_micros),0) from public.cost_events
      where kind = 'AUTHORIZATION' and created_at >= (date_trunc('day',now(),'UTC'))) > limits.daily_cost_limit_micros
    then raise exception 'MODEL_BUDGET_LIMIT'; end if;
  insert into public.cost_events(run_id,idempotency_key,kind,amount_micros)
    values(p_run,p_run,'AUTHORIZATION',p_max_cost);
  update public.analysis_runs set state = 'MODEL_AUTHORIZED',model_name = p_model,
    model_version = p_version,updated_at = now() where id = p_run;
  insert into public.analysis_job_events(run_id,state) values(p_run,'MODEL_AUTHORIZED');
end
$$;

create function public.wv_confirm_model_started(p_run uuid,p_token uuid) returns void
language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
begin
  run := public.wv_lease(p_run,p_token);
  if run.state = 'ANALYZING' and run.model_started_at is not null then return; end if;
  if run.state <> 'MODEL_AUTHORIZED' then raise exception 'STATE_INVALID'; end if;
  update public.free_analysis_usage set state = 'CONSUMED',updated_at = now() where run_id = p_run and state = 'RESERVED';
  if not found then raise exception 'NO_RESERVED_USAGE'; end if;
  update public.analysis_runs set state = 'ANALYZING',model_started_at = now(),updated_at = now() where id = p_run;
  insert into public.analysis_job_events(run_id,state) values(p_run,'ANALYZING');
end
$$;

create function public.wv_analysis_result(p_run uuid,p_token uuid,p_state text,p_digest text,p_bytes bigint,p_usage jsonb)
returns void language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
begin
  run := public.wv_lease(p_run,p_token);
  if not ((run.state = 'ANALYZING' and p_state in ('QA_PENDING','ANALYSIS_FAILED','EFFECT_UNKNOWN'))
    or (run.state = 'MODEL_AUTHORIZED' and p_state = 'EFFECT_UNKNOWN')
    or (run.state in ('BUNDLE_READY','WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY')
      and p_state in ('WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY'))) then raise exception 'STATE_INVALID'; end if;
  if p_state = 'QA_PENDING' then
    if p_bytes is null or p_bytes <= 0 then raise exception 'REPORT_INVALID'; end if;
    insert into public.media_artifacts(run_id,kind,digest_sha256,bytes) values(p_run,'REPORT',p_digest,p_bytes);
  end if;
  if run.state = 'ANALYZING' and p_usage->>'cost_micros' ~ '^[0-9]{1,15}$' then
    insert into public.cost_events(run_id,idempotency_key,kind,amount_micros)
      values(p_run,gen_random_uuid(),'RECONCILIATION',(p_usage->>'cost_micros')::bigint);
    if (p_usage->>'cost_micros')::bigint > (select amount_micros from public.cost_events
      where run_id = p_run and kind = 'AUTHORIZATION') then
      update public.system_limits set circuit_breaker = true,updated_at = now();
    end if;
  end if;
  update public.analysis_runs set state = p_state,lease_token = null,lease_expires_at = null,model_usage = p_usage,updated_at = now()
    where id = p_run;
  insert into public.analysis_job_events(run_id,state) values(p_run,p_state);
end
$$;

create function public.wv_qa_result(p_run uuid,p_passed boolean,p_document jsonb,p_digest text,p_bytes bigint)
returns void language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
declare next_state text;
declare video public.videos;
begin
  select * into run from public.analysis_runs where id = p_run for update;
  if not found or run.state not in ('QA_PENDING','QA_REJECTED')
    or exists (select 1 from public.media_artifacts where run_id = p_run and kind = 'BUNDLE' and deleted_at is not null) then raise exception 'STATE_INVALID'; end if;
  if p_bytes <= 0 then raise exception 'QA_INVALID'; end if;
  select v.* into strict video from public.videos v join public.video_submissions s on s.video_id = v.id
    where s.id = run.submission_id;
  if p_passed then
    if p_document->>'publication_status' is distinct from 'private'
      or p_document->>'review_status' is distinct from 'reviewed'
      or p_document->>'source_video_id' is distinct from video.source_video_id
      or p_document#>>'{provenance,model}' is distinct from run.model_name
      or p_document#>>'{provenance,model_version}' is distinct from run.model_version
      or p_document#>>'{coverage,method}' is distinct from 'sampled'
      or jsonb_typeof(p_document->'dimensions') is distinct from 'object'
    then raise exception 'PASSPORT_INVALID'; end if;
    if (select count(*) from jsonb_object_keys(p_document->'dimensions')) <> 8
      or exists (select 1 from jsonb_each(p_document->'dimensions') d
        where jsonb_typeof(d.value) is distinct from 'object' or d.value->>'review_status' is distinct from 'reviewed')
    then raise exception 'PASSPORT_INVALID'; end if;
    insert into public.video_passports(run_id,document,qa_passed_at) values(p_run,p_document,now());
    insert into public.analysis_findings(run_id,dimension,finding)
      select p_run,key,value from jsonb_each(p_document->'dimensions');
  end if;
  insert into public.media_artifacts(run_id,kind,digest_sha256,bytes) values(p_run,'QA_REPORT',p_digest,p_bytes)
    on conflict (run_id,kind) do update set digest_sha256 = excluded.digest_sha256,bytes = excluded.bytes;
  next_state := case when p_passed then 'QA_PASSED' else 'QA_REJECTED' end;
  update public.analysis_runs set state = next_state,updated_at = now() where id = p_run;
  insert into public.analysis_job_events(run_id,state) values(p_run,next_state);
end
$$;

create function public.wv_cleanup_result(p_run uuid,p_receipt jsonb,p_digest text,p_bytes bigint)
returns void language plpgsql set search_path = '' as $$
declare run public.analysis_runs;
declare next_state text;
begin
  select * into run from public.analysis_runs where id = p_run for update;
  if not found then raise exception 'STATE_INVALID'; end if;
  if exists (select 1 from public.media_artifacts where run_id = p_run and kind = 'CLEANUP_RECEIPT' and digest_sha256 = p_digest)
    then return; end if;
  if run.state not in ('QA_PASSED','CLEANUP_PENDING','QA_REJECTED','ANALYSIS_FAILED') then raise exception 'STATE_INVALID'; end if;
  if p_bytes <= 0 or p_receipt->>'job_id' is distinct from p_run::text then raise exception 'CLEANUP_INVALID'; end if;
  next_state := 'CLEANUP_PENDING';
  if p_receipt->>'cleanup_status' = 'COMPLETE' and p_receipt->'cleanup_errors' = '[]'::jsonb then
    if exists (select 1 from public.video_passports where run_id = p_run) then
      next_state := 'COMPLETE';
    elsif run.state = 'CLEANUP_PENDING' then
      select state into next_state from public.analysis_job_events
        where run_id = p_run and state in ('QA_REJECTED','ANALYSIS_FAILED') order by created_at desc limit 1;
      if next_state is null then raise exception 'STATE_INVALID'; end if;
    else
      next_state := run.state;
    end if;
    update public.media_artifacts set deleted_at = now() where run_id = p_run and kind in ('BUNDLE','SAMPLE','SOURCE');
  end if;
  insert into public.media_artifacts(run_id,kind,digest_sha256,bytes,metadata)
    values(p_run,'CLEANUP_RECEIPT',p_digest,p_bytes,p_receipt)
    on conflict (run_id,kind) do update set digest_sha256 = excluded.digest_sha256,bytes = excluded.bytes,metadata = excluded.metadata;
  update public.analysis_runs set state = next_state,updated_at = now() where id = p_run;
  insert into public.analysis_job_events(run_id,state) values(p_run,next_state);
end
$$;

create function public.wv_expired_uploads() returns setof text
language plpgsql security definer set search_path = '' as $$
declare candidate record;
begin
  for candidate in select s.id,o.name from public.video_submissions s join storage.objects o
      on o.bucket_id = 'worldview-source' and o.name = s.user_id::text || '/' || s.id::text || '/original'
    where s.status in ('WAITING_FOR_SOURCE_MEDIA','NEEDS_ATTENTION')
      and o.created_at < now() - interval '24 hours'
    order by o.created_at for update of s skip locked limit 10
  loop
    update public.video_submissions set status = 'NEEDS_ATTENTION',updated_at = now()
      where id = candidate.id and status = 'WAITING_FOR_SOURCE_MEDIA';
    if found then
      insert into public.audit_logs(operation,subject_id) values('SOURCE_UPLOAD_EXPIRED',candidate.id);
    end if;
    return next candidate.name;
  end loop;
end
$$;

create function public.wv_cleanup_due() returns setof uuid
language sql stable set search_path = '' as $$
  select r.id
  from public.analysis_runs r
  join public.media_artifacts a on a.run_id = r.id and a.kind = 'BUNDLE' and a.deleted_at is null
  where r.state in ('QA_PASSED','CLEANUP_PENDING','ANALYSIS_FAILED')
    or (r.state = 'QA_REJECTED' and r.updated_at <= now() - interval '24 hours')
  order by r.updated_at,r.id limit 25
$$;

do $$
declare f record;
begin
  for f in select p.oid::regprocedure as signature from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and left(p.proname,3) = 'wv_'
  loop
    execute format('revoke all on function %s from public, anon, authenticated',f.signature);
    execute format('grant execute on function %s to service_role',f.signature);
  end loop;
end $$;
grant execute on function public.wv_upload_allowed(text) to authenticated;

commit;
