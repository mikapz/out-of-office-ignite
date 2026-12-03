-- P2: isolated segment-tagged account evidence, people, list rows, and copy.
-- The optional signals table was omitted to keep this pass scoped.
-- P1 owns public.replies (0001_replies.sql); this migration deliberately never alters it.
-- Full source rows are ingested only by the private loader at runtime, never committed here.

create or replace function public.p2_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  segment text not null check (length(btrim(segment)) > 0),
  lane text not null check (length(btrim(lane)) > 0),
  name text not null check (length(btrim(name)) > 0),
  domain text not null check (length(btrim(domain)) > 0),
  description text,
  evidence_source text,
  source_date_text text,
  source_date date,
  raw_json jsonb not null default '{}'::jsonb,
  loaded_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint accounts_id_segment_key unique (id, segment),
  constraint accounts_segment_domain_key unique (segment, domain)
);

create table if not exists public.people (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  segment text not null check (length(btrim(segment)) > 0),
  lane text not null check (length(btrim(lane)) > 0),
  person_slot smallint not null check (person_slot between 1 and 2),
  full_name text,
  role text not null check (length(btrim(role)) > 0),
  email text,
  source_name text,
  raw_json jsonb not null default '{}'::jsonb,
  loaded_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint people_account_segment_fkey foreign key (account_id, segment)
    references public.accounts (id, segment) on delete cascade,
  constraint people_account_slot_key unique (account_id, person_slot),
  constraint people_email_shape check (
    email is null or (email = lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')
  )
);

create table if not exists public.lists (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts(id) on delete cascade,
  segment text not null check (length(btrim(segment)) > 0),
  lane text not null check (length(btrim(lane)) > 0),
  list_name text not null check (length(btrim(list_name)) > 0),
  score numeric,
  score_label text,
  source_row_id text,
  raw_json jsonb not null default '{}'::jsonb,
  loaded_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lists_account_segment_fkey foreign key (account_id, segment)
    references public.accounts (id, segment) on delete cascade,
  constraint lists_account_name_key unique (account_id, list_name)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  segment text not null check (length(btrim(segment)) > 0),
  lane text not null check (length(btrim(lane)) > 0),
  message_type text not null check (length(btrim(message_type)) > 0),
  angle text,
  recipient_role text not null check (length(btrim(recipient_role)) > 0),
  sequence_step smallint not null default 0 check (sequence_step between 0 and 99),
  send_day smallint check (send_day is null or send_day between 1 and 365),
  subject text not null check (length(btrim(subject)) > 0),
  body text not null check (length(btrim(body)) > 0),
  is_draft boolean not null default true,
  raw_json jsonb not null default '{}'::jsonb,
  loaded_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint messages_segment_lane_type_role_step_subject_key
    unique (segment, lane, message_type, recipient_role, sequence_step, subject)
);

create index if not exists accounts_segment_idx on public.accounts (segment, lane, name);
create index if not exists people_account_idx on public.people (account_id, person_slot);
create index if not exists people_email_idx on public.people (segment, email) where email is not null;
create index if not exists lists_segment_score_idx on public.lists (segment, score desc nulls last);
create index if not exists messages_segment_angle_idx on public.messages (segment, angle, lane);

-- Runtime data is loaded by a private, locally invoked database client. No anon/authenticated
-- policies are provided; the browser-facing roles cannot read or mutate these prospect records.
alter table public.accounts enable row level security;
alter table public.people enable row level security;
alter table public.lists enable row level security;
alter table public.messages enable row level security;

drop trigger if exists p2_accounts_updated_at on public.accounts;
create trigger p2_accounts_updated_at before update on public.accounts
  for each row execute function public.p2_set_updated_at();
drop trigger if exists p2_people_updated_at on public.people;
create trigger p2_people_updated_at before update on public.people
  for each row execute function public.p2_set_updated_at();
drop trigger if exists p2_lists_updated_at on public.lists;
create trigger p2_lists_updated_at before update on public.lists
  for each row execute function public.p2_set_updated_at();
drop trigger if exists p2_messages_updated_at on public.messages;
create trigger p2_messages_updated_at before update on public.messages
  for each row execute function public.p2_set_updated_at();

create or replace view public.segment_read with (security_invoker = true) as
with segments as (
  select segment from public.accounts
  union
  select segment from public.messages
), account_counts as (
  select segment, count(*)::bigint as accounts
  from public.accounts group by segment
), person_counts as (
  select segment,
    count(*) filter (where nullif(btrim(full_name), '') is not null)::bigint as people_found,
    count(*) filter (where nullif(btrim(email), '') is not null)::bigint as emails_found
  from public.people group by segment
), score_counts as (
  select segment, avg(score)::numeric as score,
    count(score)::bigint as accounts_scored
  from public.lists group by segment
)
select s.segment,
  coalesce(a.accounts, 0)::bigint as accounts,
  coalesce(p.people_found, 0)::bigint as people_found,
  coalesce(p.emails_found, 0)::bigint as emails_found,
  sc.score,
  coalesce(sc.accounts_scored, 0)::bigint as accounts_scored
from segments s
left join account_counts a using (segment)
left join person_counts p using (segment)
left join score_counts sc using (segment);

comment on view public.segment_read is
  'P2 aggregate only. Emails are source-provided/loaded non-empty emails; scores are averages only of explicitly supplied scores, never inferred missing scores.';
comment on table public.accounts is 'P2 accounts keyed idempotently by segment and domain; raw source evidence retained.';
comment on table public.people is 'P2 contact candidates; names/roles do not imply verified current employment or deliverable inbox.';
comment on table public.lists is 'P2 list membership per segment account; score is present only when a numeric source score exists.';
comment on table public.messages is 'P2 draft copy only. Records here are not sent and carry no send authorization.';
