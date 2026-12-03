// Data tests need the private source files: set P2_SOURCE_DIR (segment CSVs) and P2_COPY_DIR (copy
// markdown root). Without them the data tests skip; config tests (config.test.mjs) always run.
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { readLocalRows } from './p2-load.mjs';
import { loadCopy } from './p2-loopster.mjs';
import { loadConfig, ROOT } from './lib/config.mjs';

const loadCfg = loadConfig('p2-load', { file: path.join(ROOT, 'config', 'p2-load.example.json') });
const loopCfg = loadConfig('p2-loopster', { file: path.join(ROOT, 'config', 'p2-loopster.example.json') });
const srcDir = process.env.P2_SOURCE_DIR;
const cpDir = process.env.P2_COPY_DIR;
const haveSources = Boolean(srcDir && loadCfg.segments.every((s) => fs.existsSync(path.join(srcDir, s.file))));
const haveCopy = Boolean(cpDir && loopCfg.copy.files.every((f) => fs.existsSync(path.join(cpDir, f.path))));

test('loads exactly the two specified CSV selections with stable source tagging', { skip: !haveSources && 'set P2_SOURCE_DIR to the private CSV folder' }, () => {
  const rows = readLocalRows({ cfg: loadCfg, dir: srcDir, segment: 'all' });
  assert.equal(rows.accounts.length, 20);
  assert.equal(rows.people.length, 40);
  assert.equal(rows.lists.length, 20);
  assert.ok(rows.accounts.every((row) => row.segment && row.lane));
  assert.ok(rows.people.every((row) => row.segment && row.lane));
  assert.ok(rows.lists.every((row) => row.segment && row.lane));
  assert.equal(new Set(rows.accounts.map((row) => row.domain)).size, 20);
  assert.equal(rows.people.filter((row) => row.full_name).length, 33);
  assert.equal(rows.people.filter((row) => row.email).length, 0);
  assert.ok(rows.lists.every((row) => row.score === null));
});

test('parses specified copy into safe unsent rows for all three segments', { skip: !haveCopy && 'set P2_COPY_DIR to the private copy folder' }, () => {
  const messages = loadCopy({ cfg: loopCfg, dir: cpDir });
  // 42 = current copy sources (the 3 Dec P2 load stored 38: the VC copy gained a 4-email track afterwards).
  assert.equal(messages.length, 42);
  assert.ok(messages.every((row) => row.segment && row.lane && row.is_draft));
  assert.ok(messages.every((row) => row.body && row.subject && row.sequence_step !== null));
  assert.equal(messages.filter((row) => row.message_type === 'linkedin_connection').length, 6);
  assert.equal(messages.filter((row) => row.message_type === 'linkedin_message').length, 6);
  assert.equal(messages.filter((row) => row.message_type === 'email').length, 28);
  assert.equal(messages.filter((row) => row.message_type === 'referral_note').length, 2);
  assert.deepEqual(new Set(messages.map((row) => row.segment)), new Set(['hands_on_gtm_funds', 'exec_search', 'independent_benefits_brokers']));
});
