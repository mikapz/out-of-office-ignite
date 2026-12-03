// The one place that talks to Slack. Incoming webhook only: no token, no scopes, no bot user.
import type { SavedReply } from './supabase';
import type { Intent } from './draft';
import { ERROR_EXCERPT_CHARS, type Config } from './config';

export interface Ping {
  name: string | null;
  email: string | null;
  company: string | null;
  campaign: string | null;
  segment: string | null;
  step: number | null;
  subject: string | null;
  body: string;
  draft: string;
  draftSlack?: string;
  intent: Intent;
  confidence: 'high' | 'low';
  notes: string[];
  replyUrl: string | null;
  saved: SavedReply;
}

const INTENT_LABEL: Record<Intent, string> = {
  interested: 'interested',
  question: 'question',
  not_now: 'not now',
  not_interested: 'not interested',
  wrong_person: 'wrong person',
  out_of_office: 'auto-reply',
  unsubscribe: 'unsubscribe',
  unclear: 'unclear',
};

// Slack caps a section's text at 3,000 chars and a message at 50 blocks; the char caps are in config.
const cap = (s: string, n: number) => (s.length > n ? `${s.slice(0, n)}…` : s);
const quote = (s: string) => s.split('\n').map((l) => `> ${l}`).join('\n');

export function slackPayload(p: Ping, limits: Config['limits']): unknown {
  const L = limits;
  const who = [p.name, p.company].filter(Boolean).join(' · ') || p.email || 'unknown sender';
  const where = [p.campaign, p.segment ? `segment: ${p.segment}` : null, p.step ? `step ${p.step}` : null]
    .filter(Boolean)
    .join(' · ');

  const head = `:incoming_envelope: *New reply* — ${cap(who, L.SLACK_WHO_CHARS)}`;
  const meta = [p.email, where].filter(Boolean).join('  ·  ');

  const blocks: unknown[] = [
    { type: 'section', text: { type: 'mrkdwn', text: head } },
  ];
  if (meta) blocks.push({ type: 'context', elements: [{ type: 'mrkdwn', text: cap(meta, L.SLACK_META_CHARS) }] });

  blocks.push({ type: 'divider' });
  blocks.push({
    type: 'section',
    text: { type: 'mrkdwn', text: `*They wrote*${p.subject ? ` (${cap(p.subject, L.SLACK_SUBJECT_CHARS)})` : ''}\n${quote(cap(p.body, L.SLACK_BODY_CHARS))}` },
  });

  const draftHead =
    `*Drafted answer* — ${INTENT_LABEL[p.intent]}` +
    (p.confidence === 'low' ? ' · _low confidence, check before sending_' : '');
  const draftBody = p.draftSlack
    ? p.draftSlack.split(String.fromCharCode(10)).map((l) => `> ${l}`).join(String.fromCharCode(10)).slice(0, L.SLACK_DRAFT_CHARS)
    : p.draft
    ? '```' + cap(p.draft, L.SLACK_DRAFT_CHARS) + '```'
    : '_No draft: this one needs a human read._';
  blocks.push({ type: 'divider' });
  blocks.push({ type: 'section', text: { type: 'mrkdwn', text: `${draftHead}\n${draftBody}` } });

  if (p.notes.length) {
    blocks.push({
      type: 'context',
      elements: [{ type: 'mrkdwn', text: cap(p.notes.map((n) => `• ${n}`).join('  '), L.SLACK_NOTES_CHARS) }],
    });
  }

  const tail: string[] = [];
  if (p.replyUrl) tail.push(`<${p.replyUrl}|Open in the sequencer>`);
  tail.push(p.saved.ok ? 'saved to Supabase' : p.saved.skipped ? 'not saved (no Supabase)' : 'Supabase write failed');
  blocks.push({ type: 'context', elements: [{ type: 'mrkdwn', text: tail.join('  ·  ') }] });

  return { text: `New reply — ${who}${p.subject ? ` — ${p.subject}` : ''}`, blocks };
}

export async function postReply(env: Env, ping: Ping, limits: Config['limits']): Promise<void> {
  const res = await fetch(env.SLACK_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(slackPayload(ping, limits)),
  });
  if (!res.ok) throw new Error(`slack ${res.status}: ${(await res.text()).slice(0, ERROR_EXCERPT_CHARS)}`);
}
