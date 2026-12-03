# Supabase reference: REST (PostgREST) + Postgres pooler (9 points)

Two access paths in this repo: the P1 Worker writes `replies` through **REST** with the service-role key; the P2 loaders write `accounts / people / lists / messages` through **Postgres** on the Supavisor pooler. Docs: `https://supabase.com/docs/guides/api` and `https://supabase.com/docs/guides/database/connecting-to-postgres`.

## 1. Base URL
- REST: `https://<project-ref>.supabase.co/rest/v1` (`SUPABASE_URL` / `SUPABASE_IGNITE_URL`).
- Postgres pooler: `postgresql://postgres.<project-ref>:<password>@<region>.pooler.supabase.com:<port>/postgres` (`SUPABASE_IGNITE_DB_URL`). Port **6543** = transaction pooler (use for DML, Rule 7); **5432** = session pooler (use for DDL / migrations and anything needing session state).

## 2. Endpoints
| Job | Call |
|---|---|
| Insert a reply (Worker) | `POST /rest/v1/replies` with `Prefer: return=minimal` |
| Read / filter | `GET /rest/v1/<table>?select=…&<col>=eq.<v>` |
| Upsert over REST | `POST /rest/v1/<table>?on_conflict=<cols>` + `Prefer: resolution=merge-duplicates` |
| Loader upserts (Postgres) | `insert … on conflict (<natural key>) do update set …, updated_at = now()` |
| Segment read | `select * from public.segment_read` (view, security invoker) |

## 3. Authentication
- REST: headers `apikey: <key>` and `Authorization: Bearer <key>`. The service-role key bypasses RLS: server-side only, never in a browser.
- Postgres: user `postgres.<project-ref>` + database password in the URL; TLS with the project's root CA (`SUPABASE_IGNITE_POOLER_CA`, downloaded from Dashboard → Database → SSL). The loaders keep `rejectUnauthorized: true`.

## 4. Request shape
REST bodies are JSON objects (or arrays for bulk). Columns not sent take their defaults; generated columns (e.g. `replies.raw_json`) must not be sent. Postgres: parameterised SQL (`$1…$n`), one transaction per source row in the loaders.

## 5. Response shape
REST: `201` with empty body under `return=minimal`, or the rows under `return=representation`; errors as `{code, message, details, hint}`. Postgres: rows via `pg`.

## 6. Rate limits
REST has no fixed public request limit on the free tier but is bounded by the instance size. The pooler caps client connections per plan (free: low hundreds on the pooler, a few dozen direct). Loaders hold one connection and back off on connection errors (`53300 too_many_connections`, `08xxx`, `57P0x`).

## 7. Pagination
REST: `limit` / `offset` query params or the `Range` header. Postgres: `--offset` / `--limit` / `--resume` in the loaders (cursor in `logs/`).

## 8. Sync vs async
Both sync. Upserts are idempotent on the natural keys in `db/migrations/002_segment_store.sql`, so a re-run or resume overlap makes 0 duplicates.

## 9. Errors
| Code | Meaning |
|---|---|
| `23505` | unique violation (missing or wrong `on conflict` target) |
| `23502` / `23514` | not-null / check violation: a source row broke a DB invariant (logged per row, batch continues) |
| `42P01` | table missing: apply `db/migrations/` first |
| `53300`, `08000/08003/08006`, `57P01` | connection limit or drop: transient, retried |
| REST `401` / `403` | wrong key or RLS denied (RLS is on with no policies: only the service role writes) |
| REST `PGRST204` | column not found in the schema cache (sent an unknown column) |

## Live gotchas
1. **TLS on the pooler needs the project's root CA.** Without it, Node `pg` fails verification ("self-signed certificate in certificate chain"). The 3 Dec runs connected with verification off; the loaders now refuse to run without `SUPABASE_IGNITE_POOLER_CA`.
2. **Pass JSON to a `jsonb` column as a JSON value**, not a JS object interpolated into a string (it lands as `"[object Object]"`). The Worker sends `raw` as `JSON.stringify(payload)`, so `replies.raw` holds a JSON *string*: read it with `raw#>>'{}'`.
3. The pooler user is `postgres.<project-ref>`, not `postgres`; a URL whose user does not match the REST project ref points at another project (the loaders check this).
4. `supabase_migrations.schema_migrations` exists only if the Supabase CLI has run a migration. This project has none, so migrations here are applied by hand from `db/migrations/` and the version table is not created by this repo.
5. Free projects pause after a week of inactivity, and this one is scheduled for deletion after the build: re-create from `db/migrations/` 001 → 003.
