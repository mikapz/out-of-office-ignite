// Sequencer reply -> Slack (+ optional Supabase row).
//
// Hard rules, by construction:
//  - This Worker never calls the sequencer's API and never sends email to a lead.
//    The only outbound calls are the Slack webhook and Supabase's REST endpoint.
//  - It stores the reply only when Supabase is configured. Without it, nothing is persisted.
//  - The drafted answer is a draft. Nothing here sends it anywhere but Slack.

import { safeEqual, sha256Hex } from './crypto';
import { normalize, keyPaths, type Reply } from './normalize';
import { draftAnswer, type Draft, type ListDelivery } from './draft';
import { postReply } from './slack';
import { saveReply, type SavedReply } from './supabase';
import { stripQuoted } from './text';
import { loadConfig, KV_KEY_MAX_CHARS, type Config } from './config';

const DAY = 86400; // seconds

const log = (evt: string, data: Record<string, unknown> = {}) => console.log(JSON.stringify({ evt, ...data }));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const notFound = () => new Response('Not found', { status: 404 });

// CAMPAIGNS is one JSON object, optional: {"<campaign-id>":{"name":"Test only","segment":"test"}}.
// Listing a campaign is also how you *limit* which campaigns ping: with it set, anything not in it
// is dropped silently. Leave it empty to accept every campaign on the sequencer.
// An optional "list" object per campaign (portco, list_size, emails_found, warm_path_n, warm_path_note,
// list_url, sender) turns an "interested" draft into the list delivery.
type CampaignInfo = { name: string; segment: string | null; list: ListDelivery | null };

function campaigns(env: Env): Record<string, CampaignInfo> {
  try {
    const raw = JSON.parse(env.CAMPAIGNS ?? '{}') as Record<string, { name?: string; segment?: string; list?: ListDelivery }>;
    return Object.fromEntries(
      Object.entries(raw).map(([id, v]) => [id, { name: v.name ?? id, segment: v.segment ?? null, list: v.list ?? null }]),
    );
  } catch {
    return {};
  }
}

function campaignFor(env: Env, campaignId: string | null): CampaignInfo | null {
  const all = campaigns(env);
  const listed = Object.keys(all).length;
  if (!listed) return { name: campaignId ?? 'unlisted campaign', segment: null, list: null }; // no filter configured: accept all
  if (campaignId) return all[campaignId] ?? null;
  // No campaign in the payload. With exactly one campaign configured there is no ambiguity:
  // attribute it rather than drop a real reply over a payload shape we did not expect.
  const only = Object.values(all);
  return only.length === 1 ? only[0]! : null;
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const parts = url.pathname.split('/').filter(Boolean);
    try {
      // POST /hook/<token> — the sequencer's reply webhook.
      if (parts[0] === 'hook' && parts.length === 2) {
        if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
        if (!safeEqual(parts[1], env.WEBHOOK_TOKEN)) return notFound();
        return await handleHook(request, env, loadConfig(env));
      }

      if (request.method !== 'GET') return notFound();

      // GET /health/<token> — what the last payload looked like, keys only.
      if (parts[0] === 'health' && parts.length === 2) {
        if (!safeEqual(parts[1], env.WEBHOOK_TOKEN)) return notFound();
        const [first, last, failure, count, dropped, droppedCount] = await Promise.all([
          env.REPLIES_KV.get('meta:keys:first', 'json'),
          env.REPLIES_KV.get('meta:keys:last', 'json'),
          env.REPLIES_KV.get('meta:last_failure', 'json'),
          env.REPLIES_KV.get('meta:count'),
          env.REPLIES_KV.get('meta:dropped:last', 'json'),
          env.REPLIES_KV.get('meta:dropped:count'),
        ]);
        return json({
          ok: true,
          replies_seen: Number(count ?? 0),
          dropped_seen: Number(droppedCount ?? 0),
          last_dropped: dropped,
          first_payload_keys: first,
          last_payload_keys: last,
          last_failure: failure,
          supabase: !!env.SUPABASE_URL,
          at: new Date().toISOString(),
        });
      }

      return notFound();
    } catch (e) {
      log('error', { path: parts[0] ?? '', message: e instanceof Error ? e.message : String(e) });
      return new Response('Internal error', { status: 500 });
    }
  },
} satisfies ExportedHandler<Env>;

async function readJsonObject(request: Request, maxBytes: number): Promise<Record<string, unknown> | Response> {
  const len = Number(request.headers.get('content-length') ?? 0);
  if (len > maxBytes) return new Response('Too large', { status: 413 });
  const body = await request.text();
  if (body.length > maxBytes) return new Response('Too large', { status: 413 });
  try {
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    return parsed as Record<string, unknown>;
  } catch {
    return new Response('Bad JSON', { status: 400 });
  }
}

async function handleHook(request: Request, env: Env, cfg: Config): Promise<Response> {
  const payload = await readJsonObject(request, cfg.limits.MAX_BODY_BYTES);
  if (payload instanceof Response) return payload;

  // Key names only, never values: this is how you find out a provider changed its payload.
  const keys = keyPaths(payload);
  if (!(await env.REPLIES_KV.get('meta:keys:first'))) await env.REPLIES_KV.put('meta:keys:first', JSON.stringify(keys));
  await env.REPLIES_KV.put('meta:keys:last', JSON.stringify(keys));

  const reply = normalize(payload);
  if (!reply.isReply) {
    log('ignored_event', { event: reply.eventType ?? 'unknown' });
    return json({ ok: true, ignored: reply.eventType ?? 'unknown' });
  }
  const campaign = campaignFor(env, reply.campaignId);
  if (!campaign) {
    // A reply we refuse to post is a reply someone will assume never arrived. Record it: /health
    // shows the last one and the count, with key names only, so a mis-set CAMPAIGNS or a changed
    // payload is visible instead of silent.
    const dropped = { at: new Date().toISOString(), campaign: reply.campaignId, keys: keys.slice(0, cfg.limits.DROPPED_KEYS_MAX) };
    await env.REPLIES_KV.put('meta:dropped:last', JSON.stringify(dropped));
    await env.REPLIES_KV.put('meta:dropped:count', String(Number((await env.REPLIES_KV.get('meta:dropped:count')) ?? 0) + 1));
    log('ignored_campaign', { campaign: reply.campaignId, keys: keys.length });
    return json({ ok: true, ignored: 'campaign not listed', campaign: reply.campaignId });
  }
  return await processReply(reply, campaign, env, cfg);
}

async function processReply(reply: Reply, campaign: CampaignInfo, env: Env, cfg: Config): Promise<Response> {
  // Same reply delivered twice (webhook retry): answer 200 and stop.
  const dedupe = reply.dedupeKey ?? `h:${await sha256Hex([reply.leadId, reply.emails.join(','), reply.time, reply.text].join('|'))}`;
  const seenKey = `seen:${dedupe.slice(0, KV_KEY_MAX_CHARS)}`;
  if (await env.REPLIES_KV.get(seenKey)) return json({ ok: true, duplicate: true });

  const stripped = stripQuoted(reply.text);
  const body = stripped.text || reply.text;
  const draft: Draft = draftAnswer(body, {
    firstName: reply.leadName,
    signature: env.SENDER_SIGNATURE ?? '',
    calendarLink: env.CALENDAR_LINK ?? '',
    list: campaign.list,
    templates: cfg.drafts,
    rules: cfg.rules,
    autoreplyExcerptChars: cfg.limits.AUTOREPLY_EXCERPT_CHARS,
    shortReplyWords: cfg.limits.SHORT_REPLY_WORDS,
  });

  const receivedAt = reply.time && !Number.isNaN(Date.parse(reply.time)) ? new Date(reply.time).toISOString() : new Date().toISOString();
  const record = {
    received_at: receivedAt,
    segment: campaign.segment,
    campaign: campaign.name,
    from_email: reply.emails[0] ?? null,
    subject: reply.subject,
    body,
    drafted_answer: draft.text || null,
    raw: reply.raw, // an object, so the jsonb column holds JSON, not a JSON string
    source_message_id: reply.messageId,
  };

  // Supabase first, so a row exists even if Slack is down. Failure never blocks the ping.
  let saved: SavedReply = { ok: false, skipped: true };
  try {
    saved = await saveReply(env, cfg.repliesTable, record);
  } catch (e) {
    log('supabase_failed', { message: e instanceof Error ? e.message : String(e) });
    saved = { ok: false, error: e instanceof Error ? e.message : String(e) };
  }

  let slackOk = true;
  try {
    await postReply(env, {
      name: reply.leadName,
      email: reply.emails[0] ?? null,
      company: reply.company,
      campaign: campaign.name,
      segment: record.segment,
      step: reply.sequenceNumber,
      subject: reply.subject,
      body,
      draft: draft.text,
      draftSlack: draft.slackText,
      intent: draft.intent,
      confidence: draft.confidence,
      notes: draft.notes,
      replyUrl: reply.appUrl,
      saved,
    }, cfg.limits);
  } catch (e) {
    slackOk = false;
    log('slack_failed', { message: e instanceof Error ? e.message : String(e) });
  }

  if (!slackOk) {
    await env.REPLIES_KV.put('meta:last_failure', JSON.stringify({ at: new Date().toISOString(), slack: false, supabase: saved }));
    return new Response('Slack failed', { status: 500 }); // no dedupe write: a retry gets through
  }

  await env.REPLIES_KV.put(seenKey, '1', { expirationTtl: cfg.limits.DEDUPE_TTL_DAYS * DAY });
  await env.REPLIES_KV.put('meta:count', String(Number((await env.REPLIES_KV.get('meta:count')) ?? 0) + 1));

  log('reply_pinged', {
    campaign: reply.campaignId,
    intent: draft.intent,
    confidence: draft.confidence,
    saved: saved.ok ? 'supabase' : saved.skipped ? 'skipped' : 'failed',
  });
  return json({ ok: true, intent: draft.intent, saved });
}
