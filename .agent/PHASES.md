# Implementation Roadmap (Phase 1 – Phase 6)

## Phase 1: Core Backend, Multi-Tenant Engine, Storage & Auth (`anqac-api`)
- [x] Configure `ConfigModule`, global `ValidationPipe`, and CORS in `anqac-api`.
- [x] Implement `GlobalPrismaService` and `TenantPrismaService` (`lru-cache` + dynamic schema provisioning).
- [x] Implement global `StorageModule` (`StorageProvider` interface + `CloudinaryStorageProvider`) and `MailModule` (SMTP).
- [ ] Implement Admin Auth (JWT login, Guards, RBAC for `SUPER_ADMIN`, `ADMIN`, `STAFF`) + Super Admin seed script.
- [ ] Build Global Settings CRUD APIs (Pricing Templates & Installments, Global Grading Scales & Rules).

## Phase 2: ERP Shell, Dashboard, Staff & Institutes (`anqac-api` + `anqac-erp`)
- [ ] Build ERP layout (Sidebar, Auth guard, Institute context workspace) and Main Dashboard (KPIs & pending requests).
- [ ] Implement Staff User management (`SUPER_ADMIN` only).
- [ ] Public Institute Registration Request submission + Admin Approve/Reject workflow.
- [ ] Direct Institute creation in ERP (auto-provisions tenant schema) + Institute Profile management (Logo, 100-char description, `isPublishedOnWeb`).

## Phase 3: Academics, Students, Excel Templates & Structured ZIP Import (`anqac-api` + `anqac-erp`)
- [ ] Tenant-scoped CRUD: Lecturers, Courses & Subjects, Batches (with locked Pricing & Grading snapshots).
- [ ] Downloadable Excel Template generators (Courses, Students, Results).
- [ ] Manual Student CRUD & Two-Track Enrollment (`STANDARD` vs `DIRECT_LATE_ENTRY`).
- [ ] Bulk Excel Imports (Courses, Students, Results) + Structured ZIP Import (Student Excel + Photos folder auto-matched by NIC/Student Code).
- [ ] Student Profile view & Dropout status toggle (`DROPPED` sets `droppedAt` and excludes from future installment invoices).

## Phase 4: Marks, Repeat Exams & Manual Billing (`anqac-api` + `anqac-erp`)
- [ ] Marks Entry (Manual + Bulk Excel Import) with strict `1–100` validation, auto-grading from batch snapshot, and Repeat Exam tracking (`attemptNumber`).
- [ ] Marks Approval workflow (`marksApproved`).
- [ ] Dynamic Invoicing Engine: Installment invoices (billing `ACTIVE` + `STANDARD` students only, with `billedStudentIdsJson` snapshot) & Lump-sum invoices (`DIRECT_LATE_ENTRY`).
- [ ] Manual Payment Recording (amount, date, bank reference, bank slip upload, auto-updating invoice status).

## Phase 5: Document Engine, Bulk ZIP Export & Public Website (`anqac-api` + `anqac-web`)
- [ ] Strict-gated PDF Generator via Puppeteer (Certificates, Transcripts, Verification Letters with QR codes) + Certificate Revocation.
- [ ] Automated Student ID Card generator (with matched photo) + unique public token registration in `credential_lookups`.
- [ ] One-Click Batch Bulk ZIP Export (Certificates + Transcripts + Verification Letters).
- [ ] Build `anqac-web` (`aipqusa.com` corporate academic layout): Home, About, Accreditation Standards, Contact, Registered Institutes Directory, "Become an Accredited Institute" form, Public Certificate Verification (`/verify`, `/verify/[code]`), and Student ID Card (`/id/[token]`).

## Phase 6: QA Testing & Production Deployment
- [ ] End-to-end testing (schema isolation, ZIP imports, dropout billing, repeat exam gating, revocation).
- [ ] VPS/Cloud server setup, PostgreSQL backups, domain/SSL, and SMTP configuration.