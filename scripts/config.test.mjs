import test from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { loadConfig, parseFlags, ROOT } from './lib/config.mjs';
import { isTransient, HttpError, upsertSql } from './lib/run.mjs';

const example = (stage) => path.join(ROOT, 'config', `${stage}.example.json`);
const tmp = (obj) => { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'p2cfg-')), 'c.json'); fs.writeFileSync(f, JSON.stringify(obj)); return f; };

test('both example configs load and validate', () => {
  const load = loadConfig('p2-load', { file: example('p2-load') });
  assert.ok(load.segments.length >= 1 && load.segments.every((s) => s.key && s.file));
  const loop = loadConfig('p2-loopster', { file: example('p2-loopster') });
  assert.ok(loop.copy.files.every((f) => f.angle_map.default));
});

test('strict mode rejects unfilled <placeholders> so an example cannot reach a live run', () => {
  assert.throws(() => loadConfig('p2-loopster', { file: example('p2-loopster'), strict: true }), /placeholders: loopster\.workbook_id/);
});

test('missing keys, bad JSON, unknown stage and missing file fail loudly', () => {
  const cfg = JSON.parse(fs.readFileSync(example('p2-load'), 'utf8'));
  delete cfg.defaults.lane; delete cfg.logs_dir;
  assert.throws(() => loadConfig('p2-load', { file: tmp(cfg) }), /missing: logs_dir, defaults\.lane/);
  const bad = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'p2cfg-')), 'bad.json'); fs.writeFileSync(bad, '{');
  assert.throws(() => loadConfig('p2-load', { file: bad }), /not valid JSON/);
  assert.throws(() => loadConfig('nope', { file: bad }), /Unknown config stage/);
  assert.throws(() => loadConfig('p2-load', { file: path.join(os.tmpdir(), 'does-not-exist.json') }), /Config not found/);
});

test('flags parse --offset/--limit/--resume and reject non-integers', () => {
  const f = parseFlags(['--apply', '--offset', '10', '--limit', '5', '--resume']);
  assert.deepEqual([f.apply, f.offset, f.limit, f.resume], [true, 10, 5, true]);
  assert.throws(() => parseFlags(['--limit', '-1']), /non-negative integer/);
});

test('retry classifies only transient failures and upserts never touch loaded_at', () => {
  assert.equal(isTransient(new HttpError(429, 'x')), true);
  assert.equal(isTransient(new HttpError(503, 'x')), true);
  assert.equal(isTransient(new HttpError(404, 'x')), false);
  assert.equal(isTransient(Object.assign(new Error('x'), { code: '23505' })), false);
  for (const t of ['accounts', 'people', 'lists', 'messages']) {
    const sql = upsertSql(t);
    assert.ok(!sql.includes('loaded_at') && sql.endsWith('updated_at=now()'));
  }
});
