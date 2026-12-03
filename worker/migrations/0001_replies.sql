-- replies: one row per sequencer reply, the drafted answer next to it.
-- Optional table: the Worker pings Slack with or without it. Run this in the Supabase SQL editor,
-- or `supabase db push` if the project uses migrations.

create table if not exists public.replies (
  id             uuid primary key default gen_random_uuid(),
  received_at    timestamptz not null default now(),
  segment        text,
  campaign       text,
  from_email     text,
  subject        text,
  body           text,
  drafted_answer text,
  raw            jsonb not null default '{}'::jsonb
);

-- The two reads that matter: "what came in today" and "what came in per segment".
create index if not exists replies_received_at_idx on public.replies (received_at desc);
create index if not exists replies_segment_idx on public.replies (segment, received_at desc);
create index if not exists replies_from_email_idx on public.replies (from_email);

-- Service-role only. The Worker writes with the service key; nothing else should reach this table.
alter table public.replies enable row level security;

comment on table public.replies is
  'Sequencer replies. Written by the reply Worker (service role). raw = the payload as received, sent as a JSON string (read it with raw#>>''{}'' on jsonb, or cast ::jsonb on text).';
