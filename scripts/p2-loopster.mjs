// P2 combined loader: Loopster saved list + contacts (GET-only), the local segment CSVs, and the copy drafts.
// Run-specific values live in config/p2-loopster.json (copy the .example); LOOPSTER_API_BASE / LOOPSTER_API_KEY
// and the Supabase connection come from env (.env.template).
//
//   node scripts/p2-loopster.mjs                    # dry run: reads sources, streams + counts, writes nothing
//   node scripts/p2-loopster.mjs --apply --confirm-exact-datasets [--offset N] [--limit N] [--resume] [--config FILE]
//
// Loopster reads are GET-only and verified free (wallet + record counters must not move) before any write.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { loadConfig, loadEnv, parseFlags, resolvePath } from './lib/config.mjs';
import { getJson, runUnits, connectDb } from './lib/run.mjs';

const uuid = (...parts) => {
  const b = crypto.createHash('sha256').update(parts.join('\0')).digest().subarray(0, 16);
  b[6] = (b[6] & 0x0f) | 0x50; b[8] = (b[8] & 0x3f) | 0x80;
  const x = b.toString('hex');
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`;
};
const fail = (message) => { throw new Error(message); };

export function normalizeAccountRow(cfg, tableId, row) {
  const domain = String(row.domain || '').trim().toLowerCase();
  if (!domain || /[\s/@?#]/.test(domain)) fail('Invalid saved Loopster account domain');
  const segment = cfg.segment;
  const id = uuid('account', segment, domain);
  const scoreRaw = row.free_score;
  const score = scoreRaw === '' || scoreRaw == null || !Number.isFinite(Number(scoreRaw)) ? null : Number(scoreRaw);
  const idLabel = `${tableId}:${row.source_row_id}`;
  return {
    account: {
      id, segment, lane: cfg.lane, name: String(row.name || '').trim(), domain,
      description: null, evidence_source: String(row.source_tag || '').trim() || null,
      source_date_text: null, source_date: null,
      raw_json: { source: 'Loopster saved list table', loopster_source_row_id: idLabel, fit_pass: row.fit_pass || null,
        our_score: row.our_score ?? null, our_score_status: cfg.list.our_score_status ?? null, alt_score: row.alt_score ?? null },
    },
    list: {
      id: uuid('list', segment, domain, 'qualify'), account_id: id, segment, lane: cfg.lane,
      list_name: cfg.list.list_name, score, score_label: score === null ? null : cfg.list.score_label, source_row_id: idLabel,
      raw_json: { score_meaning: cfg.list.score_meaning ?? null, source_tag: row.source_tag || null,
        score_status: score === null ? 'not provided' : 'partial screening score; not final campaign score' },
    },
  };
}

export function normalizePeopleRow(cfg, row, accountIdByDomain) {
  const name = [row.first_name, row.last_name].filter(Boolean).join(' ').trim();
  const domain = String(row.domain || '').trim().toLowerCase();
  const account_id = accountIdByDomain.get(domain);
  if (!account_id) fail('Saved Loopster contact did not match an account in its domain');
  const slot = cfg.people.pick_values[row.pick] ?? null;
  if (!slot) fail(`Saved Loopster contact was not explicitly selected as one of ${Object.keys(cfg.people.pick_values).join('/')}`);
  return {
    id: uuid('person', cfg.segment, domain, String(slot)), account_id, segment: cfg.segment,
    lane: cfg.lane, person_slot: slot, full_name: name || null,
    role: String(row.title || '').trim() || cfg.people.missing_role,
    email: null, source_name: cfg.people.source_name,
    raw_json: { loopster_saved_person_row_id: row.source_row_id, email_lookup_status: 'not run; no addresses provided' },
  };
}

function parseInlineCopy(file, fileCfg, copyCfg) {
  const { segment, angle_map: angleMap } = fileCfg;
  const sections = copyCfg.section_segments.map((s) => ({ ...s, re: new RegExp(`^##\\s+${s.heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i') }));
  const li = copyCfg.linkedin;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const messages = [];
  let angle = null, role = null, slot = null, step = null, day = null, subject = null, currentSegment = segment, inBody = false, inLinkedin = false, body = [];
  const flush = () => {
    const content = body.join('\n').trim();
    if (content && subject) {
      messages.push({ segment: currentSegment, lane: `draft_copy_person_${slot || 1}`, message_type: step === 0 ? 'referral_note' : 'email', angle: angle || angleMap.default,
        recipient_role: `${role || `person_${slot || 1}`} (person ${slot || 1})`, sequence_step: step,
        send_day: day, subject: subject.replace(/^`|`$/g, ''), body: content, is_draft: true,
        raw_json: { source_file: path.basename(file), source_control: 'public strategy copy source; unsent draft' } });
    }
    subject = null; inBody = false; body = [];
  };
  for (const line of lines) {
    const letterAngle = line.match(/^## Angle ([A-Z])\s*·/i);
    const section = sections.find((s) => s.re.test(line));
    if (letterAngle) { flush(); angle = angleMap[letterAngle[1]] || letterAngle[1]; inLinkedin = false; continue; }
    if (section) { flush(); currentSegment = section.segment; angle = section.angle; inLinkedin = false; continue; }
    if (/^## LinkedIn\b/.test(line)) { flush(); inLinkedin = true; continue; }
    if (inLinkedin && /^\|\s*[A-Z]\s*\|/.test(line)) {
      const cells = line.split('|').slice(1, -1).map((x) => x.trim());
      const letter = cells[0]; const selectedAngle = angleMap[letter] || letter;
      for (const s of [1, 2]) {
        const content = (cells[1] || '').replace(/\s*\*\([^*]*\)\*\s*$/, '').replace(/^\*|\*$/g, '').trim();
        const followup = (cells[2] || '').replace(/^\*|\*$/g, '').trim();
        const dayOne = li.first_day_by_slot[String(s)]; const dayNext = dayOne + li.followup_gap_days;
        if (content) messages.push({ segment, lane: `draft_copy_person_${s}`, message_type: 'linkedin_connection', angle: selectedAngle,
          recipient_role: `person ${s} (role from copy table)`, sequence_step: 1, send_day: dayOne,
          subject: `LinkedIn connection · ${letter}`, body: content, is_draft: true,
          raw_json: { source_file: path.basename(file), source_control: 'unsent draft' } });
        if (followup) messages.push({ segment, lane: `draft_copy_person_${s}`, message_type: 'linkedin_message', angle: selectedAngle,
          recipient_role: `person ${s} (role from copy table)`, sequence_step: 2, send_day: dayNext,
          subject: `LinkedIn accepted · ${letter}`, body: followup, is_draft: true,
          raw_json: { source_file: path.basename(file), source_control: 'conditional unsent draft' } });
      }
      continue;
    }
    // "### [X · ]person N (role) · Email N (day N)" or "### person N · referral note ..., day N"
    const heading = line.match(/^###\s*(?:[A-Za-z0-9]+\s*·\s*)?person\s+([12])(?:\s*\(([^)]+)\))?\s*·\s*(Email\s+(\d+)\s*\(day\s+(\d+)(?:,[^)]+)?\)|referral note[^,]*,\s*day\s+(\d+))/i);
    if (heading) {
      flush(); slot = Number(heading[1]); role = heading[2]?.trim() || `person_${slot}`;
      step = /referral note/i.test(heading[3]) ? 0 : Number(heading[4]);
      day = Number(heading[6] || heading[5]) || null;
      continue;
    }
    if (/^Subject:\s*/i.test(line)) { subject = line.replace(/^Subject:\s*/i, '').trim(); continue; }
    if (line.trim() === '```') {
      if (!inBody) { body = []; inBody = true; } else flush();
      continue;
    }
    if (inBody) body.push(line);
  }
  flush();
  return messages;
}

export const copyDir = (cfg, flags = parseFlags()) => process.env.P2_COPY_DIR || flags.value('copy-dir') || resolvePath(cfg.copy_dir);

export function loadCopy({ cfg = loadConfig('p2-loopster'), dir = copyDir(cfg) } = {}) {
  return cfg.copy.files.flatMap((f) => parseInlineCopy(path.resolve(dir, f.path), f, cfg.copy));
}

function loopsterEnv(env) {
  const base = env('LOOPSTER_API_BASE'); const key = env('LOOPSTER_API_KEY');
  if (!base || !key) fail('Set LOOPSTER_API_BASE and a read-authorized LOOPSTER_API_KEY (see .env.template)');
  return { base: base.replace(/\/$/, ''), key };
}

async function readTable(api, cfg, tableId) {
  const lp = cfg.loopster; const opts = { timeout_ms: lp.timeout_ms, retry: cfg.retry };
  const definition = await getJson(api.base, `/tables/${tableId}`, api.key, opts);
  const table = definition.table;
  if (!table?.id || table.id !== tableId || table.autoplay !== false) fail('The saved Loopster source table failed its identity/manual-run check');
  const columns = new Map(table.columns.map((c) => [c.header, c.id]));
  const rows = []; let page = 1, total = null;
  while (true) {
    if (page > lp.max_pages) fail('Loopster saved-row pagination exceeded config loopster.max_pages');
    const envelope = await getJson(api.base, `/tables/${tableId}/rows?limit=${lp.page_size}&page=${page}`, api.key, opts);
    if (!envelope.success || !Array.isArray(envelope.rows)) fail('Loopster saved rows returned an unexpected response shape');
    total = envelope.pagination?.total;
    rows.push(...envelope.rows.map((r) => ({ source_row_id: r.id, cells: r.cells || {} })));
    if (!envelope.pagination?.hasMore) break;
    page += 1;
  }
  return { table, columns, rows, total };
}

/** GET-only read of the saved list + contacts. Rows are small (bounded by max_pages x page_size). */
export async function readApprovedLoopsterSources(cfg, env) {
  const api = loopsterEnv(env); const lp = cfg.loopster; const opts = { timeout_ms: lp.timeout_ms, retry: cfg.retry };
  const counters = (w) => ({ wallet: w.balance?.spendableUsd, records: w.jobs?.left, apiRecords: w.jobs?.apiLeftToday });
  const before = counters(await getJson(api.base, '/wallet', api.key, opts));
  const workbooks = await getJson(api.base, '/workbooks', api.key, opts);
  const workbook = workbooks.workbooks?.find((x) => x.id === lp.workbook_id);
  if (!workbook || !workbook.tableIds?.includes(lp.list_table_id) || !workbook.tableIds?.includes(lp.people_table_id)) {
    fail(`Source workbook membership check failed (workbook=${Boolean(workbook)}, list=${Boolean(workbook?.tableIds?.includes(lp.list_table_id))}, people=${Boolean(workbook?.tableIds?.includes(lp.people_table_id))})`);
  }
  const [list, people] = await Promise.all([readTable(api, cfg, lp.list_table_id), readTable(api, cfg, lp.people_table_id)]);
  if (list.rows.length !== list.total) fail('Saved list was not fully read');
  if (lp.expected_rows?.list != null && list.total !== lp.expected_rows.list) fail(`Saved list has ${list.total} rows, config expects ${lp.expected_rows.list}`);
  if (lp.expected_rows?.people != null && people.total !== lp.expected_rows.people) fail(`Saved contacts have ${people.total} rows, config expects ${lp.expected_rows.people}`);
  const after = counters(await getJson(api.base, '/wallet', api.key, opts));
  if (JSON.stringify(before) !== JSON.stringify(after)) fail('Loopster wallet or record counters changed during this GET-only read; stopped before any write');
  const cell = (t, r, header) => { const c = t.columns.get(header); return c ? r.cells[c] : null; };
  const pick = (t, r, map) => Object.fromEntries(Object.entries(map).map(([k, header]) => [k, cell(t, r, header)]));
  return { list, people, before, after, savedRows: list.rows.length, contacts: people.rows.length,
    listRow: (r) => ({ ...pick(list, r, lp.list_columns), source_row_id: r.source_row_id }),
    peopleRow: (r) => ({ ...pick(people, r, lp.people_columns), source_row_id: r.source_row_id }) };
}

/** Units in a fixed order: Loopster accounts (+list, +contacts), local CSV rows, then copy messages. */
async function* allUnits({ cfg, vc, localMod, localCfg, localDir, messages }) {
  if (vc) {
    const accountIdByDomain = new Map(); const accountUnits = [];
    for (const r of vc.list.rows) {
      try {
        const n = normalizeAccountRow(cfg, cfg.loopster.list_table_id, vc.listRow(r));
        accountIdByDomain.set(n.account.domain, n.account.id);
        accountUnits.push({ key: `${cfg.segment}:${n.account.domain}`, ops: [{ table: 'accounts', row: n.account }, { table: 'lists', row: n.list }] });
      } catch (e) { accountUnits.push({ key: `${cfg.segment}:row:${r.source_row_id}`, ops: [], error: e }); }
    }
    for (const r of vc.people.rows) {
      const row = vc.peopleRow(r);
      const idx = accountUnits.findIndex((u) => u.key === `${cfg.segment}:${String(row.domain || '').trim().toLowerCase()}`);
      try { const p = normalizePeopleRow(cfg, row, accountIdByDomain); accountUnits[idx].ops.push({ table: 'people', row: p }); }
      catch (e) { accountUnits.push({ key: `${cfg.segment}:contact:${r.source_row_id}`, ops: [], error: e }); }
    }
    yield* accountUnits;
  }
  yield* localMod.streamLocalUnits({ cfg: localCfg, dir: localDir });
  for (const m of messages) yield { key: `message:${m.segment}:${m.lane}:${m.message_type}:${m.sequence_step}:${m.subject}`, ops: [{ table: 'messages', row: m }] };
}

async function main() {
  const flags = parseFlags();
  const cfg = loadConfig('p2-loopster', { file: flags.config, strict: true });
  const localCfg = loadConfig('p2-load', { file: flags.value('local-config') || resolvePath(cfg.local_stage_config), strict: true });
  const env = loadEnv(flags.value('env'));
  const localMod = await import('./p2-load.mjs');
  const localDir = localMod.sourceDir(localCfg, flags);
  const vc = await readApprovedLoopsterSources(cfg, env);
  const messages = loadCopy({ cfg, dir: copyDir(cfg, flags) });
  const summary = {
    read_scope: `Loopster GET-only: saved-list rows ${vc.savedRows}, saved contacts ${vc.contacts}`,
    loopster_counters_unchanged: JSON.stringify(vc.before) === JSON.stringify(vc.after),
    messages: messages.length,
    p1_replies: 'not selected or written',
  };
  if (flags.apply && !flags.has('confirm-exact-datasets')) fail('For an externally scoped load, repeat with --confirm-exact-datasets to match the configured CSV, copy and Loopster sources.');
  const client = flags.apply ? await connectDb(env, cfg, { ca: flags.value('ca') }) : null;
  try {
    const result = await runUnits({ stage: 'p2-loopster', units: allUnits({ cfg, vc, localMod, localCfg, localDir, messages }), flags, cfg, client });
    console.log(JSON.stringify({ mode: flags.apply ? 'applied' : 'dry-run', ...summary, ...result }, null, 2));
  } finally { if (client) await client.end(); }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
