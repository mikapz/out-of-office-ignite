// One normalizer for the reply payload shapes a sequencer sends.
// Smartlead documents three shapes for the same event (flat help-doc, flat API-reference,
// nested core-webhooks); all three land on the same `Reply`.
import { htmlToText } from './text';

export type ReplyProvider = 'smartlead' | 'unknown';

export interface Reply {
  provider: ReplyProvider;
  isReply: boolean;
  eventType: string | null;
  campaignId: string | null;
  leadId: string | null;
  emails: string[]; // every candidate for the lead's own address, lower-cased
  leadName: string | null;
  company: string | null;
  subject: string | null;
  text: string; // full reply, quoted thread NOT yet stripped
  appUrl: string | null;
  sequenceNumber: number | null;
  dedupeKey: string | null;
  messageId: string | null; // the provider's message id, when the payload carries one
  time: string | null;
  missing: string[]; // fields we need that were not there
  raw: Record<string, unknown>;
}

type J = Record<string, unknown>;

const obj = (v: unknown): J | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as J) : null);

const str = (v: unknown): string | null =>
  typeof v === 'string' && v.trim() ? v.trim() : typeof v === 'number' ? String(v) : null;

export function normalize(p: J): Reply {
  const rm = obj(p.reply_message);
  const lead = obj(p.lead);
  const replyObj = obj(p.reply);
  const event = str(p.event_type) ?? str(p.event);

  const text =
    str(rm?.text) ??
    str(p.preview_text) ??
    str(replyObj?.body) ??
    (str(rm?.html) ? htmlToText(str(rm?.html)!) : null) ??
    (str(p.reply_body) ? htmlToText(str(p.reply_body)!) : null) ??
    '';

  const emails = [str(p.sl_lead_email), str(p.to_email), str(lead?.email), str(p.lead_email)]
    .filter((e): e is string => !!e)
    .map((e) => e.toLowerCase());

  const first = str(lead?.first_name);
  const last = str(lead?.last_name);
  const leadId = str(p.sl_email_lead_id) ?? str(p.lead_id) ?? str(lead?.id);
  const messageId = str(rm?.message_id) ?? str(replyObj?.message_id) ?? str(p.message_id);

  const r: Reply = {
    provider: event ? 'smartlead' : 'unknown',
    eventType: event,
    isReply: event === 'EMAIL_REPLY' || event === 'EMAIL_REPLIED',
    campaignId: str(p.campaign_id) ?? str(p.email_campaign_id),
    leadId,
    emails: [...new Set(emails)],
    leadName: str(p.to_name) ?? (first ? [first, last].filter(Boolean).join(' ') : null),
    company: str(lead?.company_name) ?? str(lead?.company) ?? null,
    subject: str(p.subject) ?? str(rm?.subject) ?? str(replyObj?.subject),
    text,
    appUrl: str(p.app_url) ?? str(p.ui_master_inbox_link),
    sequenceNumber:
      typeof p.sequence_number === 'number' ? p.sequence_number : Number(str(p.sequence_number)) || null,
    messageId,
    dedupeKey: messageId ? `msg:${messageId}` : str(p.stats_id) ? `stats:${str(p.stats_id)}` : null,
    time: str(p.event_timestamp) ?? str(p.time_replied) ?? str(rm?.time) ?? str(replyObj?.received_at) ?? str(p.timestamp),
    missing: [],
    raw: p,
  };
  if (!r.campaignId) r.missing.push('campaign_id');
  if (!r.leadId && !r.emails.length) r.missing.push('lead id / lead email');
  if (!r.text) r.missing.push('reply text');
  return r;
}

/** Key names only, never values. Logged so a provider's payload change is visible. */
export function keyPaths(p: unknown, prefix = ''): string[] {
  const o = obj(p);
  if (!o) return [];
  return Object.keys(o)
    .sort()
    .flatMap((k) => {
      const path = prefix ? `${prefix}.${k}` : k;
      const child = obj(o[k]);
      return child ? [path, ...keyPaths(child, path)] : [path];
    });
}
