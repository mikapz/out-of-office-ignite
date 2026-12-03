-- 004: natural key on replies (engineering rule 7). Append-only: 001-003 stay as applied.
-- Idempotent: safe to re-run.
--
-- source_message_id = the sequencer's message id for the reply, when the webhook carries one.
-- The Worker upserts on it (POST ?on_conflict=source_message_id, Prefer: resolution=merge-duplicates),
-- so a webhook retry updates the same row: loaded_at stays (003 trigger), updated_at moves.
-- Payloads without a message id are plain inserts; NULLs never collide in a unique index, so
-- those rows are unaffected. Existing rows keep NULL (no backfill: the id sits in raw if needed).

alter table public.replies add column if not exists source_message_id text;

-- Not partial: PostgREST's on_conflict needs an index it can infer without a WHERE clause.
create unique index if not exists replies_source_message_id_key on public.replies (source_message_id);

comment on column public.replies.source_message_id is
  'Sequencer message id of the reply. Unique when present; the Worker upserts on it. NULL = payload had none.';

-- 001's table comment says raw is sent as a JSON string. The Worker now sends the payload as a
-- JSON object; rows written before this change hold a JSON string. (raw#>>'{}')::jsonb reads both.
comment on table public.replies is
  'Sequencer replies. Written by the reply Worker (service role). raw = the payload as received, a jsonb object (older rows: a jsonb string; (raw#>>''{}'')::jsonb reads both). raw_json = generated copy (003). source_message_id = natural key (004).';
