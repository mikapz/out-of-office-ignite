// Intent pick + a drafted answer.
//
// This is the generic port of the reply ladder: classify what the reply is doing, then fill a
// short, plain draft the human can send, edit or throw away. Deterministic on purpose — no model
// call, no key, no latency. When `confidence` is low the draft is a starting point, not an answer.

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

export interface Draft {
  intent: Intent;
  confidence: 'high' | 'low';
  text: string;
  notes: string[];
}

interface Rule {
  intent: Intent;
  phrases: string[];
}

// Order matters: the first rule that matches wins, most specific first.
const RULES: Rule[] = [
  {
    intent: 'out_of_office',
    phrases: ['out of office', 'out of the office', 'automatic reply', 'auto-reply', 'autoreply', 'on leave', 'away until', 'maternity leave', 'parental leave', 'fora do escritório'],
  },
  {
    intent: 'unsubscribe',
    phrases: ['unsubscribe', 'remove me', 'stop emailing', 'do not contact', "don't contact", 'take me off', 'stop contacting'],
  },
  { intent: 'wrong_person', phrases: ['wrong person', 'not the right person', 'not my area', 'not my call', 'no longer at', 'left the company'] },
  { intent: 'not_interested', phrases: ['not interested', 'no thanks', 'no thank you', "we're good", 'we are good', 'all set', 'not for us', 'não tenho interesse', 'no me interesa'] },
  { intent: 'not_now', phrases: ['not now', 'not right now', 'next quarter', 'next year', 'circle back', 'not a priority', 'too early', 'no time', "don't have time"] },
  { intent: 'interested', phrases: ['yes', 'interested', 'sounds good', 'tell me more', 'send it', 'curious', 'keen', 'would like', 'happy to', 'let’s do it', "let's do it", 'book', 'chat', 'call', 'how does it work', 'more info', 'details', 'sure', 'sim', 'tenho interesse'] },
];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const regexes = RULES.map((r) => ({
  intent: r.intent,
  re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${r.phrases.map(esc).join('|')})(?![\\p{L}\\p{N}])`, 'iu'),
}));

const firstWord = (name: string | null): string => (name ?? '').trim().split(/\s+/)[0] ?? '';

const hello = (firstName: string) => (firstName ? `Hi ${firstName},` : 'Hi,');

const sign = (signature: string) => (signature ? `\n\n${signature}` : '');

const book = (link: string) => (link ? ` ${link}` : '');

export function draftAnswer(
  body: string,
  opts: { firstName: string | null; signature: string; calendarLink: string; list?: ListDelivery | null },
): Draft {
  const text = body.replace(/\r\n/g, '\n').trim();
  const lower = text.toLowerCase();
  const firstName = firstWord(opts.firstName);
  const notes: string[] = [];
  if (!text) notes.push('empty reply body: nothing to draft from');

  const hit = regexes.find((r) => r.re.test(lower));
  const intent: Intent = hit?.intent ?? 'unclear';
  const isQuestion = text.includes('?');
  const short = text.split(/\s+/).filter(Boolean).length <= 12;

  switch (intent) {
    case 'out_of_office':
      return {
        intent,
        confidence: 'high',
        notes: ['auto-reply: no answer needed, the sequence should skip it'],
        text: `(auto-reply, do not answer)\n\n${text.slice(0, 200)}`,
      };
    case 'unsubscribe':
      return {
        intent,
        confidence: 'high',
        notes: ['remove from every sequence and mark do-not-contact'],
        text: `${hello(firstName)}\n\nDone, I have taken you off the list. Sorry for the interruption.${sign(opts.signature)}`,
      };
    case 'not_interested':
      return {
        intent,
        confidence: 'high',
        notes: ['one short close, no second pitch'],
        text: `${hello(firstName)}\n\nUnderstood, thanks for reading. I will leave it there. If the list ever gets useful for one of your portfolio companies, you know where I am.${sign(opts.signature)}`,
      };
    case 'not_now':
      return {
        intent,
        confidence: 'high',
        notes: ['ask for a month, not a meeting'],
        text: `${hello(firstName)}\n\nFair. When is a better month? I will come back then and not before.${sign(opts.signature)}`,
      };
    case 'wrong_person':
      return {
        intent,
        confidence: 'high',
        notes: ['ask for the name, keep it to one line'],
        text: `${hello(firstName)}\n\nThanks for saying. Who owns this on your side? Happy to take it there and leave you out of it.${sign(opts.signature)}`,
      };
    case 'interested':
      if (opts.list) {
        const l = opts.list;
        return {
          intent,
          confidence: isQuestion ? 'low' : 'high',
          notes: ['list delivery: values come from the campaign config', ...(isQuestion ? ['they asked something: check the answer covers it'] : [])],
          text: `${hello(firstName)} here's ${l.portco}'s list: ${l.list_size} buyers, ${l.emails_found} with a work email, ${l.warm_path_n} with a possible warm path (${l.warm_path_note}). Open it here: ${l.list_url}. Want me to build the next one for another company you backed? ${l.sender || opts.signature}`,
        };
      }
      return {
        intent,
        confidence: isQuestion ? 'low' : 'high',
        notes: isQuestion ? ['they asked something: answer the question first, then the ask'] : [],
        text: `${hello(firstName)}\n\nGood. The shortest next step is a 15-minute call: I show you the list for one portfolio company and you tell me if it is worth the second one.${book(opts.calendarLink)}${sign(opts.signature)}`,
      };
    case 'question':
      return { intent, confidence: 'low', notes: [], text: '' };
    default:
      return {
        intent: isQuestion ? 'question' : 'unclear',
        confidence: 'low',
        notes: [
          ...notes,
          isQuestion ? 'reads as a question: answer it in the first line' : 'no clear signal: write this one by hand',
          ...(short ? ['short reply: it is probably a fragment of a longer thought'] : []),
        ],
        text: '',
      };
  }
}
