-- 003: audit columns + raw_json on every table (engineering rules 3 and 7).
-- Append-only: 001 and 002 stay as applied. Idempotent: safe to re-run.
--
-- replies (001) had `raw` and `received_at` only:
--   raw_json   = generated copy of `raw` (the Worker keeps writing `raw`; nothing else changes for it)
--   loaded_at  = first touchpoint, backfilled from received_at for existing rows, never overwritten
--   updated_at = set on every update
-- accounts / people / lists / messages (002) already have raw_json, loaded_at and updated_at; their
-- 002 triggers only set updated_at. One shared trigger now also pins loaded_at so no upsert or
-- manual UPDATE can overwrite it.

create or replace function public.set_audit_timestamps()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.loaded_at = old.loaded_at;
  new.updated_at = now();
  return new;
end;
$$;

alter table public.replies add column if not exists raw_json jsonb generated always as (raw) stored;
alter table public.replies add column if not exists loaded_at timestamptz;
alter table public.replies add column if not exists updated_at timestamptz;
update public.replies set loaded_at = received_at where loaded_at is null;
update public.replies set updated_at = received_at where updated_at is null;
alter table public.replies
  alter column loaded_at set default now(),
  alter column loaded_at set not null,
  alter column updated_at set default now(),
  alter column updated_at set not null;

drop trigger if exists replies_audit_timestamps on public.replies;
create trigger replies_audit_timestamps before update on public.replies
  for each row execute function public.set_audit_timestamps();

drop trigger if exists p2_accounts_updated_at on public.accounts;
drop trigger if exists accounts_audit_timestamps on public.accounts;
create trigger accounts_audit_timestamps before update on public.accounts
  for each row execute function public.set_audit_timestamps();

drop trigger if exists p2_people_updated_at on public.people;
drop trigger if exists people_audit_timestamps on public.people;
create trigger people_audit_timestamps before update on public.people
  for each row execute function public.set_audit_timestamps();

drop trigger if exists p2_lists_updated_at on public.lists;
drop trigger if exists lists_audit_timestamps on public.lists;
create trigger lists_audit_timestamps before update on public.lists
  for each row execute function public.set_audit_timestamps();

drop trigger if exists p2_messages_updated_at on public.messages;
drop trigger if exists messages_audit_timestamps on public.messages;
create trigger messages_audit_timestamps before update on public.messages
  for each row execute function public.set_audit_timestamps();

comment on column public.replies.raw_json is 'Generated copy of raw (the payload as received). Read-only; the Worker writes raw.';
comment on column public.replies.loaded_at is 'First touchpoint. Never overwritten (trigger). Backfilled from received_at by 003.';
comment on column public.replies.updated_at is 'Set on every update (trigger).';
