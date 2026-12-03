// Config + env loading shared by the P2 loaders.
// Run-specific values (segments, files, table ids, column headers, limits) live in config/<stage>.json.
// Secrets and endpoints live in env: process.env first, then .env.local, then .env (Rule 0).
import fs from 'node:fs';
import path from 'node:path';
import { parseEnv } from 'node:util';

export const ROOT = path.resolve(import.meta.dirname, '..', '..');

const PLACEHOLDER = /^<[^>]*>$/;

// Required keys per stage. Dotted paths are checked one level at a time.
export const REQUIRED = {
  'p2-load': ['source_dir', 'logs_dir', 'retry.retries', 'retry.backoff_ms', 'defaults.lane', 'defaults.list_name',
    'defaults.score_label', 'defaults.missing_role', 'columns.domain', 'columns.company', 'segments'],
  'p2-loopster': ['copy_dir', 'logs_dir', 'local_stage_config', 'retry.retries', 'retry.backoff_ms', 'segment', 'lane',
    'loopster.workbook_id', 'loopster.list_table_id', 'loopster.people_table_id', 'loopster.page_size',
    'loopster.max_pages', 'loopster.timeout_ms', 'loopster.list_columns', 'loopster.people_columns',
    'list.list_name', 'list.score_label', 'people.source_name', 'people.missing_role', 'people.pick_values',
    'copy.files', 'copy.section_segments', 'copy.linkedin.first_day_by_slot', 'copy.linkedin.followup_gap_days',
    'db.required_tables'],
};

const get = (obj, dotted) => dotted.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

function findPlaceholders(value, at = '') {
  if (typeof value === 'string') return PLACEHOLDER.test(value.trim()) ? [at] : [];
  if (Array.isArray(value)) return value.flatMap((v, i) => findPlaceholders(v, `${at}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => findPlaceholders(v, at ? `${at}.${k}` : k));
  return [];
}

/**
 * Load and validate config/<stage>.json (or an explicit file).
 * strict=true also rejects "<placeholder>" values, so a copied .example cannot reach a live read or write.
 */
export function loadConfig(stage, { file = null, strict = false } = {}) {
  if (!REQUIRED[stage]) throw new Error(`Unknown config stage: ${stage}`);
  const configPath = file ? path.resolve(file) : path.join(ROOT, 'config', `${stage}.json`);
  if (!fs.existsSync(configPath)) {
    throw new Error(`Config not found: ${path.relative(ROOT, configPath)}. Copy config/${stage}.example.json to config/${stage}.json and fill it.`);
  }
  let cfg;
  try { cfg = JSON.parse(fs.readFileSync(configPath, 'utf8')); }
  catch (e) { throw new Error(`Config is not valid JSON (${path.basename(configPath)}): ${e.message}`); }
  const missing = REQUIRED[stage].filter((k) => get(cfg, k) === undefined || get(cfg, k) === null || get(cfg, k) === '');
  if (missing.length) throw new Error(`Config ${path.basename(configPath)} is missing: ${missing.join(', ')}`);
  if (stage === 'p2-load' && (!Array.isArray(cfg.segments) || !cfg.segments.length || cfg.segments.some((s) => !s.key || !s.file))) {
    throw new Error('Config p2-load: segments must be a non-empty array of { key, file }');
  }
  if (stage === 'p2-loopster' && (!Array.isArray(cfg.copy.files) || cfg.copy.files.some((f) => !f.path || !f.segment || !f.angle_map?.default))) {
    throw new Error('Config p2-loopster: copy.files must be [{ path, segment, angle_map: { default } }]');
  }
  if (strict) {
    const holes = findPlaceholders(cfg);
    if (holes.length) throw new Error(`Config ${path.basename(configPath)} still has placeholders: ${holes.join(', ')}`);
  }
  return Object.freeze({ ...cfg, _path: configPath });
}

/** Resolve a config path value against the repo root unless absolute. */
export const resolvePath = (p) => (path.isAbsolute(p) ? p : path.join(ROOT, p));

/** Env reader: process.env, then an explicit file (--env / P2_ENV_FILE), then .env.local, then .env. Never logs values. */
export function loadEnv(explicitFile = null) {
  const files = [explicitFile || process.env.P2_ENV_FILE, path.join(ROOT, '.env.local'), path.join(ROOT, '.env')].filter(Boolean);
  const fromFiles = {};
  for (const f of files.reverse()) if (fs.existsSync(f)) Object.assign(fromFiles, parseEnv(fs.readFileSync(f, 'utf8')));
  return (name) => (process.env[name] ?? fromFiles[name] ?? '').trim() || null;
}

/** Shared CLI flags (Rule 7): --offset N --limit N --resume, plus named values. */
export function parseFlags(argv = process.argv.slice(2)) {
  const value = (name) => { const i = argv.indexOf(`--${name}`); return i < 0 ? null : argv[i + 1] ?? null; };
  const int = (name) => {
    const v = value(name);
    if (v === null) return null;
    if (!/^\d+$/.test(v)) throw new Error(`--${name} must be a non-negative integer`);
    return Number(v);
  };
  return {
    has: (name) => argv.includes(`--${name}`),
    value,
    offset: int('offset'),
    limit: int('limit'),
    resume: argv.includes('--resume'),
    apply: argv.includes('--apply'),
    config: value('config'),
  };
}
