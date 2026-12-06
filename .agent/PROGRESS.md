# Project Progress Tracker

**Last Updated:** 2026-12-06
**Current Phase:** Phase 2 — ERP Shell, Dashboard, Staff & Institutes (Phase 1 complete)

## Completed
- [x] Monorepo initialized (`npm workspaces`) with `anqac-web`, `anqac-erp`, `anqac-api`, and `packages/shared`.
- [x] Git & GitHub Fork workflow configured (`origin` = personal fork, `upstream` = `workstation-360/anqac`).
- [x] `anqac-web` (Next.js) & `anqac-erp` (React + Vite) configured with Tailwind CSS v4 + shadcn/ui.
- [x] `anqac-api` (NestJS) initialized with Prisma 6.19.3 (Stable), `exceljs`, `adm-zip`, `qrcode`, `lru-cache`.
- [x] `prisma/global/schema.prisma` and `prisma/tenant/schema.prisma` designed and committed.
- [x] `anqac_db` PostgreSQL database created and `anqac_global` schema synced via `prisma db push`.
- [x] Both `prisma-global` and `prisma-tenant` clients generated locally (and `src/generated/` added to `.gitignore`).
- [x] `anqac-erp` dashboard shell: shadcn dashboard-01 wired into `App.tsx` (sidebar, spec 02 KPI cards, activity chart, institute registration requests table) using sample data from `src/data/` until the ERP API exists.
- [x] `anqac-erp` dashboard shell cleanup: ESLint clean (fast-refresh rule disabled only for generated `src/components/ui/**`), unused `@dnd-kit/*` packages removed.

- [x] `anqac-api` core infra (Phase 1 items 1–3):
  - `src/config/` — validated env (`env.validation.ts`, class-validator) + typed `registerAs` namespaces (`app`, `database`, `storage`, `mail`); `.env.example` added.
  - `main.ts` — global `ValidationPipe` (whitelist/forbidNonWhitelisted/transform), CORS from `CORS_ORIGINS`, shutdown hooks, port 4000.
  - `src/prisma/` — `GlobalPrismaService`, `TenantPrismaService` (`lru-cache@11`, `getClient(schema)`, transactional idempotent `provisionTenantSchema(schema)`), `tenant-schema.util.ts` (`sanitizeSlug`, `buildSchemaName`, `assertValidSchemaName`, `buildTenantUrl`), `@Global() PrismaModule`.
  - Tenant DDL committed at `prisma/tenant/tenant-init.sql` — **regenerate with `npm run prisma:tenant-sql -w apps/anqac-api` whenever `prisma/tenant/schema.prisma` changes.**
  - `src/storage/` — `StorageProvider` interface, `StorageFolder` enum, `CloudinaryStorageProvider` (only file importing `cloudinary`), `StorageService`, `@Global() StorageModule`.
  - `src/mail/` — `MailService` (nodemailer; non-fatal SMTP verify on boot), `@Global() MailModule`.
  - `nest-cli.json` copies `src/generated/**` into `dist/` so built output resolves Prisma clients.
  - 37 unit tests passing; tenant provisioning smoke-tested against local `anqac_db`.

- [x] `anqac-api` Admin Auth + Global Settings (Phase 1 items 4–5):
  - Global `/api` prefix; HTTP setup shared by `main.ts` and e2e tests via `src/app.setup.ts` (`configureApp`).
  - `src/auth/` — bcryptjs `password.util.ts` (cost 12), global `JwtAuthGuard` → `RolesGuard` (`APP_GUARD`), `@Public()`, `@Roles()`, `@CurrentAdmin()`, `POST /api/erp/auth/login`, `GET /api/erp/auth/me`. Guard re-loads the admin per request (deactivation is immediate). Login returns one generic 401 for unknown email / wrong password / inactive, with timing equalised.
  - Env: `JWT_SECRET` (required, ≥32 chars), `JWT_EXPIRES_IN` (default `8h`).
  - `src/scripts/seed-super-admin.ts` — `npm run seed:super-admin -w apps/anqac-api` (idempotent; `-- --reset-password` to overwrite). Reads `SUPER_ADMIN_EMAIL/PASSWORD/FULL_NAME`.
  - `src/common/filters/prisma-exception.filter.ts` (`APP_FILTER`) — P2025→404, P2002/P2003→409 for both Prisma clients.
  - `src/settings/pricing-templates/` — CRUD at `/api/erp/settings/pricing-templates`; Σ installments = fee (Decimal math), months exactly `1..N`, lump-sum must have no installments; PATCH re-validates the merged result and replaces installments wholesale.
  - `src/settings/grading-scales/` — CRUD at `/api/erp/settings/grading-scales`; ranges `0..100`, no overlaps, **full 0–100 coverage**, unique grades; single default enforced in a transaction.
  - Roles: settings reads = all roles; writes/deletes = `SUPER_ADMIN`, `ADMIN`.
  - `@anqac/shared` gained `AdminRole` and `Currency` enums.
  - 89 unit tests + 11 e2e tests (local `anqac_db`, self-cleaning) passing.

## Notes for Phase 2
- Institute creation must reserve `seqNumber` before insert (e.g. `nextval(pg_get_serial_sequence('"anqac_global"."institutes"','seqNumber'))` in the same transaction), since `schemaName` is required + unique, then call `TenantPrismaService.provisionTenantSchema()`.
- Institute request/approval email templates are still to be written (use `MailService.sendMail`, `adminAlertEmail`).
- Staff User management (`SUPER_ADMIN` only) should reuse `hashPassword` from `src/auth/password.util.ts`; new ERP controllers get auth automatically (guards are global) — add `@Roles(...)` for restricted actions and `@Public()` only for `/api/public/*`.
- Prisma `Decimal` fields serialize as JSON strings (e.g. `"1000"`) — the ERP client must parse them.

## Next Immediate Task
- [ ] Phase 2: ERP layout (Sidebar, Auth guard, Institute context workspace) + Main Dashboard, then Staff User management (`SUPER_ADMIN` only).