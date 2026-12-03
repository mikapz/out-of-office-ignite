# Build log: Ignite on Loopster (3 Dec 2026)

Company-level only: no personal names, addresses, campaign or table ids. Times are BRT.

## What was built

- **P1 reply path:** a Cloudflare Worker (`worker/`) that takes the sequencer's reply webhook, strips the quoted thread, classifies intent, posts to Slack with an unsent drafted answer, and writes one row to Supabase `replies` (`db/migrations/001_replies.sql`). A follow-up made the "interested" draft deliver a ready list when the campaign's config carries one, instead of offering a call.
- **P2 segment store:** `accounts`, `people`, `lists`, `messages` and the `segment_read` view (`db/migrations/002_segment_store.sql`), RLS on with no policies.
- **Loaders:** `scripts/p2-load.mjs` (segment CSVs) and `scripts/p2-loopster.mjs` (Loopster saved list + contacts, GET-only, plus the CSVs and the copy drafts). Retrofitted the same day to the engineering rules: all run-specific values in `config/<stage>.json` (public `.example` files), secrets and endpoints in env (`.env.template`), streaming per-row upserts, a resumable cursor plus a per-row error log in `logs/`, retry with backoff on 429 / 5xx / pooler drops, and `--offset` / `--limit` / `--resume`.
- **Migrations** moved to `db/migrations/` (001, 002 unchanged) and **003_audit_timestamps.sql** added: `replies` gains `raw_json` (generated from `raw`), `loaded_at` (backfilled from `received_at`) and `updated_at`; one trigger on all five tables pins `loaded_at` and sets `updated_at`.
- **API references** in `docs/` for Loopster, Smartlead, Supabase and Slack webhooks.

## Verified run numbers

| Check | Result |
|---|---|
| Setup | Slack webhook test 200 `ok`; `select 1` on the database; REST call with the service key 200 |
| P1 test sends | 1 test email to each of 2 internal inboxes (15:07, 15:10). No prospect sends |
| P1 fallback | after the 14:45 gate was missed, a script posted a labelled synthetic fallback in Slack (after 15:11) |
| P1 proof | 16:04:41: a real internal reply went Smartlead → Worker → Slack with an unsent draft and a Supabase `replies` row |
| P2 load 1 (CSVs + copy) | 20 accounts (search firms 10, benefits brokers 10), 40 people slots (33 named: 18 + 15), 20 list rows, 38 draft messages, 0 emails, 0 scores |
| P2 load 2 (VC funds, Loopster GET-only) | Loopster record counter unchanged before/after the read. Qualify table 50 rows → 3 funds passed fit; one portfolio company's target table 25 rows → 22 in ICP. Loaded 25 accounts, 24 people, 19 emails found, 25 list rows; `segment_read` score average 9.33 over 3 scored funds |
| Live table counts (after both loads) | replies 3, accounts 45, people 64, lists 45, messages 38 |
| 003 applied (3 Dec) | in one transaction, then re-run to prove idempotency; counts unchanged; 3 of 3 replies backfilled (`loaded_at = received_at`, `raw_json = raw`); a rolled-back `update … set loaded_at = '2000-01-01'` kept the original `loaded_at` and bumped `updated_at`; a rolled-back Worker-shaped insert still works |
| Tests | `npm test`: 7 pass (5 config/runner tests always; 2 data tests when `P2_SOURCE_DIR` / `P2_COPY_DIR` point at the private sources) |

## Live gotchas

1. **TLS:** both P2 loads connected to the pooler with certificate verification off (no CA PEM on hand). The loaders now refuse to run without `SUPABASE_IGNITE_POOLER_CA`.
2. **No migration history table:** `supabase_migrations.schema_migrations` does not exist on this project (no Supabase CLI run), so 001–003 are not recorded there. Apply order is the file order in `db/migrations/`.
3. **Both P2 loads bypassed the repo loader** (CSV load through the loader's read functions; VC load through a one-off script), so neither left a cursor or error log. Any re-run should go through the retrofitted loaders.
4. **Copy source drift:** the VC copy file gained a 4-email track after load 1, so the parser now yields 42 messages (load 1 stored 38). The old heading pattern only knew fixed prefixes; the new track's emails would have parsed with no step or day and failed the `messages` NOT NULL check. The pattern is now generic.
5. **Loopster:** search and import spend trial records although the docs say free; the trigger dry run says `wouldStart: true` on a $0 wallet; tables start with auto-run on. See `docs/loopster-api-reference.md`.
6. **Smartlead:** `ignore_duplicate_leads_in_other_campaign` must be `false` to add a lead already in another campaign; a user-level webhook overrides a campaign one. See `docs/smartlead-api-reference.md`.
7. **`replies.raw`** holds a JSON string (the Worker sends `JSON.stringify(payload)`); read with `raw#>>'{}'`.

## Next steps

1. Download the pooler root CA, set `SUPABASE_IGNITE_POOLER_CA`, and point DML at the transaction pooler (port 6543).
2. Fill `config/p2-loopster.json` (workbook and table ids, column headers, expected row counts) and re-run the VC load through `scripts/p2-loopster.mjs` with `--limit 5` first, then `--resume`.
3. Move the Worker's remaining literals (copy text, limits, TTLs, compatibility date, KV id) into vars/config, and give `replies` a natural key (the sequencer message id) so the Worker can upsert instead of insert.
4. Profile any new segment's source before adding columns (Rule 6); new schema changes go in `004_…`.
5. The test Supabase project and Slack webhook are temporary: delete or re-issue them when the build ends.
