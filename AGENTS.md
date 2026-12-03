# Agent runbook

Follow the stages in order. List and Copy may run in parallel only after the operator picks a pocket. Proof and Store both require Setup but can run independently. Historical material in `research/loopster/` is read-only: it is not a source of live rows, a current claim, or permission to act.

## Stages

1. **Research** — Use [company-intel](skills/company-intel/SKILL.md) for the public evidence pack. Cite dated sources, keep conflicting evidence, and do not pick a segment.
2. **Pick** — Use [pocket](skills/pocket/SKILL.md). Show the cards, wait for a shortlist, try to falsify each, and then wait for the final handoff pick. Keep ruled-out and untested pockets visible.
3. **Setup** — Give the human a checklist to provision a dedicated test sequencer, Slack destination, isolated Supabase store, and exact controlled-inbox allowlist. Use the [.env.template](.env.template) as a list of variable names, not as a credential store. Ask the human to verify ownership, isolation, and permissions; stop if any are missing.
4. **List** — Follow [loopster-build](skills/loopster-build/SKILL.md). Specify gates, dated trigger evidence, score, and table/column dependencies. Without a verified provider and guarded client, return a plan only. Require exact test and scale approvals as specified below.
5. **Copy** — Start after the pocket is picked; use placeholders until List supplies the approved fields. For the lead campaign, present three angles and wait for an angle pick before drafting it in full. Write three emails of at most 75 words each per approved angle and per role used. Get a human review of claims, merge fields, role fit, and offer readiness. Draft only.
6. **Proof (P1)** — Plan and dry-run the isolated own-inbox test, then wait for a human go before any test-only send. Verify the Worker event, Slack alert, unsent reply draft, and Supabase reply row. Report real and synthetic events separately. `db/migrations/001_replies.sql` defines the P1 replies table. The Worker runtime derives from private code, and license permission to release it has not been confirmed. The Worker code is tracked in `worker/`; its run-specific values come from `wrangler.jsonc` vars, `worker/config/*.example.json` and secrets (names in `worker/.dev.vars.example`), never from code.
7. **Store (P2)** — Plan an isolated, least-privilege store and loader for segment-tagged accounts, people, lists, and messages, with message angles where applicable. Keep synthetic fixtures separate from real evidence and verify stored counts. Review `db/migrations/002_segment_store.sql` and `003_audit_timestamps.sql` before applying them, in order; never edit an applied migration, append a new numbered one. The P2 schema does not require P1's replies table; a P1 reply row is not evidence of a completed P2 import. Load with `scripts/p2-load.mjs` / `scripts/p2-loopster.mjs`: dry run first, then `--apply --limit 5`, then `--resume`. Run-specific values go in `config/<stage>.json` (from the `.example`), secrets and endpoints in `.env.local`; source rows stay in the gitignored `inputs/` and `copy/` folders.
8. **Read** — Use qualified evidence, denominators, and objections to propose the next segment x message bet. Separate premise objections, offer objections, and product blocks. Exclude internal and synthetic replies from market results. Say “insufficient evidence” when the sample cannot support a conclusion.

## External actions, spend, and quotas

- Use only a workspace, provider account, or credential the operator controls and has authorized for this run. Do not borrow someone else’s account or keys. Stop on missing provider access, unknown cost or quota, missing guards, or a scope mismatch. Do not substitute another provider without approval.
- Before each paid or quota-consuming step, run a non-consuming dry run and record the provider, workspace, operation, exact rows and columns, expected behavior, maximum dollars, maximum trial or plan records, and the starting and expected remaining wallet and record budgets. If a free dry run or verified pricing is unavailable, stop. Count-only is not presumed free; verify both dollars and records or use a reproducible free public source or `not measured`.
- Ask for operation-specific human approval. No implicit or blanket approvals. Test and scale need separate approvals; changed scopes or caps need a new dry run and approval. Use only guarded, approved operations. After each approved action, read back actual rows and columns, fills, errors, skips, dollar and record use, and remaining budget. If reality differs from the dry run, stop, report the drift, and do not auto-retry.
- Do not deploy, provision, or modify external systems without explicit, action-specific human approval. Configure your own Worker or obtain explicit approval to release the private-derived runtime. Before deployment, have the human review test-only campaign selection, data retention, and data rights. Give the human the deployment, configuration, and migration steps to review and apply. Test against local fixtures by default. Replay a synthetic event over the network only with explicit permission for that replay; label it and any demo fallback as synthetic.

## Sending boundaries

- This recipe never sends to prospects. A separate production process must be explicitly approved and handled by a human; it is outside this runbook. A reply draft is never sent by this recipe.
- Before even an internal send, dry-run without sending and get an explicit human go for the exact test-only operation. Require a dedicated test campaign with synthetic rows and an exact allowlist of individually approved inboxes the operator’s team controls. Disable auto-run, confirm prospect campaigns are paused, and check the dedicated test campaign’s enrollment and send behavior separately. Never unpause a prospect campaign.
- Immediately before the approved test action, match every resolved destination against the allowlist. No wildcards, domain-only entries, extra or unresolved recipients, or substitutions. Stop the whole action if anything fails the match. Do not retry an ambiguous send; report it to the human.

## Files and data

- Follow the engineering rules for any script: no hardcoded run values (config/env), a 9-point API reference in `docs/` before calling a new provider, streaming writes with a cursor and per-row error log in `logs/`, `raw_json` + `loaded_at` + `updated_at` on every table, append-only numbered migrations in `db/migrations/`, and a dated build log in `docs/`.

- Save redacted run notes and aggregate results locally in the ignored `runs/` folder after confirming it is ignored; otherwise return them in chat. Keep secrets in private configuration and sensitive test data in an isolated store with the minimum permissions needed. Never paste credentials in prompts or logs.
- Do not put keys, actual rows, prospect data, test addresses, campaign IDs, or raw reply logs in the public tree. Do not reference private repositories, private tooling, or colleague names, or copy paid-course content. If crediting third-party material, link only to the upstream source after checking its license; do not copy its contents.

## Optional external references

- [Message Market Fit](https://github.com/ari-davis-debug/message-market-fit) — MIT; optional reference for designing angle tests.
- [GTM Skills by Jurjen Koning](https://github.com/jurjen-gtm-engineer/gtmskills), [GTM Skills by LeadMagic](https://github.com/LeadMagic/gtm-skills), and [Marketing Skills by Corey Haines](https://github.com/coreyhaines31/marketingskills) — MIT; optional references for public research. No upstream skill text or code is bundled, and none is required to run the prompts.
