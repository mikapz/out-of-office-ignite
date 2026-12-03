# Out of Office Ignite

Loopster was five weeks old with six named customers.  
Nobody knew its market yet, not even Loopster.  
One campaign is a guess.  
So we built the system that finds it.  
Any pre-PMF company can run the same test.

Not affiliated with Loopster.

## What it found on Loopster

18 market guesses went through the same test: do 2+ dated reasons stack, does a rival already say it, can we count them for free, can we name 10 real ones. Inside them we tested 32 narrower pockets: **3 built, 21 ready to test, 2 ruled out, 6 not tested** ([full index](research/loopster/pocket/handover-index.md)).

| Segment | What was built |
| --- | --- |
| **Hands-on GTM VC funds** (lead) | In Loopster: US venture funds from the SEC's list, each checked for fit with a one-line reason and scored. Primary picked, its two people found with work emails. Its portfolio company 1mind: 22 target accounts, 22 buyers, 17 with a work email, 1 with a possible warm path to the fund. Delivered as a read-only Loopster share link. Copy: 3 angles, same funds, same list. |
| **Search firms × executives leaving public companies** (SEC 8-K) | 10 firms, 8 showing a public-company placement at source; the two people per firm; one angle of copy. Loaded in Supabase; work emails not looked up yet. |
| **Independent benefits brokers** (Form 5500) | 10 brokers re-checked in the federal file, a website for all 10, both people for 7; one angle of copy. Loaded in Supabase; work emails not looked up yet. |

What didn't work, said plainly: the trigger score (a new platform leader, the fund naming its outbound tools, a GTM engineer post at the fund) did not run in Loopster, so funds are ranked by an 8-section fit score instead. Every built segment has a rival saying something close. We didn't find anyone handing a fund a ready list for one portfolio company: that's the wedge.

Read the [thesis](research/loopster/thesis.md), the [VC campaign plan](research/loopster/vc-funds/PLAN.md) and the [copy](research/loopster/vc-funds/copy.md).

### How we ran it

One day, 3 Dec 2026 (Brazil time): a three-person team, one person orchestrating parallel Claude sessions. No email went to a prospect.

- **08:00-11:30** research: company intel (38 files), then a speed run on VC funds.
- **10:00-13:00** the pocket test on all 18 segments, and hand-overs for the 3 built.
- **13:00-17:00** the build: Loopster tables, copy, Slack and Supabase, the reply Worker.
- **16:04** the first real reply through the full path, on test copy. **17:16** again with the real 1mind email; the drafted answer hands over the list.
- **Supabase** holds 45 accounts and 64 people across the 3 segments, the copy, and every reply.

## The system

```text
OUT OF OFFICE IGNITE · how the system runs
 ┌────────────────────────────────────────────────────────────────────────────┐
 │ 1 RESEARCH   Loopster + its market, public sources only (38 files)         │
 │ 2 PICK       18 market guesses → one test → VC funds (hero) + 2 more built │
 │              · 21 queued for Loopster to test next                         │
 └──────────────────────────────────────┬─────────────────────────────────────┘
                                        ▼
 ┌─ 3 LIST · inside LOOPSTER ─────────────────────────────────────────────────┐
 │ funds (SEC list) → fit check + why it fits → score → fund + 2 people       │
 │   → its portfolio company (e.g. 1mind) → buyers + work emails              │
 │   → each account marked: possible warm path to the fund (yes / no + why)   │
 └──────────────────────────────────────┬─────────────────────────────────────┘
                                        ▼
 ┌─ 4 COPY ───────────────────────────────────────────────────────────────────┐
 │ 3 angles, same funds, same list: customers for your founders ·             │
 │ four or forty? · platform did that                                         │
 └──────────────────────────────────────┬─────────────────────────────────────┘
                                        ▼
 5 SEND     Loopster ──push──► SMARTLEAD ──► our own test inboxes only
                                                   │ someone replies
 6 REPLY    CLOUDFLARE WORKER ◄──webhook───────────┘
               ├──► SLACK #loopster-signals: the reply + a drafted answer
               │      ("here's 1mind's list: 22 buyers, 17 work emails, 1 warm path")
               └──► SUPABASE
 7 STORE    SUPABASE: accounts · people · lists · messages · replies, tagged by segment
            → one view per segment: accounts, people, emails found, score
 8 READ     which segment × angle gets replies → the next bet

 A human approves every spend and every send.
```

The proof tests the wiring, not demand. Signal monitoring, social listening, and the warm follow-up loop are architecture, not delivered features. See [AGENTS.md](AGENTS.md) for approvals and data-handling rules.

Skills ship as the public method (SKILL.md); the sub-skills they call are third-party or bring-your-own.

## Proof: a real reply, end to end

A test email went from Smartlead to our own inbox; the reply came back through the Worker and landed in Slack with a drafted answer that hands over the list as a read-only Loopster share link, and was saved in Supabase.

![A reply in Slack with a drafted answer that hands over the list](docs/img/slack-reply.png)

Email address blurred. Nothing was sent to a prospect.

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

### 6. Reply test

> Plan an end-to-end reply check using only [explicitly approved controlled inboxes] in a dedicated test campaign. Have the human confirm the exact allowlist and approve the send before doing anything external. Verify that a reply event reaches the Worker, produces a Slack alert and an unsent reply draft, and creates a row in Supabase. If there is no real reply, use a labeled synthetic fixture locally, or replay it externally only with explicit permission. Report which path actually ran. Never send the draft.

### 7. Store

> Using [approved local artifacts] and [isolated Supabase destination], review the store migration and draft a least-privilege loader plan for accounts, people, lists, and messages, with signals optional. Tag rows by segment and, where applicable, lane and message angle. Include a segment results view, distinguish synthetic from real evidence, and dry-run with fixtures. Ask the human to review and apply any external change. Report store load counts separately from any reply-test evidence.

### 8. Read

> Read [approved evidence] by segment and message angle. Separate qualified positives, objections to the premise, objections to the offer, and product blocks; exclude internal and synthetic replies from market results. Show denominators and evidence gaps, then recommend the next segment x message bet or the cheapest useful check. If the sample is too small, report insufficient evidence; do not declare a winner.

All SQL lives in [db/migrations/](db/migrations/), numbered and append-only: [001_replies.sql](db/migrations/001_replies.sql) (the reply test's replies table), [002_segment_store.sql](db/migrations/002_segment_store.sql) (the segment store, independent of the replies table) and [003_audit_timestamps.sql](db/migrations/003_audit_timestamps.sql) (`raw_json`, `loaded_at`, `updated_at` on every table) and [004_replies_natural_key.sql](db/migrations/004_replies_natural_key.sql) (`replies.source_message_id` + unique index, so the Worker upserts instead of duplicating). Apply them in order; never edit an applied one, append `005_…` instead. The store loaders are public and config-driven; their inputs (CSV rows, copy drafts) stay local and gitignored.

### Load the store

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
worker/            reply-test Worker (see worker/README.md)
  src/config.ts      every tunable default in one place (limits, table name)
  config/            drafts.example.json, intents.example.json (draft copy + intent phrases)
  wrangler.jsonc     vars with the same defaults; KV id, CAMPAIGNS, SENDER_SIGNATURE are placeholders
  .dev.vars.example  every secret/var name, no values
logs/              cursors and per-row error logs (gitignored)
```

API references: [Loopster](docs/loopster-api-reference.md), [Smartlead](docs/smartlead-api-reference.md), [Supabase](docs/supabase-api-reference.md), [Slack webhooks](docs/slack-api-reference.md). Build log: [3 Dec 2026](docs/2026-12-03-ignite-build-log.md).

The Worker code is tracked in this repo; its run-specific values (KV id, campaign ids, signature, draft copy, secrets) are placeholders or example files, and the filled copies (`.dev.vars`, `.env.local`) are gitignored. This handoff is not a deployable demo: configure your own Worker or obtain explicit approval to release the private-derived runtime, and review test-only campaign selection and data retention before deploying.
