# Implementation Roadmap (Phase 1 – Phase 6)

## Phase 1: Core Backend, Multi-Tenant Engine & Auth (`anqac-api`)
- [ ] Configure `ConfigModule`, global `ValidationPipe`, and CORS in `anqac-api`.
- [ ] Implement `GlobalPrismaService` (`src/prisma/global-prisma.service.ts`).
- [ ] Implement `TenantPrismaService` with `lru-cache` & dynamic schema provisioning (`src/prisma/tenant-prisma.service.ts`).
- [ ] Implement Admin Auth (JWT login, Guards, RBAC for `SUPER_ADMIN`, `ADMIN`, `STAFF`) + Super Admin seed script.
- [ ] Build Global Settings CRUD APIs:
  - Pricing Templates & Installments
  - Global Grading Scales & Rules

## Phase 2: Institute Management, Courses & Batches (`anqac-api` + `anqac-erp`)
- [ ] Public Institute Registration Request submission endpoint + Admin Approve/Reject workflow.
- [ ] Direct Institute creation in ERP (auto-provisions tenant schema).
- [ ] Institute Profile management (Name, Logo upload, 100-char description, `isPublishedOnWeb` toggle).
- [ ] Tenant-scoped CRUD (inside Institute context):
  - Lecturers (Name, NIC optional, Mobile, Email, Qualifications optional)
  - Courses & Subjects (Duration, Subject timelines, Lecturer assignment)
  - Batches (Locks Pricing & Grading JSON snapshots on creation)
- [ ] Build ERP layout (Sidebar, Auth guard, Institute switcher/detail view) and Phase 2 UI pages.

## Phase 3: Students, Excel Templates & Structured ZIP Import (`anqac-api` + `anqac-erp`)
- [ ] Downloadable Excel Template generator endpoints (Courses, Students, Results).
- [ ] Manual Student CRUD & Two-Track Enrollment (`STANDARD` vs `DIRECT_LATE_ENTRY`).
- [ ] Bulk Excel Import for Courses & Students with row-level validation error reporting.
- [ ] Structured ZIP Import (Students Excel + Photos folder auto-matched by NIC/Student Code).
- [ ] Student Profile view & Dropout status toggle (`DROPPED` sets `droppedAt`).
- [ ] Build ERP UI for Students, Enrollment, and Import Wizard with error preview.

## Phase 4: Results, Repeat Exams & Manual Billing (`anqac-api` + `anqac-erp`)
- [ ] Marks Entry API & UI (Manual + Bulk Excel Import) with strict `1–100` validation.
- [ ] Auto-grade calculation using Batch `gradingSnapshotJson` + Repeat Exam attempt tracking (`attemptNumber`).
- [ ] Marks Approval workflow (`marksApproved`).
- [ ] Dynamic Invoicing Engine:
  - Installment invoices billing ONLY `ACTIVE` students (excluding `DROPPED`) with `billedStudentIdsJson` snapshot.
  - Lump-sum invoices for `DIRECT_LATE_ENTRY` students.
- [ ] Manual Payment Recording (amount, date, bank reference, slip file upload, auto-updating invoice status to `PARTIALLY_PAID`/`PAID`).

## Phase 5: Document Engine, Bulk ZIP Export & Public Website (`anqac-api` + `anqac-web`)
- [ ] Strict-gated PDF Generator (Certificates, Academic Transcripts, Verification Letters) with embedded QR codes.
- [ ] Automated Student ID Card generator (with matched photo) + unique public token registration in `credential_lookups`.
- [ ] One-Click Batch Bulk ZIP Export (all eligible Certificates + Transcripts + Verification Letters).
- [ ] Build `anqac-web` (Next.js, `aipqusa.com` corporate academic layout):
  - Home, About ANQAC, Accreditation Standards / Qualification Framework, Contact.
  - Dynamic Registered Institutes Directory.
  - "Become an Accredited Institute" application form.
  - Public Certificate Verification (`/verify` & `/verify/[code]`).
  - Public Student ID Card View & Download (`/id/[token]`).

## Phase 6: QA Testing & Production Deployment
- [ ] End-to-end testing (schema isolation, ZIP imports, dropout billing, repeat exam gating).
- [ ] VPS/Cloud server setup, PostgreSQL backups, domain/SSL, and SMTP configuration.