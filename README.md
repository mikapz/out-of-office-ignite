# Out of Office Ignite

Loopster was five weeks old with six named customers.  
Nobody knew its market yet, not even Loopster.  
One campaign is a guess.  
So we built the system that finds it.  
Any pre-PMF company can run the same test.

Not affiliated with Loopster.

```text
Public company intel -> pocket cards + falsification -> list + copy
  -> own-inbox test only -> reply Worker -> Slack + reply draft / Supabase
  -> next segment x message bet
```

The proof tests the wiring, not demand. Signal monitoring, social listening, and the warm follow-up loop are architecture, not delivered features. See [AGENTS.md](AGENTS.md) for approvals and data-handling rules.

Skills ship as the public method (SKILL.md); the sub-skills they call are third-party or bring-your-own.

## Run it on your company

Copy each prompt into your agent, replacing the bracketed inputs. Research and pick first; List and Copy can run in parallel once a pocket is selected. Proof and Store both need Setup, but Store does not depend on Proof or its reply table. Nothing in this recipe sends to prospects.

### 1. Research — [company-intel](skills/company-intel/SKILL.md)

> Follow `skills/company-intel/SKILL.md` for [company], [website], [market], as of [date]. Use public sources only. Return a claim ledger, rival pitches, buyer language, dated reasons to act, free ways to find accounts, and a ranked evidence stack. Link and date each claim, report contrary evidence and gaps, and stop before picking a segment.

### 2. Pick — [pocket](skills/pocket/SKILL.md)

> Follow `skills/pocket/SKILL.md` using [evidence pack] and [candidate segments, if any]. Show pocket cards and wait for my shortlist. For picks, try to rule each out: check stacked dated reasons, whether a rival already says it, a reproducible free count, 10 distinct qualifying companies, and a primary and backup role. Keep failed and untested checks, then wait for my final pick.

### 3. Setup

> Give me a checklist to provision a dedicated test sequencer, Slack destination, isolated Supabase store, and an exact allowlist of individual inboxes we control. List private configuration names from `.env.template`, verify what I still need to confirm, and stop. Do not create or change anything externally, expose credentials or inbox addresses, enable auto-run, or start any campaign.

### 4. List — [loopster-build](skills/loopster-build/SKILL.md)

> Follow `skills/loopster-build/SKILL.md` for [selected pocket], [approved sources], and [wallet and record limits]. Specify eligibility gates, dated evidence, scoring, and exact rows and columns. Show scope and cost for a test dry run, wait for approval, and compare actual results and spend with the plan before asking separately to scale. Stop if the provider, guarded client, price, or quota cannot be verified. No prospect sends.

### 5. Copy

> In parallel with List, use [selected pocket] and [verified claims] to propose three distinct angles for the lead campaign and say what would disprove each. Wait for my angle pick before drafting full sequences: three emails of at most 75 words each per approved angle and per role used. Use placeholders until the list fields are ready. Keep the drafts unsent and ask me to review claims, merge fields, role fit, and whether we can deliver the offer.

### 6. Proof — P1

> Plan an end-to-end reply check using only [explicitly approved controlled inboxes] in a dedicated test campaign. Have the human confirm the exact allowlist and approve the send before doing anything external. Verify that a reply event reaches the Worker, produces a Slack alert and an unsent reply draft, and creates a row in Supabase. If there is no real reply, use a labeled synthetic fixture locally, or replay it externally only with explicit permission. Report which path actually ran. Never send the draft.

### 7. Store — P2

> Using [approved local artifacts] and [isolated Supabase destination], review the P2 migration and draft a least-privilege loader plan for accounts, people, lists, and messages, with signals optional. Tag rows by segment and, where applicable, lane and message angle. Include a segment results view, distinguish synthetic from real evidence, and dry-run with fixtures. Ask the human to review and apply any external change. Report P2 load counts separately from any P1 reply evidence.

### 8. Read

> Read [approved evidence] by segment and message angle. Separate qualified positives, objections to the premise, objections to the offer, and product blocks; exclude internal and synthetic replies from market results. Show denominators and evidence gaps, then recommend the next segment x message bet or the cheapest useful check. If the sample is too small, report insufficient evidence; do not declare a winner.

All SQL lives in [db/migrations/](db/migrations/), numbered and append-only: [001_replies.sql](db/migrations/001_replies.sql) (P1 replies table), [002_segment_store.sql](db/migrations/002_segment_store.sql) (P2 segment store, independent of the replies table) and [003_audit_timestamps.sql](db/migrations/003_audit_timestamps.sql) (`raw_json`, `loaded_at`, `updated_at` on every table) and [004_replies_natural_key.sql](db/migrations/004_replies_natural_key.sql) (`replies.source_message_id` + unique index, so the Worker upserts instead of duplicating). Apply them in order; never edit an applied one, append `005_…` instead. The P2 loaders are public and config-driven; their inputs (CSV rows, copy drafts) stay local and gitignored.

### Run the P2 loaders

```bash
npm install
cp config/p2-load.example.json config/p2-load.json          # segments, CSV files, column headers
cp config/p2-loopster.example.json config/p2-loopster.json  # Loopster workbook/table ids, headers, copy files
# secrets + endpoints: copy .env.template to .env.local and fill it (never commit it)
node scripts/p2-load.mjs                        # dry run: streams the CSVs and counts, writes nothing
node scripts/p2-load.mjs --apply --limit 5      # sample first (Rule 2)
node scripts/p2-load.mjs --apply --resume       # continue from logs/p2-load-cursor.json
node scripts/p2-loopster.mjs --apply --confirm-exact-datasets --limit 5
npm test                                        # config + runner tests; data tests need P2_SOURCE_DIR / P2_COPY_DIR
```

Each `--apply` writes one source row per transaction, logs failed rows to `logs/<stage>-errors.jsonl` without stopping, retries 429/5xx and pooler drops, and keeps its cursor in `logs/<stage>-cursor.json`. Upserts are idempotent on natural keys, so `--offset` / `--resume` overlaps never duplicate. Re-run failed rows with `--offset N --limit 1`.

### Repo layout

```text
config/            p2-load.example.json, p2-loopster.example.json (filled copies are gitignored)
db/migrations/     001_replies.sql, 002_segment_store.sql, 003_audit_timestamps.sql, 004_replies_natural_key.sql
docs/              API references (loopster, smartlead, supabase, slack) + dated build logs
scripts/           p2-load.mjs, p2-loopster.mjs, lib/ (config, runner), tests
skills/            company-intel, pocket, loopster-build
research/loopster/ historical evidence and drafts (read-only)
worker/            P1 reply Worker (see worker/README.md)
  src/config.ts      every tunable default in one place (limits, table name)
  config/            drafts.example.json, intents.example.json (draft copy + intent phrases)
  wrangler.jsonc     vars with the same defaults; KV id, CAMPAIGNS, SENDER_SIGNATURE are placeholders
  .dev.vars.example  every secret/var name, no values
logs/              cursors and per-row error logs (gitignored)
```

API references: [Loopster](docs/loopster-api-reference.md), [Smartlead](docs/smartlead-api-reference.md), [Supabase](docs/supabase-api-reference.md), [Slack webhooks](docs/slack-api-reference.md). Build log: [3 Dec 2026](docs/2026-12-03-ignite-build-log.md).

The Worker code is tracked in this repo; its run-specific values (KV id, campaign ids, signature, draft copy, secrets) are placeholders or example files, and the filled copies (`.dev.vars`, `.env.local`) are gitignored. This handoff is not a deployable demo: configure your own Worker or obtain explicit approval to release the private-derived runtime, and review test-only campaign selection and data retention before deploying.

## 18 guesses -> 3 built -> the rest ready to test

“Built” means build-track outputs, not production campaigns. The remaining guesses are documented as pocket cards or backlog; not all are ready. For example, the Explorium/Vibe pockets are **NO**, and project-based RevOps and calling teams are **NOT TESTED**.

| Build track | Recorded handoff |
| --- | --- |
| Hands-on VC funds (lead) | The offer: a target-account list for one portfolio company. Matching accounts to the fund’s network for warm intros was not built. Of 100 funds loaded, 91 passed the free gates. The trigger test failed, so the ranked Top 20, portfolio-company selection, and target-account list were not ready at that snapshot. |
| Search firms × executive departures (8-K) | Evidence handoff and outreach drafts; no completed Loopster workflow at handoff. |
| Independent benefits brokers (Form 5500) | Evidence handoff and outreach drafts; no completed Loopster workflow at handoff. |

Read the [thesis](research/loopster/thesis.md), [VC campaign plan](research/loopster/vc-funds/PLAN.md), [pocket handover index](research/loopster/pocket/handover-index.md), and [historical copy drafts](research/loopster/vc-funds/copy.md).

## How we ran it on Loopster

3 Dec 2026, BRT. No emails went to prospects.

- **11:12:** VC research was ready. **12:45:** Search-firm and broker evidence handoffs were ready. **13:00:** Planned kickoff for List and Copy.
- **14:45:** Missed the reply proof gate. Script/demo prep (**15:00**), recording (**15:30**), and submission (**16:30**) were planned, not confirmed.
- **15:07 and 15:10:** One test email went to each of two internal inboxes.
- **After 15:11:** With the proof gate missed and no real reply yet, a script posted a labeled synthetic fallback in Slack.
- **16:04:41:** A real internal reply proved the full path: Smartlead → Worker → Slack, with an unsent reply draft and a Supabase reply row.
- **Separate P2 run log:** A partial load recorded 20 accounts across search firms and benefits brokers, plus 38 draft messages. VC messages were loaded, but no VC accounts were. At another checkpoint, TLS certificate verification blocked the loader.
