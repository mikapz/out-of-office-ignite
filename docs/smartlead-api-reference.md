# Smartlead API reference (9 points)

Used by the P1 Worker only as a **webhook sender**: Smartlead POSTs reply events to the Worker. The Worker never calls Smartlead. The one outbound call in this repo is the webhook registration command in `worker/README.md`. Official docs: `https://api.smartlead.ai/reference`. Verify limits there before a bulk job.

## 1. Base URL
`https://server.smartlead.ai/api/v1`

## 2. Endpoints
| Job | Call |
|---|---|
| Register a reply webhook on a campaign | `POST /webhook/create` (see worker README) |
| List / read campaigns | `GET /campaigns`, `GET /campaigns/{campaign_id}` |
| Campaign webhooks | `GET /campaigns/{campaign_id}/webhooks` |
| Add leads to a campaign | `POST /campaigns/{campaign_id}/leads` `{lead_list:[…], settings:{…}}` |
| List a campaign's leads (allowlist check before any send) | `GET /campaigns/{campaign_id}/leads?offset=&limit=` |
| Start / pause | `POST /campaigns/{campaign_id}/status` `{status:"START"\|"PAUSED"}` |
| Inbound (to the Worker) | `POST https://<worker>/hook/<WEBHOOK_TOKEN>`, event `EMAIL_REPLY` |

## 3. Authentication
API key as a **query parameter**: `?api_key=$SMARTLEAD_IGNITE_API_KEY`. Smartlead does not accept a Bearer header, so this is the documented exception to "prefer Bearer": never log full request URLs. Inbound webhooks carry no signature; the Worker authenticates them by the secret path segment `WEBHOOK_TOKEN`.

## 4. Request shape
- Webhook create: `{"name", "webhook_url", "email_campaign_id", "association_type":3, "webhook_type":"NORMAL", "event_type_map":{"EMAIL_REPLY":true}}`. `association_type: 3` = campaign-level.
- Add leads: `{"lead_list":[{"email","first_name","last_name","company_name","custom_fields":{…}}], "settings":{"ignore_global_block_list", "ignore_unsubscribe_list", "ignore_duplicate_leads_in_other_campaign"}}`.

## 5. Response shape
- REST: JSON objects; add-leads answers counts (`upload_count`, `already_added_to_campaign`, `duplicate_count`, `invalid_email_count`, …).
- Reply webhook payload comes in **three documented shapes** for the same event (flat help-doc, flat API-reference, nested core-webhooks). `worker/src/normalize.ts` maps all three: event in `event_type` or `event`; reply text in `reply_message.text`, `preview_text`, `reply.body`, `reply_message.html` or `reply_body`; lead email in `sl_lead_email`, `to_email`, `lead.email` or `lead_email`; message id in `reply_message.message_id`, `reply.message_id` or `message_id`.

## 6. Rate limits
Documented as a per-key request rate (about 10 requests per 2 seconds at the time of writing; check the docs). Back off on 429. Webhook delivery is Smartlead's side: return 2xx fast; a non-2xx may be retried, so the Worker dedupes in KV.

## 7. Pagination
`offset` + `limit` on list endpoints (leads, campaigns' leads). Webhooks are one event per POST.

## 8. Sync vs async
REST calls are sync. Replies arrive async through the webhook, seconds to minutes after the reply lands in the mailbox.

## 9. Errors
- 400 on a malformed body; 401/403 on a bad or missing `api_key`; 404 on an unknown campaign id; 429 on rate; 5xx transient.
- A webhook that points at a dead URL fails silently from the campaign's side: use the Worker's `/health/<token>` to see the last payload keys and last failure.

## Live gotchas
1. **`ignore_duplicate_leads_in_other_campaign` reads backwards**: to add a lead that already sits in another campaign you must send `false`. `true` skips it as a duplicate.
2. **A user-level webhook on the same event wins over a campaign-level one.** If the campaign webhook stays quiet, check Account settings → Webhooks.
3. Payload shape varies by doc and by version: store the raw payload (`replies.raw` / `raw_json`) and watch `/health` `first_payload_keys` / `last_payload_keys` to catch a change without storing reply text.
4. Before any test send, list the campaign's leads and match every address against the exact approved allowlist (see AGENTS.md).
