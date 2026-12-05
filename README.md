# Out of Office Ignite

**How we'd find a pre-PMF company's market: researched, segmented, built and proven end to end in 27 hours at Ignite S2.**

**3rd place at Ignite S2, out of 75 teams.**

![License: MIT](https://img.shields.io/badge/license-MIT-110d13) ![Claude Code skills](https://img.shields.io/badge/Claude_Code-skills-d97757) [![Ignite S2: 3rd of 75](https://img.shields.io/badge/Ignite_S2-3rd_of_75-d8243f)](https://cymate.io/ignite)

[Ignite](https://cymate.io/ignite) is Cymate's annual GTM hackathon: 75 teams, one company each, 27 hours from kickoff to deadline to research it, build its go-to-market and demo the outreach. We got Loopster.

Loopster was five weeks old with six named customers.  
Nobody knew its market yet, not even Loopster.  
One campaign is a guess. So we built the system that finds it.  
Any pre-PMF company can run the same test.

We worked it like our own company. About 15 of the 27 hours went to the market, the rivals and the judgement calls. The build got 4.5.

**18 market guesses · 32 pockets tested · 3 segments built · 22 buyers found for one portfolio company · 1 real reply, end to end · 0 emails to prospects**

![A reply in Slack with a drafted answer that hands over the list](docs/img/slack-reply.png)
*A test email went out, the reply came back, and it landed in Slack with a drafted answer that hands over the list. Email blurred. Nothing was sent to a prospect.*

## The system

![The system: research, pick, list, copy, send, reply, store, read](docs/img/system.png)

A human approves every spend and every send. The proof tests the wiring, not demand: signal monitoring, social listening and the warm follow-up loop are architecture, not delivered features.

<details>
<summary>Text version of the diagram</summary>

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

</details>

## What it found on Loopster

![18 market guesses, 32 pockets tested, 3 built](docs/img/funnel.png)

18 market guesses went through the same test: do 2+ dated reasons stack, does a rival already say it, can we count them for free, can we name 10 real ones. Inside them we tested 32 narrower pockets ([full index](research/loopster/pocket/handover-index.md)).

| Segment | What was built |
| --- | --- |
| **Hands-on GTM VC funds** (lead) | In Loopster: US venture funds from the SEC's list, each checked for fit with a one-line reason and scored. Primary picked, its two people found with work emails. Its portfolio company 1mind: 22 target accounts, 22 buyers, 17 with a work email, 1 with a possible warm path to the fund. Delivered as a read-only Loopster share link. Copy: 3 angles, same funds, same list. |
| **Search firms × executives leaving public companies** (SEC 8-K) | 10 firms, 8 showing a public-company placement at source; the two people per firm; one angle of copy. Loaded in Supabase; work emails not looked up yet. |
| **Independent benefits brokers** (Form 5500) | 10 brokers re-checked in the federal file, a website for all 10, both people for 7; one angle of copy. Loaded in Supabase; work emails not looked up yet. |

Every built segment has a rival saying something close. We didn't find anyone handing a fund a ready list for one portfolio company: that's the wedge.

Read the [thesis](research/loopster/thesis.md), the [VC campaign plan](research/loopster/vc-funds/PLAN.md) and the [copy](research/loopster/vc-funds/copy.md).

## The lead magnet: a list, not a meeting

Hands-on GTM funds build target-account lists for their portfolio companies by hand, and 66% of platform teams are three people or fewer (Platform Shift, 2024). So the offer is the work itself: a target-account list for one of the fund's portfolio companies, with a contact and a work email for each account and every warm path to the fund marked. The founder gets the list; the fund makes the intros. One fund opens many founders.

**We built one for real, in Loopster.** US venture funds from the SEC's list → a fit check with a one-line reason → a score → Primary picked, its two people found with work emails → its portfolio company 1mind: 22 target accounts, 22 buyers, 17 work emails, 1 possible warm path. It's delivered as a read-only Loopster share link. That's what the drafted reply in Slack hands over.

## Three angles, one list

One angle is a guess too. Every angle goes to the same funds with the same list, so a reply tells you which *reason* worked, not which list was better.

| Angle | The reason to reply | A reply that confirms it |
|---|---|---|
| **Customers for your founders** | We built a buyer list for your portfolio company; we can do it for every company, every month | "send it over" |
| **Four or forty?** | Founders want customer intros most; your network reaches a few names on each list | "most of the list is cold for us" |
| **Platform did that** | At budget time, partners ask what the platform team delivered | "we track intros, not revenue" |

A fourth angle, *Six companies, one team* (the team's weeks), stays as a spare.

**How we read it.** An angle is dropped only when replies argue with the angle itself. An objection to the offer ("we use Clay", cost, data) is logged, not a kill. About 20 funds means about 7 per angle, and calling a winner on reply rate takes 100+ sends per angle. So this run reads the words that come back, not the rates. Small samples are signals, not truth.

Full sequences, the evidence behind each angle and the blind buyer reads: [copy.md](research/loopster/vc-funds/copy.md).

## Built in 27 hours at Ignite S2

Times are Brazil time, taken from the session logs. 16 Claude Code sessions, up to 5 at once. About 21 of the 27 hours at the keyboard: roughly 15 on research and judgement, 4.5 on the build. No email went to a prospect.

| When | What happened |
|---|---|
| **Wed 2 Dec, 14:00** | Kickoff. One company per team: we got Loopster |
| 15:13 – 22:30 | Company research in four waves: Loopster's claims, rivals, buyer language, why now, free ways to count accounts. Load-bearing claims re-checked at the source. The method changed mid-run when the evidence said so (the buyer's own triggers, renewal windows) |
| 15:20 – 18:14 | In parallel: hands-on in Loopster's product, learning what it can and can't do |
| **Thu 3 Dec, 05:00** | Back on. Open flags checked, the pocket test set up |
| 08:24 – 14:24 | The pocket test: 18 market guesses → 32 pockets → 3 picked, each with a hand-over |
| 10:23 – 13:17 | The loopster-build skill gets built |
| 10:42 – 11:12 | Speed-run research on VC funds; they become the lead segment |
| 12:31 – 16:51 | The VC build in Loopster, 3 sessions in parallel: funds, fit, score, people, then 1mind's buyers |
| 13:00 – 17:00 | Copy, Slack, Supabase, the reply Worker |
| **16:04** | The first real reply through the full path |
| **17:00** | Deadline |

**Supabase** holds 45 accounts and 64 people across the 3 segments, the copy, and every reply.

### Who did what

| | Role | |
|---|---|---|
| **Mika Pozo** | The system: research, the pocket test, the Loopster build, the reply loop, this repo | [LinkedIn](https://www.linkedin.com/in/mika-pozo-a0771b377/) |
| **Thais Loureiro** | The VC funds thesis and scoring, the demo | [LinkedIn](https://www.linkedin.com/in/thaisloureirofund/) |
| **Sijhah Sadique** | The Loopster workspace, Smartlead, outreach copy | [LinkedIn](https://www.linkedin.com/in/sijhah-sadique/) |

## Everything runs from the repo

The repo is the context. An agent opened here has everything it needs, and nothing lives only in someone's head.

| Folder | What it holds |
|---|---|
| [AGENTS.md](AGENTS.md) | The rules: approvals, spend gates, data handling |
| [skills/](skills/) | The method: company-intel, pocket, loopster-build |
| [research/loopster/](research/loopster/) | The evidence: every number on this page links back here |
| [db/](db/migrations/), [scripts/](scripts/), [worker/](worker/) | The plumbing: the store, the loaders, the reply Worker |
| [docs/](docs/) | API references and the dated build log |

## What it looks like to run (abridged)

```text
you    › Follow skills/company-intel for Loopster, loopster.ai
claude › 38 files: claims, rivals, why now, free ways to find accounts
you    › Follow skills/pocket on those segments
claude › 18 guesses → 32 pockets tested → 3 built, 21 ready, 2 ruled out
you    › Follow skills/loopster-build for "hands-on GTM VC funds"
claude › dry run: 0 records, $0.12 · waiting for your go
```

## Skills

| Skill | What it does | In | Out |
|---|---|---|---|
| [company-intel](skills/company-intel/SKILL.md) | Builds a public-source evidence pack | A company name and website | Claim ledger, rivals, buyer language, dated reasons to act, free ways to find accounts |
| [pocket](skills/pocket/SKILL.md) | Narrows segments into testable pockets and tries to rule each out | The evidence pack, candidate segments | Pocket cards, your shortlist, a hand-over for each pick |
| [loopster-build](skills/loopster-build/SKILL.md) | Turns a picked pocket into a guarded Loopster build | The pocket, approved sources, wallet and record limits | Table and scoring spec, a dry run, a read-back against the plan |

The skills are the public method (SKILL.md); the sub-skills they call are third-party or bring-your-own.

## Run it on your company

Eight steps, one prompt each. Research and Pick come first; List and Copy can run in parallel once a pocket is picked. Nothing in this recipe sends to prospects.

1. **Research**: build the evidence pack ([company-intel](skills/company-intel/SKILL.md))
2. **Pick**: test the pockets, pick one ([pocket](skills/pocket/SKILL.md))
3. **Setup**: a test sequencer, Slack, an isolated Supabase, an inbox allowlist
4. **List**: build it with a dry run first ([loopster-build](skills/loopster-build/SKILL.md))
5. **Copy**: three angles, each with what would disprove it
6. **Reply test**: one real reply through Worker → Slack → Supabase
7. **Store**: load accounts, people, lists and messages, tagged by segment
8. **Read**: which segment × angle gets replies, with denominators

<details>
<summary>The 8 prompts, ready to paste</summary>

Copy each prompt into your agent, replacing the bracketed inputs. Reply test and Store both need Setup, but Store does not depend on the reply test or its reply table.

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

</details>

<details>
<summary>Load the store</summary>

All SQL lives in [db/migrations/](db/migrations/), numbered and append-only: [001_replies.sql](db/migrations/001_replies.sql) (the reply test's replies table), [002_segment_store.sql](db/migrations/002_segment_store.sql) (the segment store, independent of the replies table) and [003_audit_timestamps.sql](db/migrations/003_audit_timestamps.sql) (`raw_json`, `loaded_at`, `updated_at` on every table) and [004_replies_natural_key.sql](db/migrations/004_replies_natural_key.sql) (`replies.source_message_id` + unique index, so the Worker upserts instead of duplicating). Apply them in order; never edit an applied one, append `005_…` instead. The store loaders are public and config-driven; their inputs (CSV rows, copy drafts) stay local and gitignored.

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

</details>

<details>
<summary>Repo layout and API references</summary>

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

</details>

## License

MIT. Not affiliated with Loopster.
