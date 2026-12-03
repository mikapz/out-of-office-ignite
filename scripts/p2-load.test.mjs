import test from 'node:test';
import assert from 'node:assert/strict';
import { readLocalRows } from './p2-load.mjs';
import { loadCopy } from './p2-loopster.mjs';

test('loads exactly the two specified CSV selections with stable source tagging', () => {
  const rows = readLocalRows();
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

test('parses specified copy into safe unsent rows for all three segments', () => {
  const messages = loadCopy();
  assert.equal(messages.length, 38);
  assert.ok(messages.every((row) => row.segment && row.lane && row.is_draft));
  assert.ok(messages.every((row) => row.body && row.subject && row.sequence_step !== null));
  assert.equal(messages.filter((row) => row.message_type === 'linkedin_connection').length, 6);
  assert.equal(messages.filter((row) => row.message_type === 'linkedin_message').length, 6);
  assert.equal(messages.filter((row) => row.message_type === 'email').length, 24);
  assert.equal(messages.filter((row) => row.message_type === 'referral_note').length, 2);
  assert.deepEqual(new Set(messages.map((row) => row.segment)), new Set(['hands_on_gtm_funds', 'exec_search', 'independent_benefits_brokers']));
});
