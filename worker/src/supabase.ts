// Optional: one row per reply in Supabase. Table: SUPABASE_REPLIES_TABLE (default `replies`), see
// ../db/migrations/001_replies.sql, 003_audit_timestamps.sql and 004_replies_natural_key.sql.
// Not configured => the Worker still pings Slack and stores nothing.
import { ERROR_EXCERPT_CHARS } from './config';

export interface ReplyRow {
  received_at: string;
  segment: string | null;
  campaign: string | null;
  from_email: string | null;
  subject: string | null;
  body: string;
  drafted_answer: string | null;
  /** The payload as received, as an object: JSON.stringify(row) sends it as JSON, so the jsonb
   *  column (and 003's generated raw_json) holds an object, not a JSON string. */
  raw: Record<string, unknown>;
  /** The provider's message id (004). Present => upsert on it; absent => plain insert. */
  source_message_id?: string | null;
}

export type SavedReply = { ok: true } | { ok: false; skipped?: boolean; error?: string };

async function post(env: Env, url: string, prefer: string, body: unknown): Promise<Response> {
  return fetch(url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      apikey: env.SUPABASE_SERVICE_ROLE_KEY!,
      authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      prefer,
    },
    body: JSON.stringify(body),
  });
}

export async function saveReply(env: Env, table: string, row: ReplyRow): Promise<SavedReply> {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) return { ok: false, skipped: true };

  const base = `${env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${table}`;
  const { source_message_id, ...rest } = row;

  // Rule 7: with a message id the write is idempotent on it (004's unique index), so a webhook
  // retry updates the same row instead of adding a second one.
  let res: Response | null = null;
  if (source_message_id) {
    res = await post(env, `${base}?on_conflict=source_message_id`, 'resolution=merge-duplicates,return=minimal', {
      ...rest,
      source_message_id,
    });
    // A table without 004 (no column / no unique index): fall back to the plain insert below so
    // the row still lands. PGRST204 = unknown column, 42P10 = no matching unique constraint.
    if (!res.ok && res.status === 400) {
      const err = await res.text();
      if (!/PGRST204|42P10|source_message_id/.test(err)) throw new Error(`supabase 400: ${err.slice(0, ERROR_EXCERPT_CHARS)}`);
      res = null;
    }
  }
  res ??= await post(env, base, 'return=minimal', rest);
  if (!res.ok) throw new Error(`supabase ${res.status}: ${(await res.text()).slice(0, ERROR_EXCERPT_CHARS)}`);
  return { ok: true };
}
