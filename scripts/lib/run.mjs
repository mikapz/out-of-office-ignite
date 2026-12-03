// Rule 4 runner: streaming per-unit writes, a resumable cursor in logs/, a per-row error log that
// never aborts the batch, and retry/backoff on transient failures (HTTP 429/5xx, pooler/connection drops).
import fs from 'node:fs';
import path from 'node:path';
import { Client } from 'pg';
import { resolvePath } from './config.mjs';

export class HttpError extends Error {
  constructor(status, message, retryAfterMs = null) { super(message); this.status = status; this.retryAfterMs = retryAfterMs; }
}

const TRANSIENT_PG = new Set(['40001', '40P01', '53300', '57P01', '57P02', '57P03', '08000', '08003', '08006']);
const TRANSIENT_NET = new Set(['ECONNRESET', 'ETIMEDOUT', 'ECONNREFUSED', 'EPIPE', 'EAI_AGAIN']);

export function isTransient(e) {
  if (e instanceof HttpError) return e.status === 429 || e.status >= 500;
  if (e?.name === 'TimeoutError') return true;
  return TRANSIENT_PG.has(e?.code) || TRANSIENT_NET.has(e?.code) || TRANSIENT_NET.has(e?.cause?.code);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withRetry(fn, { retries, backoff_ms }) {
  for (let attempt = 0; ; attempt += 1) {
    try { return await fn(attempt); }
    catch (e) {
      if (attempt >= retries || !isTransient(e)) throw e;
      const wait = e.retryAfterMs ?? backoff_ms * 2 ** attempt;
      await sleep(wait + Math.floor(Math.random() * backoff_ms));
    }
  }
}

/** GET JSON with Bearer auth, typed errors and retry. Never logs the key. */
export async function getJson(base, route, key, { timeout_ms, retry }) {
  return withRetry(async () => {
    const res = await fetch(`${base}${route}`, { headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(timeout_ms) });
    if (!res.ok) {
      const ra = Number(res.headers.get('retry-after'));
      throw new HttpError(res.status, `GET ${route.split('?')[0]} returned HTTP ${res.status}`, Number.isFinite(ra) && ra > 0 ? ra * 1000 : null);
    }
    return res.json();
  }, retry);
}

/** Cursor + logs for one stage, all under logs_dir (gitignored). */
export function runLog(stage, logsDir) {
  const dir = resolvePath(logsDir);
  fs.mkdirSync(dir, { recursive: true });
  const cursorFile = path.join(dir, `${stage}-cursor.json`);
  const errorFile = path.join(dir, `${stage}-errors.jsonl`);
  const progressFile = path.join(dir, `${stage}-progress.jsonl`);
  return {
    cursorFile, errorFile, progressFile,
    readCursor: () => (fs.existsSync(cursorFile) ? JSON.parse(fs.readFileSync(cursorFile, 'utf8')) : null),
    writeCursor: (c) => fs.writeFileSync(cursorFile, JSON.stringify({ ...c, updated_at: new Date().toISOString() }, null, 2)),
    logError: (entry) => fs.appendFileSync(errorFile, `${JSON.stringify({ at: new Date().toISOString(), ...entry })}\n`),
    logProgress: (entry) => fs.appendFileSync(progressFile, `${JSON.stringify({ at: new Date().toISOString(), ...entry })}\n`),
  };
}

// Schema-coupled upsert specs (match db/migrations/002_segment_store.sql). loaded_at is never in the
// column list, so ON CONFLICT never overwrites it; updated_at is set on conflict (Rule 7).
export const TABLES = {
  accounts: { columns: ['id', 'segment', 'lane', 'name', 'domain', 'description', 'evidence_source', 'source_date_text', 'source_date', 'raw_json'], conflict: ['segment', 'domain'] },
  people: { columns: ['id', 'account_id', 'segment', 'lane', 'person_slot', 'full_name', 'role', 'email', 'source_name', 'raw_json'], conflict: ['account_id', 'person_slot'] },
  lists: { columns: ['id', 'account_id', 'segment', 'lane', 'list_name', 'score', 'score_label', 'source_row_id', 'raw_json'], conflict: ['account_id', 'list_name'] },
  messages: { columns: ['segment', 'lane', 'message_type', 'angle', 'recipient_role', 'sequence_step', 'send_day', 'subject', 'body', 'is_draft', 'raw_json'], conflict: ['segment', 'lane', 'message_type', 'recipient_role', 'sequence_step', 'subject'] },
};

export function upsertSql(table) {
  const { columns, conflict } = TABLES[table];
  const mutable = columns.filter((c) => c !== 'id' && !conflict.includes(c));
  return `insert into public.${table} (${columns.join(',')}) values (${columns.map((_, i) => `$${i + 1}`).join(',')}) `
    + `on conflict (${conflict.join(',')}) do update set ${mutable.map((c) => `${c}=excluded.${c}`).join(',')}, updated_at=now()`;
}

/** One unit = one source row and its dependent rows: [{ table, row }]. Written in its own transaction. */
async function writeUnit(client, unit) {
  await client.query('begin');
  try {
    for (const { table, row } of unit.ops) await client.query(upsertSql(table), TABLES[table].columns.map((c) => row[c] ?? null));
    await client.query('commit');
  } catch (e) { await client.query('rollback').catch(() => {}); throw e; }
}

/**
 * Stream units to the DB (apply) or just count them (dry run). Honors --offset / --limit / --resume.
 * Cursor = index of the next unit; upserts are idempotent, so an overlap on resume makes 0 duplicates.
 */
export async function runUnits({ stage, units, flags, cfg, client = null }) {
  const log = runLog(stage, cfg.logs_dir);
  const prior = flags.resume ? log.readCursor() : null;
  if (flags.resume && !prior) throw new Error(`--resume: no cursor at ${path.relative(resolvePath('.'), log.cursorFile)}`);
  const start = prior ? prior.next : (flags.offset ?? 0);
  const end = flags.limit === null ? Infinity : start + flags.limit;
  const counts = { units_seen: 0, units_written: 0, units_failed: 0, rows: {} };
  let i = 0;
  for await (const unit of units) {
    if (i < start) { i += 1; continue; }
    if (i >= end) break;
    counts.units_seen += 1;
    for (const { table } of unit.ops) counts.rows[table] = (counts.rows[table] ?? 0) + 1;
    if (unit.error) {
      // Source row that could not be normalized: log it and keep going.
      counts.units_failed += 1;
      if (client) {
        log.logError({ index: i, key: unit.key, code: 'normalize', status: null, error: unit.error.message });
        log.writeCursor({ stage, next: i + 1, started_at_index: start, written: counts.units_written, failed: counts.units_failed });
      }
    } else if (client) {
      try {
        await withRetry(() => writeUnit(client, unit), cfg.retry);
        counts.units_written += 1;
        log.logProgress({ index: i, key: unit.key, ops: unit.ops.length });
      } catch (e) {
        counts.units_failed += 1;
        log.logError({ index: i, key: unit.key, code: e.code ?? null, status: e.status ?? null, error: e.message });
      }
      log.writeCursor({ stage, next: i + 1, started_at_index: start, written: counts.units_written, failed: counts.units_failed });
    }
    i += 1;
  }
  return { start, end: Number.isFinite(end) ? end : null, ...counts, logs: client ? { cursor: path.basename(log.cursorFile), errors: path.basename(log.errorFile) } : 'dry run: nothing written' };
}

/**
 * Connect to the Supabase Postgres pooler with certificate verification on (CA PEM required).
 * Checks the URL belongs to the configured project and that the migrated tables exist.
 */
export async function connectDb(env, cfg, { ca: caFlag = null } = {}) {
  const dbRaw = env('SUPABASE_IGNITE_DB_URL');
  const apiRaw = env('SUPABASE_IGNITE_URL');
  if (!dbRaw || !apiRaw) throw new Error('Set SUPABASE_IGNITE_DB_URL and SUPABASE_IGNITE_URL (see .env.template)');
  const db = new URL(dbRaw); const projectRef = new URL(apiRaw).hostname.split('.')[0];
  if (decodeURIComponent(db.username) !== `postgres.${projectRef}` || !db.hostname.endsWith('.pooler.supabase.com')) {
    throw new Error('SUPABASE_IGNITE_DB_URL does not match SUPABASE_IGNITE_URL (expected the project pooler user)');
  }
  const caPath = caFlag || env('SUPABASE_IGNITE_POOLER_CA');
  if (!caPath || !fs.existsSync(caPath)) throw new Error('Set SUPABASE_IGNITE_POOLER_CA to the pooler root-CA PEM (Dashboard > Database > SSL); verification stays on');
  const ca = fs.readFileSync(caPath, 'utf8');
  if (!ca.includes('-----BEGIN CERTIFICATE-----')) throw new Error('SUPABASE_IGNITE_POOLER_CA is not a PEM file');
  const client = new Client({ connectionString: db.toString(), ssl: { rejectUnauthorized: true, ca, servername: db.hostname }, connectionTimeoutMillis: cfg.db?.connect_timeout_ms ?? 12000 });
  await withRetry(() => client.connect(), cfg.retry);
  const who = await client.query('select current_user as role');
  if (who.rows[0].role !== `postgres.${projectRef}` && who.rows[0].role !== 'postgres') throw new Error('Connected Postgres role did not match the project');
  const tables = cfg.db?.required_tables ?? Object.keys(TABLES);
  const exists = await client.query('select t, to_regclass(\'public.\' || t) is not null as ok from unnest($1::text[]) t', [tables]);
  const missing = exists.rows.filter((r) => !r.ok).map((r) => r.t);
  if (missing.length) { await client.end(); throw new Error(`Missing tables ${missing.join(', ')}: apply db/migrations/ first`); }
  return client;
}
