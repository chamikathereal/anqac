# ANQAC — Accreditation Management Platform

Official corporate website & Centralized Multi-Tenant Accreditation Management System for the **American National Qualifications and Accreditation Council (ANQAC)**.

## Monorepo Structure (`npm workspaces`)
- `apps/anqac-web` — Next.js (App Router, Tailwind v4, shadcn/ui) — Public Website, Institutes Directory, QR Verification, Unique Student ID Card Links.
- `apps/anqac-erp` — React + Vite (TypeScript, Tailwind v4, shadcn/ui, TanStack Query) — Centralized ANQAC Admin ERP.
- `apps/anqac-api` — NestJS (ESM, Prisma 6.19.3, PostgreSQL) — Shared Backend API.
- `packages/shared` — Shared TypeScript types & enums (`@anqac/shared`).

## Critical Context & Documentation
Before starting any task, read the relevant files in `.agent/`:
- `.agent/RULES.md` — **Mandatory** technical rules, constraints, and out-of-scope items.
- `.agent/ARCHITECTURE.md` — PostgreSQL Schema-per-Tenant design, dual Prisma setup, and lookup patterns.
- `.agent/PHASES.md` — Complete Phase 1–6 requirements & checklists.
- `.agent/PROGRESS.md` — Current project status and next immediate tasks.

## Quick Commands
- Run API: `npm run dev:api` (Port 4000)
- Run Web: `npm run dev:web` (Port 3000)
- Run ERP: `npm run dev:erp` (Port 5173)
- Generate Prisma Clients (run inside `apps/anqac-api`):
  - `npx prisma generate --schema=prisma/global/schema.prisma`
  - `npx prisma generate --schema=prisma/tenant/schema.prisma`

## Session Workflow
1. Check `.agent/PROGRESS.md` first to know the exact current state.
2. Follow `.agent/RULES.md` strictly (especially Prisma 6 pinning & no portals).
3. At the end of a completed task, update `.agent/PROGRESS.md`.