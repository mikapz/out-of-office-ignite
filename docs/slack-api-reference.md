# Slack incoming webhooks reference (9 points)

Used by the P1 Worker (`worker/src/slack.ts`) and `worker/scripts/fallback-ping.mjs` to post into one channel. Docs: `https://api.slack.com/messaging/webhooks`, Block Kit `https://api.slack.com/block-kit`.

## 1. Base URL
`https://hooks.slack.com/services/T…/B…/…`. The whole URL is the secret (`SLACK_WEBHOOK_URL`); it is bound to one channel chosen when the app is installed.

## 2. Endpoints
One: `POST <webhook URL>`.

## 3. Authentication
None beyond the URL. Anyone holding it can post to the channel: keep it in secrets, never in code, logs or chat. Re-issue it (remove and re-add the webhook) if it leaks.

## 4. Request shape
`Content-Type: application/json`, body `{"text": "fallback text", "blocks": [ … ]}`. `text` is the notification / fallback; `blocks` render the message (sections with `mrkdwn`, context, divider). Limits used by the Worker: section text ≤ 3,000 characters (it caps at 2,200–2,900), ≤ 50 blocks. Channel, username and icon overrides are ignored for app webhooks.

## 5. Response shape
Plain text, not JSON: `ok` with HTTP 200 on success; an error string otherwise.

## 6. Rate limits
About 1 message per second per webhook, short bursts allowed; above that Slack answers 429 with `Retry-After`. The Worker posts once per reply.

## 7. Pagination
None.

## 8. Sync vs async
Sync: the 200 means the message was accepted. The Worker does not write its dedupe key until Slack answers 2xx, so a failed post is retried by the sequencer's redelivery.

## 9. Errors
| Status / body | Meaning |
|---|---|
| 400 `invalid_payload`, `invalid_blocks`, `no_text` | malformed JSON / blocks, or missing text |
| 403 `action_prohibited`, `posting_to_general_channel_denied` | workspace policy |
| 404 `channel_not_found`, 410 `channel_is_archived` | the bound channel is gone |
| 404 / 410 `no_service`, `invalid_token` | the webhook was revoked: re-issue it |
| 429 | rate limited: honour `Retry-After` |
| 5xx | transient |

## Live gotchas
1. The answer is the literal text `ok`, not JSON: do not `res.json()` it.
2. A test post to the webhook is a real post in a real channel: label fallbacks and tests as such (the fallback script does).
3. Use a dedicated channel for the test build; the webhook cannot post elsewhere, which is the point.
