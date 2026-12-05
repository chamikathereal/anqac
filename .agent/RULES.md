# Project Rules & Constraints

## 1. Strict Scope Boundaries (DO NOT BUILD)
- **NO Institute Portal:** All institute operations (courses, students, marks, payments) are managed centrally by ANQAC Admins inside `anqac-erp`.
- **NO Student Portal:** Students do not log in. They access their ID Card via a unique public link (`/id/[token]`) and verify certificates via `/verify`.
- **NO Online Payment Gateway:** Payments are handled offline (bank transfer). Admins manually record payments and bank slip references in `anqac-erp`.

## 2. Tech Stack & Version Constraints
- **Prisma Version:** Strictly **Prisma 6 (`6.19.3`)**. NEVER upgrade to Prisma 7/8 RC.
- **Generated Prisma Clients:** Output to `apps/anqac-api/src/generated/prisma-global` and `prisma-tenant`. This folder is gitignored—never commit it.
- **NestJS Module System:** `apps/anqac-api` uses **ESM**. Ensure imports/exports follow ESM compatibility.
- **Package Manager:** Always use `npm` (`npm workspaces`). Do not introduce `pnpm` or `yarn` lockfiles.

## 3. PostgreSQL Naming Rules
- **NEVER use hyphens (`-`)** in database or schema names. Always use **underscores (`_`)**.
- Database: `anqac_db`
- Global Schema: `anqac_global`
- Tenant Schemas: `inst_{sanitized_slug}_{4_digit_seq}` (e.g., `inst_nimas_0001`).
  - Sanitize slug: lowercase alphanumeric + underscores only, truncated to max 25 chars to stay well within PostgreSQL's 63-char identifier limit.

## 4. Business Logic Invariants
- **Strict Marks Validation:** Marks must be numeric integers strictly between `1` and `100`.
- **Historical Snapshotting:** When creating a Batch, lock a JSON snapshot of the active Pricing Template and Global Grading Scale. Future global edits must NEVER retroactively alter past batches/transcripts.
- **Repeat Exams:** Never overwrite failed marks. Store repeat attempts using `attemptNumber` (1, 2, 3...).
- **Dropout Billing:** Marking a student as `DROPPED` excludes them from all *subsequent* installment invoices and blocks document generation. Past invoices remain unchanged.
- **Strict Document Gating:** Certificates, Transcripts, and Verification Letters can ONLY be generated when:
  1. All subjects in the course are passed (no `F` grades on latest attempt).
  2. Admin has marked `marksApproved = true`.
  3. All associated invoices are `PAID` (100% settled).

## 5. Frontend Design & UX
- **`anqac-web` (Public Site):** Model the corporate, academic-authority layout after `https://www.aipqusa.com/` (clean navy/white palette, prominent "Verify Certificate" CTA, Accredited Centres directory, "Become an Accredited Institute" form).
- **Brand Name:** Always use **AMERICAN NATIONAL QUALIFICATIONS AND ACCREDITATION COUNCIL (ANQAC)**.
- Use **shadcn/ui** components and **Tailwind CSS v4** across both `anqac-web` and `anqac-erp`.