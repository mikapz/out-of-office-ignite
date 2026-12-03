// P2 local loader: segment CSVs -> accounts / people / lists.
// Everything run-specific comes from config/p2-load.json (copy the .example); secrets/endpoints from env.
//
//   node scripts/p2-load.mjs                       # dry run: stream + count, writes nothing
//   node scripts/p2-load.mjs --apply [--offset N] [--limit N] [--resume] [--segment KEY] [--config FILE]
//
// Source dir: P2_SOURCE_DIR, else --source-dir, else config.source_dir (relative to the repo root).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { parse as parseCsvStream } from 'csv-parse';
import { parse as parseCsvSync } from 'csv-parse/sync';
import { loadConfig, loadEnv, parseFlags, resolvePath } from './lib/config.mjs';
import { runUnits, connectDb } from './lib/run.mjs';

const CSV_OPTIONS = { columns: true, skip_empty_lines: true, bom: true, trim: true, relax_column_count: false };

export function stableId(...parts) {
  const bytes = crypto.createHash('sha256').update(parts.map((p) => p ?? '').join('\0')).digest().subarray(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

function validName(candidate) {
  const words = candidate.split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 6 || /(?:https?:|www\.|linkedin)/i.test(candidate)) return null;
  if (!/^(?:[\p{L}][\p{L}.’'-]*\.?)(?:\s+[\p{L}][\p{L}.’'-]*\.?){1,5}$/u.test(candidate)) return null;
  if (/^(?:owner|principal|bd|new-business|president|partner|director|vp|head)\b/i.test(candidate)) return null;
  return candidate;
}

// A name column holds "Name (backup ...)" or "Name - title". A role column may embed the primary contact
// after a per-segment slot label (config segments[].role_slot_labels); backups/source prose are never scanned.
function parseNamed(value, slotLabel = null) {
  const text = String(value ?? '').trim();
  if (!text || /^role only\s*:/i.test(text)) return null;
  if (slotLabel !== null) {
    const match = text.match(new RegExp(`^${escapeRe(slotLabel)}\\s*:\\s*`, 'i'));
    if (!match) return null;
    const primary = text.slice(match[0].length).split(/\bbackups?\s*:/i)[0].split(/\s+backups?\b/i)[0];
    return validName(primary.split(/,\s+/)[0].trim());
  }
  return validName(text.split(/\s+\((?:and|backup|alternate)[^)]+\)/i)[0].split(/\s+[–—-]\s+/)[0].trim());
}

export function normalizeSourceRow(s, seg, cfg) {
  const col = cfg.columns; const d = cfg.defaults;
  const domain = String(s[col.domain] ?? '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (!domain || /[\s/@?#]/.test(domain)) throw new Error(`Invalid source domain at ${s._source_file}:${s._source_line}`);
  const segment = seg.key;
  const id = stableId(segment, domain);
  const raw = { ...s }; delete raw._source_file; delete raw._source_line;
  const sourceText = String(s[col.source] ?? '').trim();
  const trueThing = String(s[col.description] ?? '').trim();
  const dateText = String(s[col.date] ?? '').trim() || null;
  const iso = dateText && /^\d{4}-\d\d-\d\d$/.test(dateText) ? dateText : null;
  const labels = seg.role_slot_labels || {};
  const named = (slot) => parseNamed(s[col[`person_${slot}_name`]]) || (labels[slot] ? parseNamed(s[col[`person_${slot}_role`]], labels[slot]) : null);
  const role = (slot) => String(s[col[`person_${slot}_role`]] ?? '').trim() || d.missing_role;
  const scoreRaw = (col.score || []).map((k) => s[k]).find((v) => v !== undefined) ?? null;
  const score = scoreRaw !== null && scoreRaw !== '' && Number.isFinite(Number(scoreRaw)) ? Number(scoreRaw) : null;
  const person = (slot) => ({
    id: stableId(segment, domain, String(slot)), account_id: id, segment, lane: d.lane, person_slot: slot,
    full_name: named(slot), role: role(slot), source_name: sourceText,
    raw_json: { source_file: s._source_file, original_role: s[col[`person_${slot}_role`]] ?? null },
  });
  return {
    account: { id, segment, lane: d.lane, name: String(s[col.company] ?? '').trim(), domain, description: trueThing || null, evidence_source: sourceText || null, source_date_text: dateText, source_date: iso && seg.trust_source_date ? iso : null, raw_json: raw },
    people: [person(1), person(2)],
    list: { id: stableId(segment, domain, d.list_name), account_id: id, segment, lane: d.lane, list_name: d.list_name, score, score_label: score === null ? null : d.score_label, source_row_id: null, raw_json: { source_file: s._source_file, score_is_source_provided: score !== null } },
  };
}

function selectedSegments(cfg, only) {
  if (only && only !== 'all' && !cfg.segments.some((s) => s.key === only)) throw new Error(`Unknown segment: ${only}`);
  return cfg.segments.filter((s) => !only || only === 'all' || s.key === only);
}

export const sourceDir = (cfg, flags = parseFlags()) => process.env.P2_SOURCE_DIR || flags.value('source-dir') || resolvePath(cfg.source_dir);

/** Sync read for previews and tests. Loaders use streamLocalUnits(). */
export function readLocalRows({ cfg = loadConfig('p2-load'), dir = sourceDir(cfg), segment = parseFlags().value('segment') } = {}) {
  const records = { accounts: [], people: [], lists: [] };
  for (const seg of selectedSegments(cfg, segment)) {
    const rows = parseCsvSync(fs.readFileSync(path.join(dir, seg.file), 'utf8'), CSV_OPTIONS);
    rows.forEach((row, i) => {
      const n = normalizeSourceRow({ ...row, _source_file: seg.file, _source_line: i + 2 }, seg, cfg);
      records.accounts.push(n.account); records.people.push(...n.people); records.lists.push(n.list);
    });
  }
  return records;
}

/** Streams each CSV row as one write unit (account + its people + its list row). */
export async function* streamLocalUnits({ cfg, dir, segment = null }) {
  for (const seg of selectedSegments(cfg, segment)) {
    let line = 1;
    for await (const row of fs.createReadStream(path.join(dir, seg.file)).pipe(parseCsvStream(CSV_OPTIONS))) {
      line += 1;
      const tagged = { ...row, _source_file: seg.file, _source_line: line };
      let n;
      // A row that fails to normalize becomes an error unit: logged, never fatal to the batch.
      try { n = normalizeSourceRow(tagged, seg, cfg); }
      catch (e) { yield { key: `${seg.key}:${seg.file}:${line}`, ops: [], error: e }; continue; }
      yield {
        key: `${seg.key}:${n.account.domain}`,
        ops: [{ table: 'accounts', row: n.account }, ...n.people.map((row) => ({ table: 'people', row })), { table: 'lists', row: n.list }],
      };
    }
  }
}

async function main() {
  const flags = parseFlags();
  const cfg = loadConfig('p2-load', { file: flags.config, strict: flags.apply });
  const dir = sourceDir(cfg, flags);
  const units = streamLocalUnits({ cfg, dir, segment: flags.value('segment') });
  let client = null;
  if (flags.apply) client = await connectDb(loadEnv(flags.value('env')), cfg, { ca: flags.value('ca') });
  try {
    const result = await runUnits({ stage: 'p2-load', units, flags, cfg, client });
    console.log(JSON.stringify({ mode: flags.apply ? 'applied' : 'dry-run', segments: selectedSegments(cfg, flags.value('segment')).map((s) => s.key), ...result, sensitive_rows_written_to_stdout: false }, null, 2));
  } finally { if (client) await client.end(); }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
