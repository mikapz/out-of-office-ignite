import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { parse as parseCsv } from 'csv-parse/sync';
const ROOT = path.resolve(import.meta.dirname, '..');
const CSV_DIR = process.env.P2_SOURCE_DIR || path.resolve(ROOT, 'inputs');
const args = process.argv.slice(2);
const param = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : args[i + 1];
};
const allowedSegment = new Set(['hands_on_gtm_funds', 'exec_search', 'independent_benefits_brokers']);
const configuredSegment = param('segment', 'all');
if (configuredSegment !== 'all' && !allowedSegment.has(configuredSegment)) throw new Error('Unknown segment');
function sourceCsv(filename) {
  const content = fs.readFileSync(path.join(CSV_DIR, filename), 'utf8').replace(/^\uFEFF/, '');
  const rows = parseCsv(content, { columns: true, skip_empty_lines: true, bom: true, trim: true, relax_column_count: false });
  return rows.map((row, i) => ({ ...row, _source_file: filename, _source_line: i + 2 }));
}
function stableId(_prefix, ...parts) {
  const bytes = crypto.createHash('sha256').update(parts.map((p) => p ?? '').join('\0')).digest().subarray(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
function parseNamed(value, slot = null) {
  const text = String(value ?? '').trim();
  if (!text || /^role only\s*:/i.test(text)) return null;
  // P04 embeds primary contacts into their slot field. Require that slot's own label,
  // take its primary name before comma-delimited title, and never scan backup/source prose.
  if (slot !== null && !['person_1_name', 'person_2_name'].includes(slot)) {
    const label = slot === 1 ? /^owner\/principal\s*:\s*/i : /^bd\/new-business\s*:\s*/i;
    const match = text.match(label);
    if (!match) return null;
    const primary = text.slice(match[0].length).split(/\bbackups?\s*:/i)[0].split(/\s+backups?\b/i)[0];
    return validName(primary.split(/,\s+/)[0].trim());
  }
  const candidate = text.split(/\s+\((?:and|backup|alternate)[^)]+\)/i)[0].split(/\s+[–—-]\s+/)[0].trim();
  return validName(candidate);
}
function validName(candidate) {
  const words = candidate.split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 6 || /(?:https?:|www\.|linkedin)/i.test(candidate)) return null;
  if (!/^(?:[\p{L}][\p{L}.’'-]*\.?)(?:\s+[\p{L}][\p{L}.’'-]*\.?){1,5}$/u.test(candidate)) return null;
  if (/^(?:owner|principal|bd|new-business|president|partner|director|vp|head)\b/i.test(candidate)) return null;
  return candidate;
}
function normalizeSourceRow(s, segment) {
  const domain = String(s.domain ?? '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (!domain || /[\s/@?#]/.test(domain)) throw new Error(`Invalid source domain at ${s._source_file}:${s._source_line}`);
  const id = stableId('p2-account-', segment, domain);
  const id1 = stableId('p2-person-', segment, domain, '1');
  const id2 = stableId('p2-person-', segment, domain, '2');
  const raw = { ...s };
  delete raw._source_file; delete raw._source_line;
  const sourceText = String(s.source ?? '').trim();
  const trueThing = String(s['the true thing'] ?? '').trim();
  const dateText = String(s.date ?? '').trim() || null;
  const iso = dateText && /^\d{4}-\d\d-\d\d$/.test(dateText) ? dateText : null;
  const named1 = parseNamed(s.person_1_name, 'person_1_name') || parseNamed(s['person 1 role'], 1);
  const named2 = parseNamed(s.person_2_name, 'person_2_name') || parseNamed(s['person 2 role'], 2);
  const scoreRaw = s['free score'] ?? s['Free score'] ?? s.score ?? null;
  const score = scoreRaw !== null && scoreRaw !== '' && Number.isFinite(Number(scoreRaw)) ? Number(scoreRaw) : null;
  return {
    account: { id, segment, lane: 'source_evidence', name: String(s.company ?? '').trim(), domain, description: trueThing || null, evidence_source: sourceText || null, source_date_text: dateText, source_date: iso && s._source_file !== 'P04-ten.csv' ? iso : null, raw_json: raw },
    people: [
      { id: id1, account_id: id, segment, lane: 'source_evidence', person_slot: 1, full_name: named1, role: explicitRole(s['person 1 role']), source_name: sourceText, raw_json: { source_file: s._source_file, original_role: s['person 1 role'] ?? null } },
      { id: id2, account_id: id, segment, lane: 'source_evidence', person_slot: 2, full_name: named2, role: explicitRole(s['person 2 role']), source_name: sourceText, raw_json: { source_file: s._source_file, original_role: s['person 2 role'] ?? null } },
    ],
    list: { id: stableId('p2-list-', segment, domain, 'primary-qualifying-account'), account_id: id, segment, lane: 'source_evidence', list_name: 'primary_qualifying_account', score, score_label: score === null ? null : 'source_score', source_row_id: null, raw_json: { source_file: s._source_file, score_is_source_provided: score !== null } },
    signal: { id: stableId('p2-signal-', segment, domain, 'primary_source_evidence'), account_id: id, segment, lane: 'source_evidence', signal_type: 'primary_source_evidence', description: trueThing || `Source evidence for ${s.company}`, source: sourceText || 'source not provided', source_date_text: dateText, source_date: iso, score: null, raw_json: { source_file: s._source_file, date_is_publication_date: false } },
  };
}
function explicitRole(v) { return String(v ?? '').trim() || 'role not supplied'; }
export function readLocalRows() {
  const segments = [];
  if (configuredSegment === 'all' || configuredSegment === 'exec_search') {
    segments.push({ key: 'exec_search', rows: sourceCsv('P03a-ten-v2.csv'), file: 'P03a-ten-v2.csv', angles: ['filing_week'] });
  }
  if (configuredSegment === 'all' || configuredSegment === 'independent_benefits_brokers') {
    segments.push({ key: 'independent_benefits_brokers', rows: sourceCsv('P04-ten.csv'), file: 'P04-ten.csv', angles: ['filing_person'] });
  }
  const records = { accounts: [], people: [], lists: [] };
  for (const seg of segments) {
    for (const source of seg.rows) {
      const n = normalizeSourceRow(source, seg.key);
      records.accounts.push(n.account); records.people.push(...n.people); records.lists.push(n.list);
    }
  }
  return records;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) {
  const records = readLocalRows();
  console.log(JSON.stringify({ mode: 'local-preview', counts: Object.fromEntries(Object.entries(records).map(([k,v])=>[k,v.length])), sources: ['P03a-ten-v2.csv','P04-ten.csv','copy-pick2.md','copy.md'], sensitive_rows_written_to_stdout: false }, null, 2));
}
