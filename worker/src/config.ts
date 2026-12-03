// Every tunable value the Worker reads, with its default, in one place.
//
// Numbers and the table name come from wrangler.jsonc "vars" (same defaults listed there). Draft
// copy and intent phrases default to ../config/*.example.json and are overridden by the
// DRAFT_TEMPLATES / INTENT_PHRASES vars (JSON, same shape as the example files).
import draftDefaults from '../config/drafts.example.json';
import intentDefaults from '../config/intents.example.json';
import type { DraftTemplates, IntentRule } from './draft';

export const DEFAULTS = {
  MAX_BODY_BYTES: 262144, // webhook body cap (256 KiB)
  DEDUPE_TTL_DAYS: 7, // how long a seen reply id blocks a webhook retry
  DROPPED_KEYS_MAX: 40, // key names kept on /health for the last dropped reply
  AUTOREPLY_EXCERPT_CHARS: 200, // auto-reply text kept in its "do not answer" draft
  SHORT_REPLY_WORDS: 12, // at or under this many words a reply is flagged as a fragment
  // Slack caps a section's text at 3,000 chars; these keep each piece well under it.
  SLACK_WHO_CHARS: 120,
  SLACK_SUBJECT_CHARS: 120,
  SLACK_META_CHARS: 2900,
  SLACK_BODY_CHARS: 2200,
  SLACK_DRAFT_CHARS: 2600,
  SLACK_NOTES_CHARS: 2900,
  SUPABASE_REPLIES_TABLE: 'replies',
} as const;

// Platform limits, not tuning: a KV key is at most 512 bytes; error excerpts keep logs short.
export const KV_KEY_MAX_CHARS = 400;
export const ERROR_EXCERPT_CHARS = 300;

type NumKey = Exclude<keyof typeof DEFAULTS, 'SUPABASE_REPLIES_TABLE'>;

export interface Config {
  limits: Record<NumKey, number>;
  repliesTable: string;
  drafts: DraftTemplates;
  rules: IntentRule[];
}

const num = (raw: unknown, fallback: number): number => {
  const n = typeof raw === 'number' ? raw : Number(raw);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

const parseJson = (raw: string | undefined, name: string): unknown => {
  if (!raw || !raw.trim()) return null;
  try {
    return JSON.parse(raw);
  } catch {
    console.log(JSON.stringify({ evt: 'config_invalid', var: name }));
    return null;
  }
};

const KNOWN_INTENTS = new Set(['out_of_office', 'unsubscribe', 'wrong_person', 'not_interested', 'not_now', 'interested']);

// {"rules":[{"intent":"...","phrases":{"en":[...],"pt":[...]}}]}; phrases may also be a flat array.
function rulesFrom(src: unknown): IntentRule[] | null {
  const list = (src as { rules?: unknown } | null)?.rules;
  if (!Array.isArray(list)) return null;
  const out: IntentRule[] = [];
  for (const r of list as { intent?: unknown; phrases?: unknown }[]) {
    if (typeof r?.intent !== 'string' || !KNOWN_INTENTS.has(r.intent)) continue;
    const groups = Array.isArray(r.phrases) ? [r.phrases] : Object.values((r.phrases ?? {}) as Record<string, unknown>);
    const phrases = groups.flatMap((g) => (Array.isArray(g) ? g : [])).filter((p): p is string => typeof p === 'string' && !!p.trim());
    if (phrases.length) out.push({ intent: r.intent as IntentRule['intent'], phrases });
  }
  return out.length ? out : null;
}

const TABLE_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

// Vars only change on deploy: build the config once per isolate and per distinct set of values.
let cached: { key: string; config: Config } | null = null;

export function loadConfig(env: Env): Config {
  const key = JSON.stringify([...Object.keys(DEFAULTS).map((k) => env[k as keyof typeof DEFAULTS]), env.DRAFT_TEMPLATES, env.INTENT_PHRASES]);
  if (cached?.key === key) return cached.config;
  const config = buildConfig(env);
  cached = { key, config };
  return config;
}

function buildConfig(env: Env): Config {
  const limits = Object.fromEntries(
    (Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[])
      .filter((k): k is NumKey => k !== 'SUPABASE_REPLIES_TABLE')
      .map((k) => [k, num(env[k], DEFAULTS[k])]),
  ) as Record<NumKey, number>;

  const table = (env.SUPABASE_REPLIES_TABLE ?? '').trim();
  const overrides = parseJson(env.DRAFT_TEMPLATES, 'DRAFT_TEMPLATES');

  return {
    limits,
    repliesTable: TABLE_RE.test(table) ? table : DEFAULTS.SUPABASE_REPLIES_TABLE,
    drafts: {
      ...(draftDefaults as unknown as DraftTemplates),
      ...(overrides && typeof overrides === 'object' && !Array.isArray(overrides) ? (overrides as Partial<DraftTemplates>) : {}),
    },
    rules: rulesFrom(parseJson(env.INTENT_PHRASES, 'INTENT_PHRASES')) ?? rulesFrom(intentDefaults)!,
  };
}
