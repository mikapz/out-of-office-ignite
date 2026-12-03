// Optional: one row per reply in Supabase (`replies`, see migrations/0001_replies.sql).
// Not configured => the Worker still pings Slack and stores nothing.

export interface ReplyRow {
  received_at: string;
  segment: string | null;
  campaign: string | null;
  from_email: string | null;
  subject: string | null;
  body: string;
  drafted_answer: string | null;
  raw: string; // JSON.stringify(payload): never pass the object, it can land as "[object Object]"
}

export type SavedReply = { ok: true } | { ok: false; skipped?: boolean; error?: string };

export async function saveReply(env: Env, row: ReplyRow): Promise<SavedReply> {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) return { ok: false, skipped: true };

  const res = await fetch(`${env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/replies`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(`supabase ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return { ok: true };
}
