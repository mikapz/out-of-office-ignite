# VC funds: the hero campaign (plan)
*3 Dec 2026. Hub for every session working on the hero and the two other built segments. Read this first. Research: [../intel/vc-funds/stacking-vc.md](../intel/vc-funds/stacking-vc.md).*

## In one line
Funds that already do hands-on GTM for their portfolio get a target-account list for one of their portfolio companies, matched to the fund's network for intros. Built in Loopster. One fund opens many founders.

## Names (use these, not letters)
| Name | Research row | Role |
|---|---|---|
| **Hands-on GTM funds** | A | THE POCKET. Funds with a platform/GTM lead or a GTM engineer who run pipeline for portfolio companies (Primary, Innovius, Team8, Unusual, Rule 1; forward test: Costanoa, Fika, Wing) |
| **Fresh fund** | B | TIMING HOOK inside the pocket: a Form D / new vintage in the last 6-18 months. A line in the copy, never a filter |
| Small funds | C | Not built. 2,011 funds, can't pay, taken by free-credit programs |
| Studios and holdcos | D | Not built. Taken by Bytemine; many are PE or agency-backed |

## What the research says that the next steps need
- **Segment taken, offer untaken.** Bytemine (one plan for portfolio companies, Rule 1 VC case), The GTM Studio, FullEnrich and Pipecorn (free credits). Nobody found offering a ready list for one portfolio company (one search: say "we didn't find", never "nobody does").
- **Warm intros, not cold email.** Platform teams match portfolio companies to the fund's network. Cold email from a fund's domain risks its reputation, and the fund doesn't own the portfolio company's sending. So: the founder gets the list; the fund makes intros.
- **Triggers (backtest, 6 funds that built portfolio GTM vs 8 lookalikes):** (1) a new platform/GTM/AI leader, 4/6 vs 1/8 · (2) the fund names its outbound tools (Clay, Apollo, HeyReach, Claude Code...), 6/6 vs 3/8 · (3) a GTM engineer post at the fund itself, 3/6 vs 0/8. Stack rule: 2+ in 15 months. A fund close alone fired at 6/8 lookalikes: hook only.
- **Filters (senior review):** B2B portfolio + pre-seed to Series A. Hiring signals rank, never filter.
- **Exclusions:** PE/buyout, growth-only, advisory, funds of funds, Clay's investors (+ Abstract, Charge, S12F; 6 more to verify), flag >$10B.
- **Counts:** 1,525 SEC venture filers with domains (free) · 490 US early-stage funds with 11-200 staff (Loopster; not 805) · 1,530 Form D in 12 months.
- **Two people per fund:** person 1 = Head / VP of Platform (signer) · person 2 = the fund's GTM engineer or GTM operating partner (champion).
- **Loopster can't list a fund's portfolio:** read the fund's /portfolio page with an AI column.
- **Risks to keep out of copy:** compliance (no SOC 2, data pooling in Loopster's terms) blocks mega-funds; no Loopster VC customer yet.

## The build
```text
 LIST (the list build, Loopster, the Loopster workspace)
   SEC venture filers (free) → exclusions → AI: B2B? pre-seed to A? → trigger score (stack rule)
   + Fresh fund flag → top ~20 → person 1 + person 2, work email → 1-2 funds
   → their portfolio companies → one target-account list per company = the lead magnet
 COPY (the copy): step 4, 3 angles → step 8, 3 emails each (≤75 words, grade-six plain, one angle per sequence)
 PROOF (the reply test): test send to our inboxes → reply → Worker → Slack + drafted answer
 STORE (the store): Supabase, every list + signal + message, tagged by segment
```
Budget: the Loopster workspace, 805 records + $7.15 for the whole day. Dry run + Mika's go on every spend. No Loopster count queries (they cost records). Web search: both Exa keys are out of credit; use Keenable.

### Filled fields (the list build, 3 Dec, session 3)
**Example 1 · the 1mind list (the demo email)**
| Field | Value | Source |
|---|---|---|
| `company_name` (fund) | Primary | primary.vc/portfolio/specialization, card "1mind": Series A, invested 2024, investor [Primary partner] |
| `first_name` (person 1) | [Operating Partner, GTM] | Loopster people table, work email found by Loopster at primary.vc |
| `p1_first_name` / person 2 | [Director, GTM Engineering] | Loopster people table, current role on primary.vc/people; work email found by Loopster at primary.vc |
| `portco_name` | 1mind | 1mind.com: AI "Superhumans" for revenue teams |
| persona | sales and marketing leaders (CRO, CMO, VP or Head of Sales, Marketing, Growth) at funded US B2B software companies, 200 to 5,000 staff | 1mind's case studies quote CMOs, CROs and a COO; search: software/SaaS, US, $30M+ raised, founded 2010+ |
| signal checked | none of the 22 accounts is on 1mind's public customer page (case studies + logo wall, ~25 names) | 1mind.com/case-studies, /customer-superhumans |
| list size | 22 buyers at 22 accounts; 17 with a work email found by Loopster (not verified) | the Loopster targets table (25 rows, 22 ICP) + the buyers table (22 rows) |
| N | 1 of 22: 6sense, where [1mind's founder] came from (rule: a portfolio founder worked there) | Loopster people search, 44 searches (staff + founders per account); no portfolio, partner-employer or board match |
| `portco_count` | 83 on Primary's portfolio list (73 not exited or IPO'd) | primary.vc/portfolio/specialization, 4 pages |

**Example 2 · Primary, the fund itself (first pass)**
| Field | Value | Source |
|---|---|---|
| trigger (dated) | GTM Associate job, 2026-11-17, naming Claude Code, Codex, HeyReach, Lemlist and n8n for portfolio GTM work | V5, checked 3 Dec ([Ashby posting](https://jobs.ashbyhq.com/primary/93a189ad-87b5-4f5a-aae3-0bc5acbf4f45)) |
| person 1 / person 2 | [Operating Partner, GTM] / [Director, GTM Engineering] | as above |
| `new_fund_name` | Fund V, $625M | primary.vc/approach ("Current Fund $625M"); Form D 2026-02-10 per the list-build plan, section 5 |

## The two other built segments (after the hero; one angle × 3 emails each)
| Segment | What step 3 found | Who we email | Taken? | The 10 |
|---|---|---|---|---|
| **Search firms × executives leaving public companies** (retained exec search; client BD only). Trigger: a US public company must file a public SEC form (8-K) within 4 business days when a top executive leaves | 248 firms counted; re-picked 10: 8 show a placement at a named public company (6 on their own site) | owner / managing partner (8 of 10 named) + a backup (partner, head of research; only Major has a sales lead) | taken: MergeSearch sells the trigger from $49 a month | ../pocket/c/P03a-ten-v2.csv (first pick kept: P03a-ten.csv) |
| **Independent benefits brokers × the federal plan file (Form 5500)**. The file shows which employer plans each broker holds and when each plan year ends: mostly 31 Dec, not 1 July | 418 brokers; 10 of 10 re-checked in the file, 7 of 10 with both people named, 10 of 10 websites found | owner / principal + head of the benefits team (salespeople aren't on public pages) | taken: Zywave, Judy Diamond, BenefitFlow and Medistill sell this data; Henderson Brothers uses Zywave; Savoy is not independent (tagged) | ../pocket/c/P04-ten.csv |

Decided (Mika, 3 Dec ~13:10): the second email in these two segments goes to the backup role (partner, head of research, head of benefits); the copy is written for that person.
Objections for the angles: search firms, "our clients come through relationships" (inferred, not said first-hand); brokers, "we already buy this data". Detail: ../pocket/c/owner-of-the-problem-pick2.md, ten-companies-pick2.md, ten-companies-recruiting-v2.md.

Every other segment is a card, "ready to test, copy only": ../pocket/b/cards.md. Explorium orphans is a "no" row (3/10 real, taken).

## Angle seeds (step 4 decides, these are not picks)
- Intros at scale: your network × a target list per portfolio company.
- One team, many pipelines (Rule 1: "the same small team is responsible for pipeline generation inside six different companies").
- Fresh fund: you just closed; LPs want value-add they can see.

## Demo beats
Outcome in 30 s (a fund gets the list for its portfolio company) → Loopster tables → the method (the pocket method on a pre-PMF company: 18 guesses, one survived as the hero, honest about Bytemine) → the 2 other built segments → the rest ready to test (name the top 3 from ../pocket/handover-index.md: fractional GTM engineers, HeyReach partners, searchers in their first six months) → Slack proof → the repo.

## Status
| Session | Does | State |
|---|---|---|
| Research VC | ../intel/vc-funds/ | done 11:12 |
| Step 3 | 17 segments + VC card | stopped ~12:00 at the usage limit; VC card + kill test done (../pocket/b/kill-test-vc.md) |
| Hand-overs | search firms + brokers: the 10 + people | done 12:45 (../pocket/c/) |
| Skill build | loopster-build skill | done 10:38 |
| Setup | Slack + Supabase + keys, with Mika | done ~14:00 (Slack #loopster-signals, Supabase US West, allow list set) |
| List build | the lists (hero, then the two others) |  Primary done 3 Dec (session 3): C 2 people with work emails · portco 1mind picked from Primary's 83-company list · E 25 targets (22 ICP) · G 22 buyers, 17 work emails found · N = 1 of 22 possible warm path · fields above under "The build". 161 records left, $5.141657 wallet, $0 spent from it. Fika and Triggers v3 not run. Log: [the list-build plan](b-vc-plan.md) Part C |
| Copy | angles + copy (hero, then the two others) | done 14:15, round 2 14:25, round 3 14:40 (final, no further blind read): 3 angles (A = network can't reach, hero; B = six companies one team; C = "platform did that"), 18 emails, person 2 starts 2 days later, a reply from either stops both, LinkedIn note + message per angle (hero only) → copy.md · the two others, one angle × 3 emails + a person 2 referral note (draft) each → ../pocket/c/copy-pick2.md · email 2 says "built in Loopster, the tool I work on; this one's free", a contact and work email per account, never "checked" · "a possible warm path" in every email and LinkedIn touch · blind read 2 (angle A): 5 fixes, all applied (A person 2 rewritten around what the stack misses, names person 1) · fields are placeholders until the list build (new: p1_first_name) |
| Reply test | proof chain | built 3 Dec: Worker live (a Cloudflare Worker, clean copy for the public repo in `out-of-office/worker/`) · Smartlead webhook on the test campaign (`association_type: 3`; the `campaign` string and `CAMPAIGN` are refused, and a user-level webhook on the same event wins) · the test campaign ACTIVE: 1 email, mailbox a test inbox, schedule all days 00:00-23:59, min gap 3 (4 is refused below 3) · 2 rows pushed from the Loopster test-sends table (the Loopster workspace, guard passed with `--send --rows --go`, allow list = our 2 inboxes) → leads landed with first name + company → **2 emails sent, one per inbox, 15:07 and 15:10** · synthetic payload through `/hook` → Slack + a `replies` row, quote stripped, intent "interested", draft filled · **gate 14:45 was already past at the start of the session**: no real reply had arrived by 15:11, so a labelled fallback ping went out from `scripts/fallback-ping.mjs`; the real path stays armed and the reply posts on its own · 16:05 check: Smartlead has **0 replies** on the test campaign (both leads `COMPLETED`, no reply_time; master inbox untracked has only DMARC noise), so nothing was swallowed — the reply has not been sent yet. Hardened instead of guessing: a reply with no `campaign_id` is attributed to the single configured campaign instead of dropped, and an unlisted campaign is now counted in `/health` (`dropped_seen`, `last_dropped`) instead of answering a silent 204 · **PROVEN 16:04:41**: Mika replied from a test inbox ("Yes please") to the email the sequencer sent at 15:10 → Smartlead `EMAIL_REPLY` → Worker → Slack message (reply + drafted call ask + intent "interested") + `replies` row (`segment vc-funds`, campaign resolved by name, quoted thread absent, `replies_seen` 1→2, no failure). Chain closed end to end, no hand-made payload |
| Store | Supabase + loader | 3 Dec checkpoint: Mika later overrode the 15:15 BRT stop. Read-only Loopster API confirmed saved VC list (91 rows; 2 contacts selected); wallet/record/API counters unchanged before/after ($5.141657; 307 trial records left; 1,000 API records today), so zero Loopster records spent. Inputs: CSV profile 20 accounts/40 candidate rows, 33 named people, no email values; VC profile 91 accounts/2 named people, no work emails; 38 parsed drafts (24 email, 12 LinkedIn, 2 referral notes). One aggregate `segment_read` planned. Created migration `out-of-office-ignite/supabase/migrations/0002_p2_segment_store.sql` plus loader files/tests in public project candidate; all tests passed. Signals intentionally omitted. **Actual migration/load NOT applied or completed:** strict Supavisor TLS failed with `SELF_SIGNED_CERT_IN_CHAIN`; no verified project CA certificate was available, and no SSL verification bypass was used. P1 table/file remained untouched. An initial preflight with generic Loopster-key precedence exposed wallet/workbook metadata for a different workspace; it was detected before fetching table rows or any writes, then the loader was corrected to prioritize the explicitly scoped workspace key. |
