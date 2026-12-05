# Project Rules & Constraints

## 1. Strict Scope Boundaries (DO NOT BUILD)
- **NO Institute Portal:** All institute operations (courses, students, marks, payments) are managed centrally by ANQAC Admins inside `anqac-erp`.
- **NO Student Portal:** Students do not log in. They access their ID Card via a unique public link (`/id/[token]`) and verify certificates via `/verify`.
- **NO Online Payment Gateway:** Payments are handled offline (bank transfer). Admins manually record payments and bank slip references in `anqac-erp`.

## 2. Spec-First & Zero-Guessing Rule
- Never guess form fields, validations, or business workflows. Always follow `.agent/specs/01` through `06`.
- Keep `.agent/PROGRESS.md` updated as tasks complete.

## 3. Tech Stack & Version Constraints
- **Prisma Version:** Strictly **Prisma 6 (`6.19.3`)**. Never upgrade to Prisma 7/8 RC.
- **Generated Prisma Clients:** Output to `apps/anqac-api/src/generated/prisma-global` and `prisma-tenant`. This folder is gitignored—never commit it.
- **Storage Abstraction Rule:** Business modules must NEVER import `cloudinary` directly. Always use the global `StorageService` (`StorageProvider` interface) so providers can be swapped globally later.
- **NestJS Module System:** `apps/anqac-api` uses **ESM**. Ensure imports/exports follow ESM compatibility.
- **Package Manager:** Always use `npm` (`npm workspaces`). Never introduce `pnpm` or `yarn` lockfiles.

## 4. PostgreSQL Naming Rules
- **NEVER use hyphens (`-`)** in database or schema names. Always use **underscores (`_`)**.
- Database: `anqac_db`
- Global Schema: `anqac_global`
- Tenant Schemas: `inst_{sanitized_slug}_{4_digit_seq}` (e.g., `inst_nimas_0001`).
  - Sanitize slug: lowercase alphanumeric + underscores only, max 25 chars (within PostgreSQL's 63-char limit).

## 5. Business Logic Invariants
- **Strict Marks Validation:** Marks must be numeric integers strictly between `1` and `100`.
- **Historical Snapshotting:** When creating a Batch, lock JSON snapshots of the Pricing Template and Grading Scale. Future global edits must never alter past batches/transcripts.
- **Repeat Exams:** Never overwrite failed marks. Store repeat attempts using `attemptNumber` (`1`, `2`, `3`...).
- **Dropout Billing:** Marking a student as `DROPPED` excludes them from all *subsequent* installment invoices and blocks document generation. Past invoices remain unchanged.
- **Strict Document Gating:** Certificates, Transcripts, and Verification Letters can ONLY be generated when:
  1. All subjects in the course are passed (no `F` grades on latest attempt).
  2. Admin has set `marksApproved = true`.
  3. All associated invoices are `PAID` (100% settled).

## 6. Frontend Design & UX
- **`anqac-web`:** Model corporate academic layout after `https://www.aipqusa.com/` (clean navy/white palette, prominent "Verify Certificate" CTA, Accredited Centres directory, "Become an Accredited Institute" form).
- **Brand Name:** Always use **AMERICAN NATIONAL QUALIFICATIONS AND ACCREDITATION COUNCIL (ANQAC)**.
- Use **shadcn/ui** and **Tailwind CSS v4** across `anqac-web` and `anqac-erp`.