begin;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (length(display_name) <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.creator_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.verified_channels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  channel_id text not null check (channel_id ~ '^UC[A-Za-z0-9_-]{22}$'),
  channel_title text not null,
  method text not null check (method in ('public_description','owner_oauth')),
  verified_at timestamptz not null,
  expires_at timestamptz not null check (expires_at > verified_at),
  revoked_at timestamptz
);
create index verified_channels_channel_id on public.verified_channels(channel_id);

create table public.channel_verification_challenges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  channel_id text not null check (channel_id ~ '^UC[A-Za-z0-9_-]{22}$'),
  channel_title text not null,
  challenge_hash text not null unique check (challenge_hash ~ '^[a-f0-9]{64}$'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 minutes'),
  invalidated_at timestamptz,
  verified_at timestamptz
);
create index channel_challenges_user_time on public.channel_verification_challenges(user_id,created_at);
create index channel_challenges_channel_time on public.channel_verification_challenges(channel_id,created_at);

create table public.channel_verification_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  channel_id text,
  challenge_id uuid references public.channel_verification_challenges(id) on delete set null,
  event text not null check (event in ('REQUEST','ISSUED','VERIFY_ATTEMPT','MISMATCH','VERIFIED')),
  created_at timestamptz not null default now()
);
create index channel_events_user_time on public.channel_verification_events(user_id,event,created_at);
create index channel_events_channel_time on public.channel_verification_events(channel_id,event,created_at);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  source_video_id text not null unique check (source_video_id ~ '^[A-Za-z0-9_-]{11}$'),
  channel_id text not null check (channel_id ~ '^UC[A-Za-z0-9_-]{22}$'),
  original_title text not null,
  original_description text not null,
  original_language text,
  published_at timestamptz not null,
  duration_iso text not null,
  embeddable boolean not null,
  metadata_checked_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(id,channel_id)
);

create table public.video_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  video_id uuid not null,
  channel_id text not null,
  creator_context text not null default '' check (length(creator_context) <= 4000),
  idempotency_key uuid not null,
  status text not null default 'WAITING_FOR_SOURCE_MEDIA'
    check (status in ('WAITING_FOR_SOURCE_MEDIA','ACCEPTED','NEEDS_ATTENTION')),
  source_received_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (video_id,channel_id) references public.videos(id,channel_id),
  unique (user_id,idempotency_key),
  unique (user_id,video_id),
  unique (id,user_id)
);
create index submissions_recent on public.video_submissions(user_id,created_at desc);

create table public.user_consents (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null,
  user_id uuid not null,
  purpose text not null check (purpose in ('media_rights','ai_processing','public_display','adult_creator')),
  version text not null,
  granted boolean not null,
  created_at timestamptz not null default now(),
  foreign key (submission_id,user_id) references public.video_submissions(id,user_id),
  unique (submission_id,purpose,version)
);

create table public.system_limits (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null unique default true check (singleton),
  admission_mode text not null default 'DISABLED' check (admission_mode in ('DISABLED','FIRST_PARTY','PUBLIC')),
  global_daily_limit int not null default 10 check (global_daily_limit between 1 and 10),
  channel_daily_limit int not null default 2 check (channel_daily_limit between 1 and 2),
  verification_days int not null default 90 check (verification_days between 1 and 365),
  queue1_concurrency int not null default 1 check (queue1_concurrency = 1),
  queue2_concurrency int not null default 1 check (queue2_concurrency = 1),
  disk_reserve_gb int not null default 20 check (disk_reserve_gb >= 20),
  max_pending_jobs int not null default 20 check (max_pending_jobs > 0),
  per_video_cost_limit_micros bigint not null default 0 check (per_video_cost_limit_micros >= 0),
  daily_cost_limit_micros bigint not null default 0 check (daily_cost_limit_micros >= 0),
  circuit_breaker boolean not null default true,
  vip_orders_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);
insert into public.system_limits default values;

create table public.pilot_accounts (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.free_analysis_daily_counters (
  id uuid primary key default gen_random_uuid(),
  usage_date_utc date not null,
  scope_key text not null check (scope_key = '*' or scope_key ~ '^UC[A-Za-z0-9_-]{22}$'),
  used int not null default 0 check (used >= 0),
  updated_at timestamptz not null default now(),
  unique(usage_date_utc,scope_key)
);

create table public.analysis_runs (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique references public.video_submissions(id),
  state text not null default 'MEDIA_QUEUED' check (state in (
    'MEDIA_QUEUED','MEDIA_PREPARING','QUALITY_REJECTED','BUNDLE_READY',
    'WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY','MODEL_AUTHORIZED','ANALYZING','ANALYSIS_FAILED',
    'EFFECT_UNKNOWN','QA_PENDING','QA_REJECTED','QA_PASSED',
    'CLEANUP_PENDING','COMPLETE','MEDIA_FAILED'
  )),
  lease_token uuid,
  lease_expires_at timestamptz,
  attempt int not null default 0 check (attempt >= 0),
  model_started_at timestamptz,
  model_name text,
  model_version text,
  model_usage jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((lease_token is null) = (lease_expires_at is null))
);
create index analysis_runs_queue on public.analysis_runs(state,created_at);

create table public.analysis_job_events (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.analysis_runs(id),
  state text not null,
  reason_code text,
  created_at timestamptz not null default now()
);
create index analysis_job_events_run on public.analysis_job_events(run_id,created_at);

create table public.free_analysis_usage (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null unique references public.analysis_runs(id),
  video_id uuid not null,
  channel_id text not null,
  usage_date_utc date not null,
  state text not null default 'RESERVED' check (state in ('RESERVED','CONSUMED','RELEASED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (video_id,channel_id) references public.videos(id,channel_id)
);
create unique index free_analysis_video_once
  on public.free_analysis_usage(channel_id,video_id) where state <> 'RELEASED';
create index free_analysis_usage_date on public.free_analysis_usage(usage_date_utc,state);

create table public.video_passports (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null unique references public.analysis_runs(id),
  document jsonb not null check (jsonb_typeof(document) = 'object'),
  qa_passed_at timestamptz not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.analysis_findings (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.analysis_runs(id),
  dimension text not null check (dimension in (
    'visual_identity','audio_identity','temporal_experience','artistic_originality',
    'emotional_experience','scene_suitability','production_quality','discovery_potential'
  )),
  finding jsonb not null,
  created_at timestamptz not null default now(),
  unique (run_id,dimension)
);

create table public.media_artifacts (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.analysis_runs(id),
  kind text not null check (kind in ('SOURCE','SAMPLE','BUNDLE','REPORT','QA_REPORT','CLEANUP_RECEIPT')),
  digest_sha256 text not null check (digest_sha256 ~ '^[0-9a-f]{64}$'),
  bytes bigint not null check (bytes >= 0),
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (run_id,kind)
);

create table public.coupon_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null check (kind in ('FIXED','PERCENTAGE','FULL_COMP')),
  amount integer not null check (amount >= 0),
  currency text not null default 'USD' check (currency = 'USD'),
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at),
  max_redemptions integer not null check (max_redemptions > 0),
  per_user_limit integer not null check (per_user_limit > 0),
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  check ((kind = 'PERCENTAGE' and amount between 1 and 10000)
      or (kind = 'FULL_COMP' and amount = 0)
      or (kind = 'FIXED' and amount > 0))
);
create table public.coupon_codes (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.coupon_campaigns(id),
  code_hash text not null unique check (code_hash ~ '^[0-9a-f]{64}$'),
  assigned_user_id uuid references public.profiles(id),
  max_redemptions integer not null default 1 check (max_redemptions > 0),
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  submission_id uuid not null,
  idempotency_key uuid not null,
  payment_state text not null check (payment_state in ('PENDING_PAYMENT','PAID','COMPED','REFUNDED','CANCELLED')),
  fulfillment_state text not null default 'NOT_STARTED'
    check (fulfillment_state in ('NOT_STARTED','QUEUED','IN_PROGRESS','DELIVERED','CANCELLED')),
  subtotal_cents int not null check (subtotal_cents > 0),
  discount_cents int not null check (discount_cents between 0 and subtotal_cents),
  due_cents int generated always as (subtotal_cents - discount_cents) stored,
  currency text not null default 'USD' check (currency = 'USD'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id,idempotency_key),
  foreign key (submission_id,user_id) references public.video_submissions(id,user_id),
  check (payment_state <> 'COMPED' or subtotal_cents = discount_cents),
  check (payment_state not in ('PAID','REFUNDED','PENDING_PAYMENT') or subtotal_cents > discount_cents)
);
create unique index orders_one_active_video on public.orders(submission_id)
  where payment_state not in ('REFUNDED','CANCELLED');
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  provider_event_id text not null unique,
  amount_cents int not null check (amount_cents > 0),
  currency text not null check (currency = 'USD'),
  state text not null check (state in ('CAPTURED','REFUNDED')),
  created_at timestamptz not null default now()
);
create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.coupon_codes(id),
  order_id uuid not null unique references public.orders(id),
  reversed_at timestamptz,
  created_at timestamptz not null default now()
);
create index coupon_redemptions_code on public.coupon_redemptions(code_id) where reversed_at is null;
create table public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  order_id uuid references public.orders(id),
  idempotency_key text not null unique,
  amount_cents int not null check (amount_cents <> 0),
  currency text not null check (currency = 'USD'),
  reversal_of uuid unique references public.credit_ledger(id),
  created_at timestamptz not null default now()
);

create table public.worker_heartbeats (
  id uuid primary key default gen_random_uuid(),
  worker_id text not null unique,
  queue int not null check (queue in (1,2)),
  state text not null check (state in ('WORKER_READY','WAITING_FOR_QUOTA','WAITING_FOR_CAPACITY','ANALYZING','ANALYSIS_FAILED','EFFECT_UNKNOWN')),
  refreshed_at timestamptz not null default now(),
  quota_refresh_at timestamptz,
  weekly_quota_state text,
  version text
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  operation text not null,
  subject_id uuid,
  created_at timestamptz not null default now()
);
create index audit_operation_actor_time on public.audit_logs(operation,actor_id,created_at);
create table public.cost_events (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.analysis_runs(id),
  idempotency_key uuid not null unique,
  kind text not null check (kind in ('AUTHORIZATION','RECONCILIATION')),
  amount_micros bigint not null check (amount_micros >= 0),
  created_at timestamptz not null default now(),
  unique (run_id,kind)
);
create index cost_events_created_at on public.cost_events(created_at);

do $$
declare t text;
begin
  foreach t in array array[
    'profiles','creator_profiles','verified_channels','channel_verification_challenges',
    'channel_verification_events','videos','video_submissions','user_consents','analysis_runs',
    'analysis_job_events','free_analysis_daily_counters','free_analysis_usage','video_passports',
    'analysis_findings','media_artifacts','orders','payments','coupon_campaigns','coupon_codes',
    'coupon_redemptions','credit_ledger','system_limits','pilot_accounts','worker_heartbeats','audit_logs','cost_events'
  ] loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from public, anon, authenticated',t);
    execute format('grant all on public.%I to service_role',t);
  end loop;
end $$;

grant select on public.profiles, public.creator_profiles, public.verified_channels,
  public.channel_verification_events, public.videos, public.video_submissions, public.user_consents,
  public.orders to authenticated;
grant select (id,submission_id,state,created_at,updated_at) on public.analysis_runs to authenticated;
grant select (id,run_id,document,qa_passed_at,created_at) on public.video_passports to authenticated;
create policy own_profile on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy own_creator on public.creator_profiles for select to authenticated using (user_id = (select auth.uid()));
create policy own_channel on public.verified_channels for select to authenticated using (user_id = (select auth.uid()));
create policy own_verification_events on public.channel_verification_events for select to authenticated using (user_id = (select auth.uid()));
create policy own_submission on public.video_submissions for select to authenticated using (user_id = (select auth.uid()));
create policy own_consent on public.user_consents for select to authenticated using (user_id = (select auth.uid()));
create policy own_order on public.orders for select to authenticated using (user_id = (select auth.uid()));
create policy own_video on public.videos for select to authenticated using (
  exists (select 1 from public.video_submissions s where s.video_id = videos.id and s.user_id = (select auth.uid()))
);
create policy own_run on public.analysis_runs for select to authenticated using (
  exists (select 1 from public.video_submissions s where s.id = analysis_runs.submission_id and s.user_id = (select auth.uid()))
);
create policy own_complete_passport on public.video_passports for select to authenticated using (
  exists (select 1 from public.analysis_runs r join public.video_submissions s on s.id = r.submission_id
    where r.id = video_passports.run_id and r.state = 'COMPLETE' and s.user_id = (select auth.uid()))
);

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('worldview-source','worldview-source',false,10737418240,array['video/mp4','video/quicktime','video/webm'])
on conflict (id) do nothing;

-- Let each confirmed owner upload exactly one original to the path of a pending submission.
create policy worldview_upload_original on storage.objects for insert to authenticated with check (
  bucket_id = 'worldview-source' and exists (
    select 1 from public.video_submissions s
    join public.verified_channels c on c.user_id = s.user_id and c.channel_id = s.channel_id
    where s.user_id = (select auth.uid()) and s.status = 'WAITING_FOR_SOURCE_MEDIA'
      and c.revoked_at is null and c.expires_at > now()
      and name = s.user_id::text || '/' || s.id::text || '/original'
  )
);

commit;
