# Loopster build: what we were making and why

*3 Dec 2026. See the [campaign plan and build status](PLAN.md), the [Loopster thesis](../thesis.md), the [VC segment research](../intel/vc-funds/stacking-vc.md) and the [segment handover index](../pocket/handover-index.md).*

## In one line

The hands-on VC segment is the lead campaign. The build began in Loopster: give a fund that already does hands-on portfolio GTM a list of accounts that fit one portfolio company's buyers. Matching those accounts to the fund's network for warm intros is the next layer, not part of this build.

## Why a system, not one campaign

Loopster is five weeks old with six named customers. Nobody knows its market yet, so one campaign is a guess. The same four questions were applied to 18 market guesses:

- Do 2+ dated reasons stack up for this buyer?
- Does a rival already say our reason to them?
- Can we count them for free?
- Can we name 10 real ones with something true and dated about each?

Three made the build list. The lead campaign was underway; the other two had research ready. The rest had copy ready for testing.

## How the VC proposal changed

| Original proposal | What the research found |
|---|---|
| 805 early-stage funds | 490; the original count didn't reproduce. |
| Strong fit: pre-seed to Series A, B2B, someone at the fund doing GTM work | Hands-on GTM funds are the first target, with 3 tested triggers to rank them. |
| Two other fit tiers | Not part of the first build. |
| Signals: fund close, GTM job, intro program, data stack | A GTM job, a new platform leader, and naming its tools were kept. A fund close is a copy hook and a momentum point in the alternative score, never a filter or part of the tested score (6 of 8 lookalikes fired). |
| Lead list for portfolio companies | ICP-fit target accounts for one portfolio company. Warm-intro matching is not built. |

- The starting point is funds already doing hands-on GTM. The under-$150M cut was for budget, not fit.
- Triggers tested against lookalike funds that didn't build portfolio GTM: a new platform/GTM/AI leader (4 of 6 vs 1 of 8) · the fund names its outbound tools (6 of 6 vs 3 of 8) · a GTM engineer job post at the fund (3 of 6 vs 0 of 8).
- The tested score needs two dated signals for the stack bonus, with at least one of the three above. The alternative score has seven provisional sections (/14); the jobs section needs fund LinkedIn company pages. All eight scoring weights remain unresolved, including how much extra weight to give the share of B2B companies in a fund's portfolio.
- Recur, Merit and Basis Vectors aren't early-stage VCs. Add Clay investors Abstract, Charge, S12F to the exclusions; flag funds over $10B.
- The segment is contested (Bytemine, The GTM Studio, FullEnrich, Pipecorn). The research didn't find anyone offering a ready list for one portfolio company. That's the distinction.

## The three selected segments

| Segment | The trigger | Target roles |
|---|---|---|
| **Hands-on GTM funds** (lead campaign) | The fund hired a platform/GTM lead, names its tools, or posts a GTM engineer job. "Just closed a fund" is an opening line when verified. | Head / VP of Platform + the fund's GTM engineer or GTM operating partner; flag missing slots. |
| **Search firms × executives leaving public companies** | A US public company must publicly file within 4 business days when a top executive leaves: the company needs a search firm now. | Owner / managing partner + a partner or head of research. |
| **Independent benefits brokers** | A free federal file shows which employer plans each broker holds and when each plan year ends (mostly 31 Dec). | Owner / principal + head of the benefits team. |

Each one is taken by someone (MergeSearch sells the search-firm trigger; Zywave and others sell the broker file). The angle in the copy carries what's new.

## The system

```text
 LIST (Loopster) → COPY (3 angles × 3 short emails for the lead campaign; 1 angle for the other two)
 → REPLY → Slack alert with a drafted answer
 → store results in Supabase, tagged by segment → a reusable public runbook
```

Nothing goes to a prospect. Any prospect campaign stays paused.

Lead campaign status: 100 funds were loaded from the SEC shortlist and named proof cases; 91 passed the fit check. The campaign build used 100 trial records. Trigger search failed, so the ranking and top 20 were not completed. The later storage checkpoint found two selected VC contacts, but the contact list and portfolio-company target lists were not completed.

Next priorities: validate trigger search on one fund, then finish the ranking, contact selection, and target-account lists, in that order.
