const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", '#x27': "'", '#x2F': '/',
};

export function htmlToText(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#?\w+);/g, (m, e: string) => ENTITIES[e] ?? ENTITIES[e.toLowerCase()] ?? m)
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// A reply usually arrives with the whole thread quoted underneath. The draft should answer the
// new text, not the thread. Cuts at the first quoted-thread marker; `stripped` says whether a
// marker was found at all (no marker => the pick is less certain, so it gets flagged).
const QUOTE_MARKERS = [
  /^\s*On .{4,120} wrote:\s*$/m,
  /^\s*-{2,}\s*Original Message\s*-{2,}/im,
  /^\s*From:\s.+$/m,
  /^\s*_{5,}\s*$/m,
  /^\s*Sent from my /im,
  /^\s*Em .{4,120} escreveu:\s*$/m,
];

export function stripQuoted(text: string): { text: string; stripped: boolean } {
  const normalized = text.replace(/\r\n/g, '\n');
  let cut = normalized.length;
  for (const re of QUOTE_MARKERS) {
    const m = re.exec(normalized);
    if (m && m.index < cut && m.index > 0) cut = m.index;
  }
  const head = normalized.slice(0, cut).trim();
  return { text: head || normalized.trim(), stripped: cut < normalized.length };
}
