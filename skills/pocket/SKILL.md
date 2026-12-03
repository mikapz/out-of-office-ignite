---
name: pocket
description: Narrows user-provided segments or a shortlist from company-intel into testable account conditions. Checks dated buying reasons, rival positioning, public list availability, and account evidence; waits for user picks before deeper work and final handoff.
agent_created: true
---

# Pocket

Define a pocket as a narrow, observable condition that makes this offer relevant to a set of organizations. Express it in one sentence of at most 30 words. Describe what changed or what the organizations face, not a job title or a broad category. Keep the buyer role separate from the condition.

## Set up and present the first decision

1. Read the company-intel context pack and stacking table, or ask for equivalent public evidence: offer, scope, segment hypotheses, rivals, and candidate sources. Ask whether to start from the operator's segment list or from the evidence stack if that is not already clear.
2. Keep each supplied segment and propose a narrower condition inside it if the original is crowded or broad. Otherwise, shortlist two or three candidate conditions from the stack. For each, show the affected buyer role, dated reasons, fit, sources to test, preliminary rival findings, and weakest assumption. Use `not tested` rather than turning a preliminary view into a verdict.
3. Present the cards side by side. Ask the user to pick which conditions advance and in what order. Wait before the deeper verification stage. Keep the unpicked candidates in the index with their evidence and status.
4. Save new work only under the ignored workspace `runs/<slug>/pocket/` once verified ignored; otherwise return it in chat. Treat `research/loopster/` as read-only snapshots, not a destination or proof for a new run.

## Verify the selected conditions

| Check | Evidence required |
|---|---|
| **Dated reasons** | Verify at least two independent, dated reasons affecting the same buyer and condition. Cite the original source and distinguish event date, detection date, and the date the buyer must act, if known. Downgrade claims when the source shows only a weaker fact. |
| **Rival positioning** | Expand beyond the shared company-intel rival list: search the buyer's exact problem and synonyms, direct and adjacent vendors, resellers, specialists, and substitutes. Record the queries, pages or sources opened, dates, coverage gaps, and `says it`, `close`, or `not found` for the lead reason and audience. Distinguish evidence of a current limitation (`can't`) from a verified choice not to sell or say it (`won't`); when neither is supported, leave the reason unknown. Never treat no search result as proof of either. |
| **Free account discovery** | Open the listing and record URL, access, date, coverage/denominator, filters, deduplication, free count and method, and a usable organization-level join key. If no reproducible free count or join is available, say so instead of purchasing data or projecting an unsupported count. |
| **Ten verified accounts** | Start from the qualifying public list and independently verify the condition for ten distinct organizations. Record organization, join key, dated observable fact, public URL, checked date, and what that fact does and does not prove. Record known rival-tool use without discarding the account. If fewer than ten qualify, show the verified total and keep misses or unresolved rows in the check notes. Never substitute plausible names or stale snapshots. |

Signal discovery: bring your own.

Use an operator-supplied research method if available and authorized; otherwise apply the public listing and verification checks above, using public organization records and first-party announcements. Recheck all imported evidence. Do not require a particular tool or install anything to fill an evidence gap.

FRAMEWORK: bring your own.

Use an operator-supplied role method if available; otherwise look for public evidence of which function owns implementation, budget, or procurement. Assign a primary buyer role and backup role, with the supporting source and a confidence note. Capture a sourced objection and likely buying route if known. Use role titles only in public output; omit person names, contact details, and profile URLs. Keep any separately scoped paid enrichment in the user's approved private system, never in the public workspace. Require explicit approval of its purpose, scope, and spend before starting; skip it when approval or a suitable private system is missing.

## Present the second decision and hand off

1. Mark each check `YES`, `NO`, or `NOT TESTED`. Use `NO` for a failed requirement backed by the check and `NOT TESTED` for missing access, skipped work, or insufficient evidence to run the check. Preserve contradictory sources, rival matches, failed rows, and unknowns alongside the verdict. Call an apparently open angle `not found within the searched scope`.
2. Present the evidence and the weakest link for each tested candidate. Ask the user which pockets to hand off and in what order. Wait for that second pick; do not silently discard a failing or unpicked segment or treat selection as a pass.
3. Recheck every load-bearing date and count at source. Deliver a handoff per selected pocket with: condition sentence; dated reasons and detection method; rival findings and search scope; public listing, join key and free count; verified organizations and their evidence; buyer and backup roles; supported offer proof, or `none verified`; known buying route and objection; check labels and caveats. Keep an index of all candidates, including not selected and not tested. Do not write outreach or export contact lists.
