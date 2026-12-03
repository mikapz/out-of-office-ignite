# Loopster API reference (9 points)

Checked live on 2–3 Dec 2026 on a free-trial workspace. Full spec: `https://app.loopster.ai/openapi.json` (about 150 endpoints). Docs index: `https://docs.loopster.ai/llms.txt`. Used by `scripts/p2-loopster.mjs` (GET-only). Not affiliated with Loopster; behaviour may change, so trust a live read over this page.

## 1. Base URL
`https://app.loopster.ai/api`, every path below starts with `/v1`. The loader reads it from `LOOPSTER_API_BASE` (set it to `https://app.loopster.ai/api/v1`). MCP for AI clients lives at `https://app.loopster.ai/api/mcp`.

## 2. Endpoints

Used by this repo's loader (all free, GET-only):

| Job | Call |
|---|---|
| Wallet and trial records left (read before and after, must not move) | `GET /v1/wallet` → `balance.spendableUsd`, `jobs.left`, `jobs.apiLeftToday` |
| Workbook membership check | `GET /v1/workbooks` → `workbooks[].id`, `workbooks[].tableIds` |
| Table definition (identity + auto-run check, header → column id) | `GET /v1/tables/{id}` → `table.id`, `table.autoplay`, `table.columns[].{id,header}` |
| Saved rows | `GET /v1/tables/{id}/rows?limit=&page=` → `rows[].{id,cells}`, `pagination.{total,hasMore}` |

Other endpoints a build typically needs:

| Job | Call | Cost |
|---|---|---|
| Who am I, key scope | `GET /v1/me`, `GET /v1/key` | free |
| Dollars spent (30 days) | `GET /v1/usage` (dollars only, no records) | free |
| Search filter list | `GET /v1/search/filters?entity=people\|companies\|jobs` | free |
| Find people / companies | `POST /v1/search` `{entity, filters, limit≤50, cursor}` | trial: 1 record per row returned |
| Count jobs / companies hiring | `POST /v1/search` `{entity, countOnly:true, filters}`; facets `POST /v1/search/facets` | free |
| Table from a search | `POST /v1/tables` `{title, type:"search", input:{searchId, limit}}` | trial: 1 record per row |
| Blank table / auto-run off | `POST /v1/tables` `{type:"blank", autoplay:false}`; `PATCH /v1/tables/{id}` `{autoplay:false}` | free |
| Column templates + price | `GET /v1/tables/{id}/columns/templates` | free |
| Add columns | `POST /v1/tables/{id}/columns` one, or `{columns:[…]}` up to 20, all or nothing | free (nothing runs) |
| Price a run / run | `POST /v1/tables/{id}/trigger?dryRun=true` / without `dryRun` plus `maxCostUsd` | dry run free; run priced per column |
| Progress, trace, runs | `GET /v1/tables/{id}/status`, `GET /v1/tables/{id}/rows/{rowId}/trace`, `GET /v1/runs/{id}` | free |
| Sandbox (try columns on copied rows) | `POST …/sandbox` → work on `sandboxTableId` → `…/sandbox/publish` or `DELETE …/sandbox` | free to open |
| Workbooks | `POST /v1/workbooks {name}`, `POST /v1/workbooks/{id}/tables {tableId}` | free |
| Exports | `POST /v1/tables/{id}/exports` → `GET /v1/exports/{id}` | free |

## 3. Authentication
`Authorization: Bearer <LOOPSTER_API_KEY>`. Keys are created in the app (Settings → Loopster API) with a fixed role (viewer / editor / admin) and expiry; a key can be lowered, never raised. Use a viewer key, or tick "Can't start paid work", for this loader. The key lives in `.env.local` / `.env` only.

## 4. Request shape
- Search filters are envelopes with `kind`: `{"jobTitle":{"kind":"textList","include":["Head of Growth"],"mode":"contains"}}`, `{"companySizeBand":{"kind":"multiSelect","include":["51-200"]}}`. Exception: jobs `postedWithinDays` is a bare number or `{max:N}` with no `kind`.
- Column mentions use `@{columnId}`, never the header. A field inside another column's JSON: `@{ref:v1:<base64url of {"columnId","source":"value","path":[…]}>}` (works in formulas, prompts, inputs, run conditions).
- Column task settings nest under their task type: `"taskConfig":{"taskType":"formula","formula":{"expression":"…"}}`. Each template's schema: `GET /v1/tables/{id}/columns/templates/{templateId}`.
- Run only if: `"runCondition":{"condition":"@{…} === true","description":"…"}` (JavaScript; a false row skips at no cost).
- `aiConfig.jsonSchema` is a JSON **string**, not an object.

## 5. Response shape
- Every answer: `{success:true, …}` or `{success:false, error, code}`.
- Rows: `{success, rows:[{id, cells:{<columnId>: value}, cellStatuses, cellErrors}], pagination:{total, hasMore}}`. The loader maps headers to column ids from `GET /v1/tables/{id}` (headers are configured in `config/p2-loopster.json`).
- Search: `approximateTotal`, `totalAfterSetAsides`, `searchId` (lives ~24 h), `nextCursor`. People records carry no emails or phones.
- Trigger dry run: `rows, cellsToRun, answeredMaxCostUsd, perColumn[{unitUsd, basis}], wallet{spendableUsd, wouldStart}`.

## 6. Rate limits
- Trial: 30,000 API requests in total, up to 5 per second (billing page); `x-ratelimit-*` headers say 2,000/min per key; jobs calls 30/min. Plan for 5/s.
- 1,000 trial records in total, 1,000 API records a day, 100 free preview rows a day. One search in flight, one saved search, max import 1,000 rows, search pages at most 50 records, trigger at most 10,000 rows per call.
- The loader retries 429 and 5xx with exponential backoff (honours `Retry-After`), settings in `config/<stage>.json` → `retry`.

## 7. Pagination
Rows: `?limit=&page=` until `pagination.hasMore` is false (the loader caps pages with `loopster.max_pages`). Search: send `nextCursor` back as `cursor`; results come in index order, not relevance, so page 1 is not a sample. Tables and runs: `nextCursor`.

## 8. Sync vs async
Search and table reads are sync. Trigger is async: it returns a `runId`; poll `GET /v1/tables/{id}/status` or `GET /v1/runs/{id}`. A large search import answers `run.status: running` and keeps filling.

## 9. Errors
| Code | When |
|---|---|
| 400 `Invalid discriminator value` | a search filter without `kind` |
| 400 `invalid_filters` | `postedWithinDays` sent with `kind` |
| 400 "Expected string, received object" | `aiConfig.jsonSchema` sent as an object |
| 402 `insufficient_balance` / `trial_limit_reached` | a run or row insert the wallet / trial records cannot cover |
| 422 | search too broad or sparse for the time limit: retry the same cursor with a smaller `limit` |
| 429 `rate_limited`, `jobs_limit_day`, `jobs_search_concurrency`, `jobs_queued` | rate, daily records, a search still running, the import queue |
| 503 `search_not_released` | search disabled for the workspace (not transient: do not retry) |

## Live gotchas
1. **Docs say people/company search and import are free; on the trial they spent 1 record per row**, every time. Counts (`countOnly`, facets) are free. Trust the wallet delta, not the docs: the loader reads `/wallet` before and after and stops if anything moved.
2. **The trigger dry run says `wouldStart: true` on a $0 wallet**, then every paid cell errors with "add a card".
3. **Tables start with auto-run ON.** A search-created table refuses `autoplay` at create time: create, then `PATCH {autoplay:false}`; create columns with `manualTriggerOnly:true`. The loader refuses a source table whose `autoplay` is not `false`.
4. **Git Bash rewrites `/v1/...` paths** into a Windows path → 404 HTML. Set `MSYS_NO_PATHCONV=1` or drop the leading slash.
5. Search `limit` is a ceiling per page, not a promise (`limit:10` returned 6).
6. Inserting rows (`POST /v1/tables/{id}/rows`) spends trial records: 402 `trial_limit_reached` at 0 left.
7. Every `POST /v1/tables` creates a new workbook. Create one workbook first and add tables to it. An emptied workbook disappears from `GET /v1/workbooks`. Send-to-table inside a workspace cost 0 records.
8. Web AI columns (`…-web`) do not enforce `jsonSchema` (nested or mistyped answers). Read the first row's raw cell before wiring formulas to paths.
9. Web search is rate-limited across the whole workspace: run web columns a few rows at a time and check the row trace for "busy" before judging a prompt.
10. Push columns (e.g. to a sequencer) are forced manual-only and are accepted with no connection and a dummy campaign id: creating one proves nothing about sending.
11. `inputBindings` values must be bare column ids; some job-count templates accept a company LinkedIn URL only, not a domain.
12. AI context and agents cannot be created by API: make them in the app.
13. Node on Windows can crash on `process.exit()` right after a fetch; set `process.exitCode` instead (the loaders do).
