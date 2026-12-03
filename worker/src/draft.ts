// Intent pick + a drafted answer.
//
// This is the generic port of the reply ladder: classify what the reply is doing, then fill a
// short, plain draft the human can send, edit or throw away. Deterministic on purpose — no model
// call, no key, no latency. When `confidence` is low the draft is a starting point, not an answer.
//
// No copy lives here: the phrases come from INTENT_PHRASES (default config/intents.example.json)
// and every sentence from DRAFT_TEMPLATES (default config/drafts.example.json). See src/config.ts.

export type Intent =
  | 'interested'
  | 'question'
  | 'not_now'
  | 'not_interested'
  | 'wrong_person'
  | 'out_of_office'
  | 'unsubscribe'
  | 'unclear';

// Per-campaign values for the "here is your list" answer. Comes from CAMPAIGNS config, never code.
export interface ListDelivery {
  portco: string;
  list_size: string | number;
  emails_found: string | number;
  warm_path_n: string | number;
  warm_path_note: string;
  list_url: string;
  sender?: string;
}

export interface IntentRule {
  intent: Exclude<Intent, 'question' | 'unclear'>;
  phrases: string[];
}

interface IntentCopy {
  text: string;
  notes?: string[];
  notes_question?: string[];
}

export interface DraftTemplates {
  hello: string;
  hello_no_name: string;
  sign: string;
  book: string;
  out_of_office: IntentCopy;
  unsubscribe: IntentCopy;
  not_interested: IntentCopy;
  not_now: IntentCopy;
  wrong_person: IntentCopy;
  interested: IntentCopy;
  interested_list: IntentCopy;
  list_link_plain: string;
  list_link_slack: string;
  no_draft: { empty?: string; question?: string; unclear?: string; short?: string };
}

export interface Draft {
  intent: Intent;
  confidence: 'high' | 'low';
  text: string;
  /** Slack mrkdwn version (hyperlinks); falls back to `text` in a code block when absent. */
  slackText?: string;
  notes: string[];
}

export interface DraftOptions {
  firstName: string | null;
  signature: string;
  calendarLink: string;
  list?: ListDelivery | null;
  templates: DraftTemplates;
  rules: IntentRule[];
  autoreplyExcerptChars: number;
  shortReplyWords: number;
}

/** One pass: `{name}` -> vars[name]; unknown names stay as written; values are never re-expanded. */
export const fill = (tpl: string | undefined, vars: Record<string, string | number | null | undefined>): string =>
  (tpl ?? '').replace(/\{(\w+)\}/g, (m, k: string) => (k in vars && vars[k] != null ? String(vars[k]) : m));

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Compiled once per rule list (src/config.ts caches the config, so this runs once per isolate).
const compiled = new WeakMap<IntentRule[], { intent: IntentRule['intent']; re: RegExp }[]>();
function regexesFor(rules: IntentRule[]) {
  let r = compiled.get(rules);
  if (!r) {
    r = rules.map((x) => ({
      intent: x.intent,
      re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${x.phrases.map(esc).join('|')})(?![\\p{L}\\p{N}])`, 'iu'),
    }));
    compiled.set(rules, r);
  }
  return r;
}

const firstWord = (name: string | null): string => (name ?? '').trim().split(/\s+/)[0] ?? '';

export function draftAnswer(body: string, opts: DraftOptions): Draft {
  const t = opts.templates;
  const text = body.replace(/\r\n/g, '\n').trim();
  const lower = text.toLowerCase();
  const firstName = firstWord(opts.firstName);
  const notes: string[] = [];
  if (!text && t.no_draft?.empty) notes.push(t.no_draft.empty);

  const hit = regexesFor(opts.rules).find((r) => r.re.test(lower));
  const intent = (hit?.intent ?? 'unclear') as Intent;
  const isQuestion = text.includes('?');
  const short = text.split(/\s+/).filter(Boolean).length <= opts.shortReplyWords;

  const hello = firstName ? fill(t.hello, { first_name: firstName }) : fill(t.hello_no_name, {});
  const vars = {
    hello,
    first_name: firstName,
    signature: opts.signature,
    calendar_link: opts.calendarLink,
    sign: opts.signature ? fill(t.sign, { signature: opts.signature }) : '',
    book: opts.calendarLink ? fill(t.book, { calendar_link: opts.calendarLink }) : '',
    excerpt: text.slice(0, opts.autoreplyExcerptChars),
  };
  const notesFor = (c: IntentCopy | undefined) => [...(c?.notes ?? []), ...(isQuestion ? c?.notes_question ?? [] : [])];

  switch (intent) {
    case 'out_of_office':
    case 'unsubscribe':
    case 'not_interested':
    case 'not_now':
    case 'wrong_person':
      return { intent, confidence: 'high', notes: [...(t[intent]?.notes ?? [])], text: fill(t[intent]?.text, vars) };
    case 'interested':
      if (opts.list) {
        const l = opts.list;
        const listVars = { ...vars, ...l, sender: l.sender || opts.signature };
        const c = t.interested_list;
        return {
          intent,
          confidence: isQuestion ? 'low' : 'high',
          notes: notesFor(c),
          text: fill(c?.text, { ...listVars, list_link: fill(t.list_link_plain, listVars) }),
          slackText: fill(c?.text, { ...listVars, list_link: fill(t.list_link_slack, listVars) }),
        };
      }
      return {
        intent,
        confidence: isQuestion ? 'low' : 'high',
        notes: notesFor(t.interested),
        text: fill(t.interested?.text, vars),
      };
    case 'question':
      return { intent, confidence: 'low', notes: [], text: '' };
    default: {
      const nd = t.no_draft ?? {};
      return {
        intent: isQuestion ? 'question' : 'unclear',
        confidence: 'low',
        notes: [
          ...notes,
          ...[isQuestion ? nd.question : nd.unclear].filter((n): n is string => !!n),
          ...(short && nd.short ? [nd.short] : []),
        ],
        text: '',
      };
    }
  }
}
