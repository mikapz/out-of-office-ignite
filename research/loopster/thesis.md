# Loopster: the thesis (Ignite Season 2)

*3 Dec 2026. Research snapshot. The evidence set covered 38 research files. See the [research synthesis](intel/full-read-2026-12-03.md) and [segment stacking table](intel/stacking-table.md).*

## In one line

**Loopster is five weeks old with six named customers. Nobody knows its market yet, not even Loopster. One campaign is a guess. So we built the system that finds it, and made it open source so any pre-PMF company can run the same thing.**

## The shift

The category is repricing, in public, inside one month:

- **11 Mar 2026:** Clay splits pricing into Data Credits + Actions. Clay says 85% of customers got a price cut; the pain lands on ~10%: agencies and bring-your-own-key power users.
- **2 Dec 2026:** Explorium shuts down AgentSource and Vibe Prospecting (350K+ registered users; data deleted by 31 Dec). The same day, ZoomInfo launches GTM One at $3K a year.
- **31 Dec 2026:** Clay's legacy plans step down (features go to their free versions, Workflows capped at 100 runs; API, CLI and MCP keep working).

Buyers are splitting across four kinds of tool: tables (Clay), flat-rate data APIs, Claude Code plus a few APIs, and n8n. Which one fits depends on the pricing model they're leaving and on volume (operators name a ~5,000-row line), not on job title.

## What was true about Loopster on 3 Dec 2026

- Launched 28 Oct 2026. Six named customers, 5 G2 reviews, all from the first five weeks.
- No organic Loopster thread on Reddit, HN or Indie Hackers; no independent buyer review.
- Early growth came through the HeyReach network and a 50%-off-for-6-months offer. Retention isn't observable yet.
- 9 of 13 rivals say "no action credits"; all 13 have MCP. The obvious pitch is everyone's pitch.
- Loopster has no public skill or template repo, isn't in the official MCP Registry, and its /clay-alternative page is a 404.

Small samples (the six buyers) are signals, not truth.

## If nothing changes

Loopster sells to Clay-pained agencies with the same message as most of its rivals, learns from one segment at a time, and finds its market late, after the 31 Dec window has passed.

## The system

```text
 RESEARCH → SEGMENTS: every segment the research found
                                     │
   ┌──────────────────┬──────────────┼──────────────────┬──────────────────┐
 LANE 1 OUTBOUND    LANE 2 LINKEDIN   LANE 3 SOCIAL      LANE 4 WARM LOOP
 every segment:     listening:        listening: Reddit, people already
 list → enrich →    posts in the      X, HN, forums,     engaging (post
 plays + campaigns  segments → Slack  GitHub → Slack      engagers, site
 (email + LinkedIn) ping + draft      ping + draft        visitors)
   └──────────────────┴──────────────┼──────────────────┴──────────────────┘
                                     ▼
 SUPABASE  accounts · people · signals · lists · messages · replies, tagged by segment and lane
                                     ▼
 REPLIES   Cloudflare Worker → Slack + drafted answer (email and LinkedIn)
                                     ▼
 THE READ  which segment × message bites → next cycle's bet
                                     ▼
 THE REPO  a public GitHub repo with one folder per segment and setup steps
```

No prospect messages are sent: campaigns are loaded, not started. A human reviews every drafted message. The [VC campaign plan](vc-funds/PLAN.md) records the internal test sends separately.

## Segments (lane 1 covers all of them)

- Outbound / lead-gen agencies, Clay partners and outside Clay's directory (crowded: needs an untaken angle)
- HeyReach partner agencies
- Recruiting and executive search, client BD only
- Independent benefits brokers (Form 5500 renewal dates)
- Explorium / Vibe Prospecting orphans (28 days left)
- Search funds and small PE (an LOI in the first 6 months → 74% close vs 48% overall)
- Solo and fractional GTM engineers at $1-10M ARR ("a second person needs to run enrichment without touching Claude Code")
- B2B events and sponsorship teams
- Project-based RevOps (one-off jobs)
- Calling teams (Apollo charges 8 credits per mobile)
- ZoomInfo's downmarket customers
- Trucking-insurance brokers (daily FMCSA feed)
- Partial fit, run as tests: GovCon SMB subcontractors, SBIR/STTR awardees, RIAs, CRE brokers, local-SMB suppliers
- Blocked, kept as "no" rows: enterprise RevOps, SaaS embedders, paid-media ad sync

## Listening

Listen for pain about the incumbents (Clay, ZoomInfo, Apollo, Explorium), not for "Loopster". Sources across every segment: subreddits, HN, podcasts, newsletters, named voices, and GitHub (company and signal only; GitHub's terms bar using it for unsolicited email). Communities punish promo, so the listener drafts a message for a human and never posts in threads. LinkedIn: public posts only, no scraping.

## The read

- **Proposed:** a per-segment hit-rate benchmark. ~50 real companies per segment through Loopster's free lookup: email found, phone found, freshness, cost per verified record. Real numbers without sending anything, and a number Loopster hasn't published.
- **Rules:** 5 independent data points per segment before calling anything ("not enough data yet" is an answer) · ignore triggers that fire on everyone (hiring bursts, funding) · count "blocked by the product" separately from "not interested" · split by segment and channel before totals · count only qualified positive replies.

## Never say

"Nothing you look up is shared" · "unlimited" · "real money" · "cheapest" · "MCP-first" as unique · "only Loopster pools data" · "Clay's Dec 31 change breaks agencies" · numbers from draft emails · anything leaning on California data-broker rules · no enterprise pitch · recruiting = client BD only. Supabase holds research data, never "shared contacts".

## Open as of 3 Dec

- The read on demo day (the hit-rate benchmark is proposed, not locked).
- The repo's build plan: components, order and responsibilities.
- The repo's name.
