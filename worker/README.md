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

- No reply is stored in KV. KV holds a dedupe key for 7 days and the last payload's key names.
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

`migrations/0001_replies.sql` creates `replies` (id, received_at, segment, campaign, from_email,
subject, body, drafted_answer, raw jsonb). Run it in the SQL editor or with `supabase db push`.
RLS is on with no policy: the service key writes, nothing else reads.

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
A question or an unclear reply gets no draft and says so: a wrong draft costs more than a blank one.
Set `SENDER_SIGNATURE` and `CALENDAR_LINK` to make the drafts ready to send.
