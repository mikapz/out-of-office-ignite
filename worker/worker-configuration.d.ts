// Bindings and variables this Worker expects. Secrets are set with `wrangler secret put`, never here.
// Every name is also listed, without values, in .dev.vars.example; defaults live in src/config.ts.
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

  /** Optional JSON: draft copy, merged key by key over config/drafts.example.json. */
  DRAFT_TEMPLATES?: string;
  /** Optional JSON: intent rules, replacing config/intents.example.json. */
  INTENT_PHRASES?: string;

  /** Optional numeric limits (string or number); unset/invalid = the default in src/config.ts. */
  MAX_BODY_BYTES?: string | number;
  DEDUPE_TTL_DAYS?: string | number;
  DROPPED_KEYS_MAX?: string | number;
  AUTOREPLY_EXCERPT_CHARS?: string | number;
  SHORT_REPLY_WORDS?: string | number;
  SLACK_WHO_CHARS?: string | number;
  SLACK_SUBJECT_CHARS?: string | number;
  SLACK_META_CHARS?: string | number;
  SLACK_BODY_CHARS?: string | number;
  SLACK_DRAFT_CHARS?: string | number;
  SLACK_NOTES_CHARS?: string | number;

  /** Optional: when both are set, every reply is also written to SUPABASE_REPLIES_TABLE. */
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  /** Optional: table name for reply rows. Default `replies`. */
  SUPABASE_REPLIES_TABLE?: string;
}
