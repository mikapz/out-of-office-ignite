# reply-to-slack

A Cloudflare Worker that turns a sequencer reply into a Slack message with a drafted answer next
to it, and optionally one row in Supabase.

```
sequencer reply webhook
        │
        ▼
   POST /hook/<token>
        │  normalize (3 Smartlead shapes) → strip the quoted thread → classify intent
        ├──────────────► Supabase `replies` (optional; never blocks the ping)
        └──────────────► Slack: who, what they wrote, the drafted answer, the link back
```

It never sends email to a lead and never calls the sequencer's API. The only outbound calls are
the Slack webhook and Supabase's REST endpoint. The draft is a draft: it goes to Slack, nowhere else.

## What it does not do

- No reply is stored in KV. KV holds a dedupe key for `DEDUPE_TTL_DAYS` (default 7) and the last
  payload's key names.
- No model call. The draft comes from rules, so there is no key, no cost and no latency.
- No campaign filtering by default. Set `CAMPAIGNS` to narrow it; anything not listed is dropped
  silently.

## Setup

```bash
npm install
npx wrangler kv namespace create REPLIES_KV      # paste the id into wrangler.jsonc
npx wrangler secret put WEBHOOK_TOKEN            # any long random string
npx wrangler secret put SLACK_WEBHOOK_URL        # Slack incoming webhook
# optional, only if you want the rows:
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler deploy
```

Then point the sequencer's reply webhook at `https://<worker>/hook/<WEBHOOK_TOKEN>`.

Smartlead, by API (the campaign-level association is `3`):

```bash
curl -X POST "https://server.smartlead.ai/api/v1/webhook/create?api_key=$SMARTLEAD_IGNITE_API_KEY" \
  -H 'content-type: application/json' \
  -d '{"name":"reply-to-slack","webhook_url":"https://<worker>/hook/<token>",
       "email_campaign_id":<campaign id>,"association_type":3,"webhook_type":"NORMAL",
       "event_type_map":{"EMAIL_REPLY":true}}'
```

Smartlead, in the UI: Campaigns → the campaign → Settings → Webhooks → Create webhook →
event `Email Reply`, URL above. A user-level webhook on the same event wins over a campaign one,
so check Account settings → Webhooks if the campaign one stays quiet.

## Supabase

`../db/migrations/001_replies.sql` creates `replies` (id, received_at, segment, campaign, from_email,
subject, body, drafted_answer, raw jsonb); `003_audit_timestamps.sql` adds `raw_json` (generated from
`raw`), `loaded_at` and `updated_at`; `004_replies_natural_key.sql` adds `source_message_id` with a
unique index. Run them in order in the SQL editor. `raw` is sent as a JSON object (older rows hold a
JSON string; `(raw#>>'{}')::jsonb` reads both). With a message id in the payload the Worker upserts on
`source_message_id` (a webhook retry updates the row); without one, or on a table that does not have
004 yet, it inserts. The table name is `SUPABASE_REPLIES_TABLE` (default `replies`). API notes: `../docs/`.
RLS is on with no policy: the service key writes, nothing else reads.

## Configuration

Nothing run-specific lives in `src/`. Defaults are declared once in `src/config.ts` and listed with the
same values in `wrangler.jsonc` "vars"; `.dev.vars.example` names every secret and var (no values).

| Where | Names |
| --- | --- |
| Secrets (`wrangler secret put`) | `WEBHOOK_TOKEN`, `SLACK_WEBHOOK_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |
| Run vars (placeholders in `wrangler.jsonc`) | KV id, `CAMPAIGNS`, `SENDER_SIGNATURE`; optional `CALENDAR_LINK` |
| Copy (JSON vars, default `config/*.example.json`) | `DRAFT_TEMPLATES`, `INTENT_PHRASES` |
| Limits | `MAX_BODY_BYTES`, `DEDUPE_TTL_DAYS`, `DROPPED_KEYS_MAX`, `AUTOREPLY_EXCERPT_CHARS`, `SHORT_REPLY_WORDS`, `SLACK_WHO_CHARS`, `SLACK_SUBJECT_CHARS`, `SLACK_META_CHARS`, `SLACK_BODY_CHARS`, `SLACK_DRAFT_CHARS`, `SLACK_NOTES_CHARS` |
| Table | `SUPABASE_REPLIES_TABLE` (default `replies`) |

`scripts/fallback-ping.mjs` reads `SLACK_WEBHOOK_URL` from the environment, else `worker/.env.local`,
`worker/.env`, then the repo root's `.env.local` / `.env`; never from a parent folder.

## Checking it

```bash
curl https://<worker>/health/<WEBHOOK_TOKEN>     # last payload keys, reply count, last failure
node scripts/fallback-ping.mjs --reason "..."    # posts a clearly-labelled non-reply to Slack
```

`/health` is the useful one: `first_payload_keys` and `last_payload_keys` are how you find out a
provider changed its payload, without storing anyone's reply.

## Drafting

`src/draft.ts` classifies the reply as interested, question, not now, not interested, wrong person,
auto-reply, unsubscribe or unclear, and fills a short plain answer for the ones with a known shape.
It holds no copy: the phrases come from `config/intents.example.json` (override: `INTENT_PHRASES`)
and every sentence from `config/drafts.example.json` (override: `DRAFT_TEMPLATES`, merged key by key).
Both vars take the example file's JSON shape.
A question or an unclear reply gets no draft and says so: a wrong draft costs more than a blank one.
Set `SENDER_SIGNATURE` and `CALENDAR_LINK` to make the drafts ready to send.
