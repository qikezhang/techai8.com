begin;

create function public.wv_confirmed_user(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from auth.users where id = p_user and email_confirmed_at is not null)
$$;

create function public.wv_source_size(p_user uuid,p_submission uuid) returns bigint
language sql stable security definer set search_path = '' as $$
  select (metadata->>'size')::bigint from storage.objects where bucket_id = 'worldview-source'
    and name = p_user::text || '/' || p_submission::text || '/original'
$$;

create function public.wv_gate(p_user uuid) returns void
language plpgsql set search_path = '' as $$
declare limits public.system_limits;
begin
  select * into strict limits from public.system_limits;
  if limits.admission_mode = 'DISABLED' or limits.circuit_breaker
    or (limits.admission_mode = 'FIRST_PARTY' and not exists (
      select 1 from public.pilot_accounts where user_id = p_user
    )) then
    raise exception 'ADMISSION_PAUSED';
  end if;
end
$$;

create function public.wv_rate(p_user uuid, p_operation text, p_max int, p_window interval)
returns void language plpgsql set search_path = '' as $$
begin
  if not public.wv_confirmed_user(p_user) then
    raise exception 'EMAIL_UNVERIFIED';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user::text || ':' || p_operation,0));
  if (select count(*) from public.audit_logs where actor_id = p_user and operation = p_operation
      and created_at > clock_timestamp() - p_window) >= p_max then
    raise exception 'RATE_LIMITED';
  end if;
  insert into public.audit_logs(actor_id,operation) values (p_user,p_operation);
end
$$;

create function public.wv_profile(p_user uuid, p_display_name text default null)
returns public.profiles language plpgsql set search_path = '' as $$
declare profile public.profiles;
begin
  if not public.wv_confirmed_user(p_user) then
    raise exception 'EMAIL_UNVERIFIED';
  end if;
  insert into public.profiles(id,display_name) values(p_user,coalesce(p_display_name,''))
    on conflict (id) do nothing;
  if p_display_name is not null then
    update public.profiles set display_name = p_display_name,updated_at = now() where id = p_user;
  end if;
  insert into public.creator_profiles(user_id) values (p_user) on conflict (user_id) do nothing;
  select * into strict profile from public.profiles where id = p_user;
  return profile;
end
$$;

create function public.wv_challenge(p_user uuid,p_channel text,p_title text,p_hash text)
returns jsonb language plpgsql set search_path = '' as $$
declare challenge public.channel_verification_challenges;
begin
  perform public.wv_gate(p_user);
  perform pg_advisory_xact_lock(hashtextextended('channel-user:' || p_user::text,0));
  perform pg_advisory_xact_lock(hashtextextended('channel:' || p_channel,0));
  if exists (select 1 from public.verified_channels where user_id = p_user and channel_id <> p_channel) then
    raise exception 'OTHER_CHANNEL_BOUND';
  end if;
  if (select count(*) from public.channel_verification_challenges where user_id = p_user
        and created_at > clock_timestamp() - interval '1 hour') >= 3
    or (select count(*) from public.channel_verification_challenges where channel_id = p_channel
        and created_at > clock_timestamp() - interval '1 hour') >= 3 then
    raise exception 'CHALLENGE_LIMIT';
  end if;
  update public.channel_verification_challenges set invalidated_at = now()
    where user_id = p_user and invalidated_at is null and verified_at is null;
  insert into public.channel_verification_challenges(user_id,channel_id,channel_title,challenge_hash)
    values(p_user,p_channel,p_title,p_hash) returning * into challenge;
  insert into public.channel_verification_events(user_id,channel_id,challenge_id,event)
    values(p_user,p_channel,challenge.id,'ISSUED');
  return jsonb_build_object('id',challenge.id,'channelId',challenge.channel_id,
    'title',challenge.channel_title,'expiresAt',challenge.expires_at);
end
$$;

create function public.wv_verify_attempt(p_user uuid,p_challenge uuid)
returns jsonb language plpgsql set search_path = '' as $$
declare challenge public.channel_verification_challenges;
begin
  perform public.wv_gate(p_user);
  perform pg_advisory_xact_lock(hashtextextended('channel-user:' || p_user::text,0));
  select * into challenge from public.channel_verification_challenges
    where id = p_challenge and user_id = p_user and invalidated_at is null and verified_at is null
      and expires_at > clock_timestamp();
  if not found then raise exception 'CHALLENGE_EXPIRED'; end if;
  perform pg_advisory_xact_lock(hashtextextended('channel:' || challenge.channel_id,0));
  if (select count(*) from public.channel_verification_events where user_id = p_user
      and event = 'VERIFY_ATTEMPT' and created_at > clock_timestamp() - interval '15 minutes') >= 3
    or (select count(*) from public.channel_verification_events where channel_id = challenge.channel_id
      and event = 'VERIFY_ATTEMPT' and created_at > clock_timestamp() - interval '15 minutes') >= 6 then
    raise exception 'VERIFICATION_COOLDOWN';
  end if;
  insert into public.channel_verification_events(user_id,channel_id,challenge_id,event)
    values(p_user,challenge.channel_id,challenge.id,'VERIFY_ATTEMPT');
  return jsonb_build_object('channelId',challenge.channel_id,'hash',challenge.challenge_hash);
end
$$;

create function public.wv_finish_verification(p_user uuid,p_challenge uuid,p_matched boolean)
returns boolean language plpgsql set search_path = '' as $$
declare challenge public.channel_verification_challenges;
declare validity int;
begin
  perform pg_advisory_xact_lock(hashtextextended('channel-user:' || p_user::text,0));
  select * into challenge from public.channel_verification_challenges where id = p_challenge
    and user_id = p_user and invalidated_at is null and verified_at is null and expires_at > clock_timestamp() for update;
  if not found then raise exception 'CHALLENGE_EXPIRED'; end if;
  if not p_matched then
    insert into public.channel_verification_events(user_id,channel_id,challenge_id,event)
      values(p_user,challenge.channel_id,challenge.id,'MISMATCH');
    return false;
  end if;
  select verification_days into strict validity from public.system_limits;
  insert into public.verified_channels(user_id,channel_id,channel_title,method,verified_at,expires_at)
    values(p_user,challenge.channel_id,challenge.channel_title,'public_description',now(),now() + make_interval(days => validity))
    on conflict (user_id) do update set channel_title = excluded.channel_title, method = excluded.method,
      verified_at = excluded.verified_at, expires_at = excluded.expires_at, revoked_at = null
      where verified_channels.channel_id = excluded.channel_id;
  if not found then raise exception 'OTHER_CHANNEL_BOUND'; end if;
  update public.channel_verification_challenges set verified_at = now() where id = challenge.id;
  insert into public.channel_verification_events(user_id,channel_id,challenge_id,event)
    values(p_user,challenge.channel_id,challenge.id,'VERIFIED');
  return true;
end
$$;

create function public.wv_submit(p_user uuid,p_key uuid,p_video jsonb,p_context text,p_public boolean,p_disclosure_version text)
returns jsonb language plpgsql set search_path = '' as $$
declare submission public.video_submissions;
declare video public.videos;
begin
  perform public.wv_gate(p_user);
  perform pg_advisory_xact_lock(hashtextextended('submit:' || p_user::text,0));
  select * into submission from public.video_submissions where user_id = p_user and idempotency_key = p_key;
  if found then
    if not exists (select 1 from public.videos where id = submission.video_id
      and source_video_id = p_video->>'id') then raise exception 'IDEMPOTENCY_CONFLICT'; end if;
    return jsonb_build_object('id',submission.id,'status',submission.status);
  end if;
  if not exists (select 1 from public.verified_channels where user_id = p_user and channel_id = p_video->>'channelId'
      and revoked_at is null and expires_at > clock_timestamp()) then raise exception 'CHANNEL_NOT_VERIFIED'; end if;
  if (p_video->>'publishedAt')::timestamptz > clock_timestamp() then raise exception 'VIDEO_SCHEDULED'; end if;
  insert into public.videos(source_video_id,channel_id,original_title,original_description,original_language,
      published_at,duration_iso,embeddable)
    values(p_video->>'id',p_video->>'channelId',p_video->>'title',p_video->>'description',
      p_video->>'language',(p_video->>'publishedAt')::timestamptz,p_video->>'duration',(p_video->>'embeddable')::boolean)
    on conflict (source_video_id) do update set original_title = excluded.original_title,
      original_description = excluded.original_description, original_language = excluded.original_language,
      published_at = excluded.published_at,duration_iso = excluded.duration_iso,
      embeddable = excluded.embeddable,metadata_checked_at = now()
    where videos.channel_id = excluded.channel_id
    returning * into video;
  if not found then raise exception 'VIDEO_CHANNEL_MISMATCH'; end if;
  if exists (select 1 from public.free_analysis_usage where video_id = video.id and state <> 'RELEASED')
    or exists (select 1 from public.video_submissions where user_id = p_user and video_id = video.id) then
    raise exception 'DUPLICATE_VIDEO';
  end if;
  insert into public.video_submissions(user_id,video_id,channel_id,creator_context,idempotency_key)
    values (p_user,video.id,video.channel_id,p_context,p_key) returning * into submission;
  insert into public.user_consents(submission_id,user_id,purpose,version,granted)
    values (submission.id,p_user,'ai_processing',p_disclosure_version,true),
      (submission.id,p_user,'media_rights','creator-beta-v1',true),
      (submission.id,p_user,'adult_creator','creator-beta-v1',true),
      (submission.id,p_user,'public_display','creator-beta-v1',p_public);
  insert into public.audit_logs(actor_id,operation,subject_id) values(p_user,'VIDEO_SUBMITTED',submission.id);
  return jsonb_build_object('id',submission.id,'status',submission.status);
end
$$;

create function public.wv_quota(p_user uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'globalRemaining', greatest(0,l.global_daily_limit - coalesce(g.used,0)),
    'channelRemaining', case when v.id is null then null else greatest(0,l.channel_daily_limit - coalesce(c.used,0)) end,
    'reopensAt', ((timezone('UTC',now())::date + 1)::timestamp at time zone 'UTC'))
  from public.system_limits l
  left join public.verified_channels v on v.user_id = p_user and v.revoked_at is null and v.expires_at > now()
  left join public.free_analysis_daily_counters g on g.usage_date_utc = timezone('UTC',now())::date and g.scope_key = '*'
  left join public.free_analysis_daily_counters c on c.usage_date_utc = timezone('UTC',now())::date and c.scope_key = v.channel_id
$$;

create function public.wv_admit(p_user uuid,p_submission uuid,p_checked_video text)
returns jsonb language plpgsql set search_path = '' as $$
declare submission public.video_submissions;
declare run public.analysis_runs;
declare limits public.system_limits;
declare day_utc date;
declare global_count int;
declare channel_count int;
begin
  select * into submission from public.video_submissions where id = p_submission and user_id = p_user for update;
  if not found then raise exception 'SUBMISSION_NOT_FOUND'; end if;
  select * into run from public.analysis_runs where submission_id = p_submission;
  if found then return jsonb_build_object('jobId',run.id,'state',run.state); end if;
  perform public.wv_gate(p_user);
  if submission.status <> 'WAITING_FOR_SOURCE_MEDIA' or not exists (
    select 1 from public.videos where id = submission.video_id and source_video_id = p_checked_video
  ) then raise exception 'SUBMISSION_NOT_ELIGIBLE'; end if;
  if not exists (select 1 from public.verified_channels where user_id = p_user and channel_id = submission.channel_id
      and revoked_at is null and expires_at > clock_timestamp()) then raise exception 'CHANNEL_NOT_VERIFIED'; end if;
  if not coalesce(public.wv_source_size(p_user,p_submission) between 1 and 10737418240,false)
    then raise exception 'SOURCE_REQUIRED'; end if;

  -- Global serialization also covers queue depth and jobs crossing midnight.
  perform pg_advisory_xact_lock(hashtextextended('worldview-admission',0));
  perform public.wv_gate(p_user);
  day_utc := timezone('UTC',clock_timestamp())::date;
  select * into strict limits from public.system_limits;
  insert into public.free_analysis_daily_counters(usage_date_utc,scope_key)
    values(day_utc,'*'),(day_utc,submission.channel_id) on conflict do nothing;
  select used into strict global_count from public.free_analysis_daily_counters
    where usage_date_utc = day_utc and scope_key = '*' for update;
  select used into strict channel_count from public.free_analysis_daily_counters
    where usage_date_utc = day_utc and scope_key = submission.channel_id for update;
  if exists (select 1 from public.free_analysis_usage where video_id = submission.video_id and state <> 'RELEASED') then
    raise exception 'DUPLICATE_VIDEO';
  end if;
  if global_count >= limits.global_daily_limit then raise exception 'GLOBAL_LIMIT'; end if;
  if channel_count >= limits.channel_daily_limit then raise exception 'CHANNEL_LIMIT'; end if;
  if (select count(*) from public.analysis_runs where state not in
    ('COMPLETE','MEDIA_FAILED','QUALITY_REJECTED','ANALYSIS_FAILED')) >= limits.max_pending_jobs then
    raise exception 'QUEUE_FULL';
  end if;
  insert into public.analysis_runs(submission_id) values(p_submission) returning * into run;
  insert into public.free_analysis_usage(run_id,video_id,channel_id,usage_date_utc)
    values(run.id,submission.video_id,submission.channel_id,day_utc);
  update public.free_analysis_daily_counters set used = used + 1, updated_at = now()
    where usage_date_utc = day_utc and scope_key in ('*',submission.channel_id);
  update public.video_submissions set status = 'ACCEPTED',source_received_at = now(),updated_at = now()
    where id = p_submission;
  insert into public.analysis_job_events(run_id,state) values(run.id,run.state);
  return jsonb_build_object('jobId',run.id,'state',run.state);
end
$$;

create function public.wv_vip_order(p_user uuid,p_submission uuid,p_key uuid,p_coupon_hash text)
returns public.orders language plpgsql set search_path = '' as $$
declare result public.orders;
declare code public.coupon_codes;
declare campaign public.coupon_campaigns;
declare subtotal constant int := 1000;
declare discount int := 0;
begin
  perform pg_advisory_xact_lock(hashtextextended('worldview-vip-order',0));
  select * into result from public.orders where user_id = p_user and idempotency_key = p_key;
  if found then
    if result.submission_id <> p_submission or p_coupon_hash is distinct from (
      select c.code_hash from public.coupon_redemptions r join public.coupon_codes c on c.id = r.code_id
       where r.order_id = result.id
    ) then raise exception 'IDEMPOTENCY_CONFLICT'; end if;
    return result;
  end if;
  if not exists (select 1 from public.system_limits where vip_orders_enabled) then raise exception 'VIP_UNAVAILABLE'; end if;
  if not exists (select 1 from public.video_submissions where id = p_submission and user_id = p_user) then
    raise exception 'SUBMISSION_NOT_FOUND';
  end if;
  if exists (select 1 from public.orders where submission_id = p_submission
    and payment_state not in ('CANCELLED','REFUNDED')) then raise exception 'ORDER_EXISTS'; end if;
  if p_coupon_hash is not null then
    select * into code from public.coupon_codes where code_hash = p_coupon_hash and revoked_at is null
      and (assigned_user_id is null or assigned_user_id = p_user) for update;
    if not found then raise exception 'COUPON_INELIGIBLE'; end if;
    select * into campaign from public.coupon_campaigns where id = code.campaign_id and revoked_at is null
      and starts_at <= clock_timestamp() and ends_at > clock_timestamp() for update;
    if not found then raise exception 'COUPON_INELIGIBLE'; end if;
    if (select count(*) from public.coupon_redemptions where code_id = code.id and reversed_at is null) >= code.max_redemptions
      or (select count(*) from public.coupon_redemptions r join public.coupon_codes c on c.id = r.code_id
          where c.campaign_id = campaign.id and r.reversed_at is null) >= campaign.max_redemptions
      or (select count(*) from public.coupon_redemptions r join public.coupon_codes c on c.id = r.code_id
          join public.orders o on o.id = r.order_id
          where c.campaign_id = campaign.id and o.user_id = p_user and r.reversed_at is null) >= campaign.per_user_limit then
      raise exception 'COUPON_INELIGIBLE';
    end if;
    discount := case campaign.kind when 'FULL_COMP' then subtotal
      when 'FIXED' then least(subtotal,campaign.amount) else subtotal * campaign.amount / 10000 end;
  end if;
  insert into public.orders(user_id,submission_id,idempotency_key,payment_state,subtotal_cents,discount_cents)
    values(p_user,p_submission,p_key,case when discount = subtotal then 'COMPED' else 'PENDING_PAYMENT' end,subtotal,discount)
    returning * into result;
  if code.id is not null then
    insert into public.coupon_redemptions(code_id,order_id) values (code.id,result.id);
  end if;
  insert into public.audit_logs(actor_id,operation,subject_id) values(p_user,'VIP_ORDER_CREATED',result.id);
  return result;
end
$$;

create function public.wv_reverse_vip_order(p_order uuid) returns void
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('worldview-vip-order',0));
  update public.orders set payment_state = 'CANCELLED', fulfillment_state = 'CANCELLED', updated_at = now()
    where id = p_order and payment_state in ('COMPED','PENDING_PAYMENT') and fulfillment_state = 'NOT_STARTED';
  if not found then
    if exists (select 1 from public.orders where id = p_order and payment_state = 'CANCELLED') then return; end if;
    raise exception 'ORDER_NOT_REVERSIBLE';
  end if;
  update public.coupon_redemptions set reversed_at = now() where order_id = p_order and reversed_at is null;
  insert into public.audit_logs(operation,subject_id) values('VIP_ORDER_REVERSED',p_order);
end
$$;

do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as signature from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and left(p.proname,3) = 'wv_'
  loop
    execute format('revoke all on function %s from public, anon, authenticated',f.signature);
    execute format('grant execute on function %s to service_role',f.signature);
  end loop;
end $$;

commit;
