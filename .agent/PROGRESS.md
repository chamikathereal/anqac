# Project Progress Tracker

**Last Updated:** 2026-12-06
**Current Phase:** Phase 1 — Core Backend, Multi-Tenant Engine & Auth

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

## Notes for Phase 2
- Institute creation must reserve `seqNumber` before insert (e.g. `nextval(pg_get_serial_sequence('"anqac_global"."institutes"','seqNumber'))` in the same transaction), since `schemaName` is required + unique, then call `TenantPrismaService.provisionTenantSchema()`.
- Institute request/approval email templates are still to be written (use `MailService.sendMail`, `adminAlertEmail`).

## Next Immediate Task
- [ ] Implement Admin Auth (JWT login, Guards, RBAC for `SUPER_ADMIN`, `ADMIN`, `STAFF`) + Super Admin seed script.