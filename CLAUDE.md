# ANQAC — Accreditation Management Platform

Official corporate website & Centralized Multi-Tenant Accreditation Management System for the **American National Qualifications and Accreditation Council (ANQAC)**.

## Monorepo Structure (`npm workspaces`)
- `apps/anqac-web` — Next.js (App Router, Tailwind v4, shadcn/ui) — Public Website, Institutes Directory, QR Verification, Unique Student ID Card Links.
- `apps/anqac-erp` — React + Vite (TypeScript, Tailwind v4, shadcn/ui, TanStack Query) — Centralized ANQAC Admin ERP.
- `apps/anqac-api` — NestJS (ESM, Prisma 6.19.3, PostgreSQL) — Shared Backend API.
- `packages/shared` — Shared TypeScript types & enums (`@anqac/shared`).

## Documentation & Specs
Read the relevant docs before implementing any task:
- `.agent/RULES.md` — **Mandatory** rules, constraints, and out-of-scope items.
- `.agent/ARCHITECTURE.md` — Multi-tenant DB, storage abstraction, PDF engine, and SMTP architecture.
- `.agent/PHASES.md` — Phase 1–6 roadmap and checklists.
- `.agent/PROGRESS.md` — Current status and next immediate task.
- `.agent/specs/` — Detailed micro-function specs per module (`01` to `06`). Always read the matching spec before coding a module.

## Quick Commands
- Run API: `npm run dev:api` (Port 4000)
- Run Web: `npm run dev:web` (Port 3000)
- Run ERP: `npm run dev:erp` (Port 5173)
- Generate Prisma Clients (inside `apps/anqac-api`):
  - `npx prisma generate --schema=prisma/global/schema.prisma`
  - `npx prisma generate --schema=prisma/tenant/schema.prisma`

## Session Workflow
1. Check `.agent/PROGRESS.md` and `.agent/RULES.md` first.
2. Read the relevant `.agent/specs/0X-*.md` file so zero fields/validations are guessed.
3. Update `.agent/PROGRESS.md` when completing a task.