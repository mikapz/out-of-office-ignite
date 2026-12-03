#!/usr/bin/env node
// Fallback ping: when the webhook path has not produced a reply by the gate, this posts one
// clearly-labelled message to Slack so the channel is not silent. It is not a reply, it never
// pretends to be one, and it writes nothing to Supabase.
//
//   node scripts/fallback-ping.mjs --reason "no reply by 14:45" [--state state.json]
//
// SLACK_WEBHOOK_URL comes from the environment, else from this repo's .env.local / .env (worker/
// first, then the repo root). Never printed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const arg = (n) => {
  const i = argv.indexOf(`--${n}`);
  return i >= 0 ? argv[i + 1] : null;
};

// Only this repo's own env files, never a parent folder's: worker/.env.local, worker/.env, then
// the repo root's .env.local and .env. The environment wins over all of them.
const workerDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENV_FILES = [workerDir, path.dirname(workerDir)].flatMap((d) => [path.join(d, '.env.local'), path.join(d, '.env')]);

function findVar(name) {
  if (process.env[name]?.trim()) return process.env[name].trim();
  for (const p of ENV_FILES) {
    if (!fs.existsSync(p)) continue;
    const m = fs.readFileSync(p, 'utf8').match(new RegExp(String.raw`^\s*${name}\s*=\s*(.+?)\s*$`, 'm'));
    if (m && m[1]) return m[1].trim().replace(/^["']|["']$/g, '');
  }
  return null;
}

const url = findVar('SLACK_WEBHOOK_URL');
if (!url) {
  console.error('No SLACK_WEBHOOK_URL in the environment, worker/.env(.local) or the repo root .env(.local).');
  process.exit(1);
}

const reason = arg('reason') ?? 'the reply did not reach Slack by the gate';
const stateFile = arg('state');
const state = stateFile && fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};

const lines = [
  ':warning: *Fallback ping — not a reply.*',
  `The reply path did not deliver by the gate: ${reason}.`,
  'This message was sent by a script, not by the sequencer webhook.',
];

const facts = [];
if (state.campaign) facts.push(`campaign ${state.campaign}`);
if (state.leads) facts.push(`${state.leads} lead(s) pushed from the table`);
if (state.sent) facts.push(`${state.sent} email(s) sent`);
if (state.worker) facts.push(`worker ${state.worker}`);
if (state.lastReply) facts.push(`last reply seen ${state.lastReply}`);
if (facts.length) lines.push(facts.join('  ·  '));

lines.push('_The real path stays armed: the next reply that arrives posts on its own._');

const res = await fetch(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ text: lines.join('\n') }),
});
if (!res.ok) {
  console.error(`Slack said ${res.status}: ${(await res.text()).slice(0, 200)}`);
  process.exit(1);
}
console.log('fallback ping posted');
