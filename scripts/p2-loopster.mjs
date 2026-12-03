import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { parseEnv } from 'node:util';
import { Client } from 'pg';

const ROOT = path.resolve(import.meta.dirname, '..');
const API_BASE = 'https://app.loopster.ai/api/v1';
const SEGMENT = 'hands_on_gtm_funds';
const cli = process.argv.slice(2);
const cliValue = (name) => { const i = cli.indexOf(`--${name}`); return i < 0 ? null : cli[i + 1]; };
const privateEnvPath = () => process.env.P2_ENV_FILE || cliValue('env') || path.join(ROOT, '.env');
const sourceDir = () => process.env.P2_SOURCE_DIR || cliValue('source-dir') || path.join(ROOT, 'inputs');
const copyDir = () => process.env.P2_COPY_DIR || cliValue('copy-dir') || path.join(ROOT, 'copy');

const uuid = (...parts) => {
  const b = crypto.createHash('sha256').update(parts.join('\0')).digest().subarray(0, 16);
  b[6] = (b[6] & 0x0f) | 0x50; b[8] = (b[8] & 0x3f) | 0x80;
  const x = b.toString('hex');
  return `${x.slice(0,8)}-${x.slice(8,12)}-${x.slice(12,16)}-${x.slice(16,20)}-${x.slice(20)}`;
};
const error = (message) => { throw new Error(message); };

export function normalizeAccountRow(tableId, row) {
  const domain = String(row.domain || '').trim().toLowerCase();
  if (!domain || /[\s/@?#]/.test(domain)) error('Invalid saved Loopster account domain');
  const segment = SEGMENT;
  const id = uuid('account', segment, domain);
  const scoreRaw = row.free_score;
  const score = scoreRaw === '' || scoreRaw == null || !Number.isFinite(Number(scoreRaw)) ? null : Number(scoreRaw);
  const idLabel = `${tableId}:${row.source_row_id}`;
  return {
    account: {
      id, segment, lane: 'source_evidence', name: String(row.name || '').trim(), domain,
      description: null, evidence_source: String(row.source_tag || '').trim() || null,
      source_date_text: null, source_date: null,
      raw_json: {
        source: 'Loopster saved list table',
        loopster_source_row_id: idLabel,
        fit_pass: row.fit_pass || null,
        our_score: row.our_score ?? null,
        our_score_status: 'preliminary source value; Triggers were not built/validated for this dataset',
        thais_score: row.thais_score ?? null,
      },
    },
    list: {
      id: uuid('list', segment, domain, 'qualify'), account_id: id, segment, lane: 'source_evidence',
      list_name: 'loopster_qualified_accounts', score,
      score_label: score === null ? null : 'loopster_free_score_preliminary',
      source_row_id: idLabel,
      raw_json: {
        score_meaning: 'free SEC/homepage fit score, not completed hands-on-GTM trigger rank',
        source_tag: row.source_tag || null,
        score_status: score === null ? 'not provided' : 'partial screening score; not final campaign score',
      },
    },
  };
}

export function normalizePeopleRow(row, accountIdByDomain) {
  const name = [row.first_name, row.last_name].filter(Boolean).join(' ').trim();
  const domain = String(row.domain || '').trim().toLowerCase();
  const account_id = accountIdByDomain.get(domain);
  if (!account_id) error('Saved Loopster contact did not match an account in its domain');
  const slot = row.pick === 'p1' ? 1 : row.pick === 'p2' ? 2 : null;
  if (!slot) error('Saved Loopster contact was not explicitly selected as p1 or p2');
  return {
    id: uuid('person', SEGMENT, domain, String(slot)), account_id, segment: SEGMENT,
    lane: 'source_evidence', person_slot: slot, full_name: name || null,
    role: String(row.title || '').trim() || 'current title not supplied in saved pick',
    email: null, source_name: 'Loopster saved contacts',
    raw_json: { loopster_saved_person_row_id: row.source_row_id, email_lookup_status: 'not run; no addresses provided' },
  };
}

function parseInlineCopy(file, segment, angleMap) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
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
    const vcAngle = line.match(/^## Angle ([ABC])\s*·/i);
    const pickAngle = line.match(/^##\s+(Search firms × executives leaving public companies|Independent benefits brokers × the federal plan file)/i);
    if (vcAngle) { flush(); angle = angleMap[vcAngle[1]] || vcAngle[1]; inLinkedin = false; continue; }
    if (pickAngle) {
      flush();
      currentSegment = pickAngle[1].startsWith('Search') ? 'exec_search' : 'independent_benefits_brokers';
      angle = currentSegment === 'exec_search' ? 'filing_week' : 'filing_person';
      inLinkedin = false;
      continue;
    }
    if (/^## LinkedIn\b/.test(line)) { flush(); inLinkedin = true; continue; }
    if (inLinkedin && /^\|\s*[ABC]\s*\|/.test(line)) {
      const cells = line.split('|').slice(1, -1).map((x) => x.trim());
      const letter = cells[0]; const selectedAngle = angleMap[letter] || letter;
      for (const slot of [1, 2]) {
        const content = (cells[1] || '').replace(/\s*\*\([^*]*\)\*\s*$/, '').replace(/^\*|\*$/g, '').trim();
        const followup = (cells[2] || '').replace(/^\*|\*$/g, '').trim();
        const dayOne = slot === 1 ? 1 : 3, dayNext = dayOne + 3;
        if (content) messages.push({ segment, lane: `draft_copy_person_${slot}`, message_type: 'linkedin_connection', angle: selectedAngle,
          recipient_role: `person ${slot} (role from copy table)`, sequence_step: 1, send_day: dayOne,
          subject: `LinkedIn connection · ${letter}`, body: content, is_draft: true,
          raw_json: { source_file: path.basename(file), source_control: 'unsent draft' } });
        if (followup) messages.push({ segment, lane: `draft_copy_person_${slot}`, message_type: 'linkedin_message', angle: selectedAngle,
          recipient_role: `person ${slot} (role from copy table)`, sequence_step: 2, send_day: dayNext,
          subject: `LinkedIn accepted · ${letter}`, body: followup, is_draft: true,
          raw_json: { source_file: path.basename(file), source_control: 'conditional unsent draft' } });
      }
      continue;
    }
    const heading = line.match(/^###\s*(?:(?:[ABC]|P(?:03a|04))\s*·\s*)?person\s+([12])(?:\s*\(([^)]+)\))?\s*·\s*(Email\s+(\d+)\s*\(day\s+(\d+)(?:,[^)]+)?\)|referral note[^,]*,\s*day\s+(\d+))/i);
    if (heading) {
      flush(); slot = Number(heading[1]); role = heading[2]?.trim() || `person_${slot}`;
      step = /referral note/i.test(heading[3]) ? 0 : Number(heading[4]);
      day = Number(heading[6] || heading[5]) || null;
      if (!angle && segment !== SEGMENT) angle = segment === 'exec_search' ? 'filing_week' : 'filing_person';
      continue;
    }
    if (/^Subject:\s*/i.test(line)) { subject = line.replace(/^Subject:\s*/i, '').trim(); continue; }
    if (line.trim() === '```') {
      if (!inBody) { body = []; inBody = true; }
      else flush();
      continue;
    }
    if (inBody) body.push(line);
  }
  flush();
  return messages;
}

export function loadCopy() {
  const vcMap = { A: 'network_reach', B: 'one_team_many_lists', C: 'platform_outcomes', default: 'network_reach' };
  return [
    ...parseInlineCopy(path.resolve(copyDir(), 'vc-funds', 'copy.md'), SEGMENT, vcMap),
    ...parseInlineCopy(path.resolve(copyDir(), 'pocket', 'c', 'copy-pick2.md'), 'exec_search', { default: 'filing_week' }),
  ];
}

function privateConfig() {
  const envFile = privateEnvPath();
  if (!fs.existsSync(envFile)) error('The environment file supplied by the operator could not be read');
  const env = parseEnv(fs.readFileSync(envFile, 'utf8'));
  const key = process.env.LOOPSTER_SIJA_KEY || env.LOOPSTER_SIJA_KEY || process.env.LOOPSTER_API_KEY || env.LOOPSTER_API_KEY;
  if (!key) error('Set a read-authorized Loopster key in the selected operator environment file');
  const dbRaw = process.env.SUPABASE_IGNITE_DB_URL || env.SUPABASE_IGNITE_DB_URL;
  const apiRaw = process.env.SUPABASE_IGNITE_URL || env.SUPABASE_IGNITE_URL;
  if (!dbRaw || !apiRaw) error('Set SUPABASE_IGNITE_DB_URL and SUPABASE_IGNITE_URL in the operator environment');
  const db = new URL(dbRaw), api = new URL(apiRaw), projectRef = api.hostname.split('.')[0];
  if (decodeURIComponent(db.username) !== `postgres.${projectRef}` || !db.hostname.endsWith('.pooler.supabase.com')) error('The database URL does not match the supplied project URL');
  const workbookId = process.env.P2_LOOPSTER_WORKBOOK_ID || env.P2_LOOPSTER_WORKBOOK_ID || cliValue('workbook-id');
  const listId = process.env.P2_LOOPSTER_LIST_TABLE_ID || env.P2_LOOPSTER_LIST_TABLE_ID || cliValue('list-table-id');
  const peopleId = process.env.P2_LOOPSTER_PEOPLE_TABLE_ID || env.P2_LOOPSTER_PEOPLE_TABLE_ID || cliValue('people-table-id');
  if (!workbookId || !listId || !peopleId) error('Supply the source workbook, list table, and people table IDs from the authorized workspace');
  return { key, db, projectRef, workbookId, listId, peopleId, caPath: process.env.SUPABASE_IGNITE_POOLER_CA || env.SUPABASE_IGNITE_POOLER_CA || null };
}

async function request(key, route) {
  const res = await fetch(`${API_BASE}${route}`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Loopster read returned HTTP ${res.status}`);
  return res.json();
}
async function readTable(key, tableId) {
  const definition = await request(key, `/tables/${tableId}`);
  const table = definition.table;
  if (!table?.id || table.id !== tableId || table.autoplay !== false) error('The saved Loopster source table failed its identity/manual-run check');
  const columns = new Map(table.columns.map((c) => [c.header, c.id]));
  const rows = [];
  let page = 1, total = null;
  while (true) {
    if (page > 20) error('Loopster saved-row pagination exceeded the bounded read');
    const envelope = await request(key, `/tables/${tableId}/rows?limit=50&page=${page}`);
    if (!envelope.success || !Array.isArray(envelope.rows)) error('Loopster saved rows returned an unexpected response shape');
    total = envelope.pagination?.total;
    rows.push(...envelope.rows.map((r) => ({ source_row_id: r.id, cells: r.cells || {} })));
    if (!envelope.pagination?.hasMore) break;
    page += 1;
  }
  return { table, columns, rows, total };
}

export async function readApprovedLoopsterSources() {
  const { key, workbookId, listId, peopleId } = privateConfig();
  const before = await request(key, '/wallet');
  const beforeState = { wallet: before.balance?.spendableUsd, records: before.jobs?.left, apiRecords: before.jobs?.apiLeftToday };
  const workbooks = await request(key, '/workbooks');
  const workbook = workbooks.workbooks?.find((x) => x.id === workbookId);
  if (!workbook || !workbook.tableIds?.includes(listId) || !workbook.tableIds?.includes(peopleId)) error(`Source workbook membership check failed (workbook=${Boolean(workbook)}, list=${Boolean(workbook?.tableIds?.includes(listId))}, people=${Boolean(workbook?.tableIds?.includes(peopleId))}, workbook_count=${workbooks.workbooks?.length ?? -1}, cli_workbook=${workbookId === cliValue('workbook-id')}, cli_list=${listId === cliValue('list-table-id')}, cli_people=${peopleId === cliValue('people-table-id')})`);
  const [funds, people] = await Promise.all([readTable(key, listId), readTable(key, peopleId)]);
  if (funds.total !== 91 || funds.rows.length !== funds.total) error('Saved VC list source is not the expected fully-read 91-row set');
  if (people.total !== 2 || people.rows.length !== 2) error('Saved contact source does not match the two requested scoped picks');
  const after = await request(key, '/wallet');
  const afterState = { wallet: after.balance?.spendableUsd, records: after.jobs?.left, apiRecords: after.jobs?.apiLeftToday };
  if (JSON.stringify(beforeState) !== JSON.stringify(afterState)) error('Loopster wallet or record counters changed during this GET-only read; stopped before any Supabase write');
  const value = (table, row, header) => { const c = table.columns.get(header); return c ? row.cells[c] : null; };
  const accounts = [], lists = [], accountIdByDomain = new Map();
  for (const r of funds.rows) {
    const data = {
      name: value(funds,r,'Fund'), domain: value(funds,r,'Domain'), source_tag: value(funds,r,'Source tag'),
      free_score: value(funds,r,'Free score'), fit_pass: value(funds,r,'[O] Fit pass'),
      our_score: value(funds,r,'[O] Our score'), thais_score: value(funds,r,'[O] Thais score'), source_row_id: r.source_row_id,
    };
    const n = normalizeAccountRow(listId, data);
    accounts.push(n.account); lists.push(n.list); accountIdByDomain.set(n.account.domain, n.account.id);
  }
  const peopleRows = people.rows.map((r) => normalizePeopleRow({
    source_row_id: r.source_row_id, domain: value(people,r,'[O] Company domain'),
    first_name: value(people,r,'First name'), last_name: value(people,r,'Last name'),
    title: value(people,r,'Job title'), pick: value(people,r,'[O] Pick'),
    work_email: value(people,r,'[O] Work email'), ready: value(people,r,'[O] Ready to send'),
  }, accountIdByDomain));
  return { accounts, lists, people: peopleRows, before: beforeState, after: afterState, savedRows: funds.rows.length, contacts: peopleRows.length };
}

async function saveToIgnite(sources, records, options) {
  const cfg = privateConfig();
  const caPath = options.ca || cfg.caPath;
  if (!caPath || !fs.existsSync(caPath)) error('Live database apply requires the verified Supavisor root-CA PEM from the project Dashboard; certificate checks stay enabled');
  const ca = fs.readFileSync(caPath, 'utf8');
  if (!ca.includes('-----BEGIN CERTIFICATE-----')) error('The configured Supavisor root-CA file is not PEM');
  const client = new Client({ connectionString: cfg.db.toString(), ssl: { rejectUnauthorized: true, ca, servername: cfg.db.hostname }, connectionTimeoutMillis: 12000 });
  await client.connect();
  try {
    await client.query('select 1');
    const who = await client.query('select current_database() db, current_user role');
    if (who.rows[0].db !== 'postgres' || who.rows[0].role !== `postgres.${cfg.projectRef}`) error('Connected Postgres identity did not match the expected project');
    await client.query('begin');
    let countsBefore;
    try {
      await client.query(records.migration);
      countsBefore = await client.query('select (select count(*) from public.accounts where segment = any($1)) accounts, (select count(*) from public.people where segment = any($1)) people, (select count(*) from public.lists where segment = any($1)) lists, (select count(*) from public.messages where segment = any($1)) messages', [sources.segments]);
      async function upsert(table, columns, rows, conflict) {
        for (let start = 0; start < rows.length; start += 100) {
          const batch = rows.slice(start, start + 100);
          if (!batch.length) continue;
          const values = []; const params = [];
          for (const row of batch) {
            const base = params.length;
            for (const col of columns) params.push(row[col] ?? null);
            values.push(`(${columns.map((_, i) => `$${base + i + 1}`).join(',')})`);
          }
          const mutable = columns.filter((c) => !['id','loaded_at'].includes(c));
          const sql = `insert into public.${table} (${columns.join(',')}) values ${values.join(',')} on conflict (${conflict.join(',')}) do update set ${mutable.map((c)=>`${c}=excluded.${c}`).join(',')}, updated_at=now()`;
          await client.query(sql, params);
        }
      }
      await upsert('accounts',['id','segment','lane','name','domain','description','evidence_source','source_date_text','source_date','raw_json'], sources.accounts,['segment','domain']);
      await upsert('people',['id','account_id','segment','lane','person_slot','full_name','role','email','source_name','raw_json'], sources.people,['account_id','person_slot']);
      await upsert('lists',['id','account_id','segment','lane','list_name','score','score_label','source_row_id','raw_json'], sources.lists,['account_id','list_name']);
      await upsert('messages',['segment','lane','message_type','angle','recipient_role','sequence_step','send_day','subject','body','is_draft','raw_json'], sources.messages,['segment','lane','message_type','recipient_role','sequence_step','subject']);
      await client.query('create schema if not exists supabase_migrations');
      await client.query('create table if not exists supabase_migrations.schema_migrations(version text primary key, name text not null, statements text[] not null)');
      const prior = await client.query('select name, statements from supabase_migrations.schema_migrations where version=$1', ['0002']);
      if (prior.rows.length && (prior.rows[0].name !== 'p2_segment_store' || prior.rows[0].statements?.[0] !== records.migration)) error('Migration 0002 already records different SQL; append a new numbered migration instead');
      if (!prior.rows.length) await client.query('insert into supabase_migrations.schema_migrations(version,name,statements) values ($1,$2,$3)', ['0002','p2_segment_store',[records.migration]]);
      await client.query('commit');
    } catch (e) { await client.query('rollback'); throw e; }
    const verify = await client.query('select * from public.segment_read where segment=any($1) order by segment', [sources.segments]);
    const rowCounts = await client.query('select (select count(*)::int from public.accounts where segment=any($1)) accounts,(select count(*)::int from public.people where segment=any($1)) people,(select count(*)::int from public.lists where segment=any($1)) lists,(select count(*)::int from public.messages where segment=any($1)) messages', [sources.segments]);
    return { before: countsBefore.rows[0], after: rowCounts.rows[0], segment_read: verify.rows };
  } finally { await client.end(); }
}

export function profileRows(sources) {
  const count = (rows, fn) => rows.filter(fn).length;
  const people = sources.people;
  return {
    loopster_accounts: sources.loopsterAccountCount,
    local_accounts: sources.localAccounts.length,
    total_accounts: sources.accounts.length,
    people_rows: people.length,
    people_found: count(people, (x) => Boolean(x.full_name)),
    emails_found: count(people, (x) => Boolean(x.email)),
    account_scores_present: count(sources.lists, (x) => x.score !== null),
    messages: sources.messages.length,
  };
}

const url = pathToFileURL(process.argv[1] || '').href;
async function main() {
  const args = process.argv.slice(2), has = (name) => args.includes(`--${name}`), get = (name) => args[args.indexOf(`--${name}`) + 1];
  if (cliValue('env')) process.env.P2_ENV_FILE = cliValue('env');
  if (cliValue('source-dir')) process.env.P2_SOURCE_DIR = cliValue('source-dir');
  if (cliValue('copy-dir')) process.env.P2_COPY_DIR = cliValue('copy-dir');
  const plan = !has('apply');
  const [vc, local, messages] = await Promise.all([
    readApprovedLoopsterSources(), import('./p2-load.mjs'), Promise.resolve(loadCopy()),
  ]);
  const localRows = local.readLocalRows();
  const localAccounts = localRows.accounts;
  const localPeople = localRows.people;
  const localLists = localRows.lists;
  const allAccounts = [...vc.accounts, ...localAccounts];
  const allPeople = [...vc.people, ...localPeople];
  const allLists = [...vc.lists, ...localLists];
  const segments = [...new Set([...allAccounts.map((x) => x.segment), ...messages.map((x) => x.segment)])];
  const records = { accounts: allAccounts, people: allPeople, lists: allLists, messages };
  const source = { ...vc, loopsterAccountCount: vc.accounts.length, accounts: allAccounts, people: allPeople, lists: allLists, localAccounts, localPeople, localLists, messages, segments };
  const summary = {
    profile: profileRows(source),
    read_scope: `Loopster GET-only: saved-list rows ${vc.savedRows}, saved contacts ${vc.contacts}`, 
    loopster_wallet: vc.before && vc.after ? { before: vc.before, after: vc.after, unchanged: JSON.stringify(vc.before) === JSON.stringify(vc.after) } : 'not read',
    score_semantics: 'Saved-list free screening score only, not a validated trigger rank; local CSV sources do not supply scores and remain NULL',
    emails: 'No contacts have a sourced work email; the VC work-email column is empty for both selected people; CSVs contain no email field',
    p1_replies: 'not selected, migrated, or written',
    output_path: path.join(ROOT, 'supabase', 'migrations', '0002_p2_segment_store.sql'),
  };
  if (plan) { console.log(JSON.stringify({ mode: 'dry-run', ...summary }, null, 2)); return; }
  if (!has('confirm-exact-datasets')) error('For an externally scoped load, repeat with --confirm-exact-datasets to match the named CSV, copy, and zero-record Loopster-read sources.');
  const ca = get('ca');
  const migration = fs.readFileSync(path.join(ROOT,'supabase','migrations','0002_p2_segment_store.sql'),'utf8');
  const result = await saveToIgnite(source, { ...records, migration }, { ca });
  console.log(JSON.stringify({ mode: 'applied', ...summary, database: result }, null, 2));
}

function pathToFileURL(file) { return new URL(`file:///${file.replaceAll('\\','/')}`); }
if (process.argv[1] && url === import.meta.url) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
