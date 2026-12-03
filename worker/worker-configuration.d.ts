// Bindings and variables this Worker expects. Secrets are set with `wrangler secret put`, never here.
interface Env {
  /** Dedupe + last-payload-keys only. No reply text is stored here. */
  REPLIES_KV: KVNamespace;

  /** Secret: the path segment of /hook/<token> and /health/<token>. */
  WEBHOOK_TOKEN: string;
  /** Secret: Slack incoming webhook URL. */
  SLACK_WEBHOOK_URL: string;

  /** Optional: {"<campaign id>":{"name":"...","segment":"..."}}. Empty = every campaign pings. */
  CAMPAIGNS?: string;
  /** Optional: signed name for the drafted answer. */
  SENDER_SIGNATURE?: string;
  /** Optional: booking link the interested draft offers. */
  CALENDAR_LINK?: string;

  /** Optional: when both are set, every reply is also written to the `replies` table. */
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}
