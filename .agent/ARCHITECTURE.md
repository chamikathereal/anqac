# System Architecture

## 1. Multi-Tenant Database Strategy (Schema-per-Tenant)
Single PostgreSQL database (`anqac_db`) split into two layers:
- **Global Schema (`anqac_global`):** `prisma/global/schema.prisma` — `admin_users`, `institute_requests`, `institutes`, `pricing_templates`, `pricing_installments`, `grading_scales`, `grading_rules`, `credential_lookups`.
- **Tenant Schemas (`inst_{slug}_0001`, ...):** `prisma/tenant/schema.prisma` — `lecturers`, `courses`, `subjects`, `batches`, `students`, `batch_enrollments`, `student_marks`, `invoices`, `payments`, `issued_documents`.

## 2. Dynamic Tenant Provisioning & Connection Pooling
- **`GlobalPrismaService`:** Singleton `PrismaClient` for `DATABASE_URL` (`?schema=anqac_global`).
- **`TenantPrismaService`:** Uses `lru-cache` (max 50 active clients) per `schemaName` with `${TENANT_BASE_URL}?schema=${schemaName}` and disconnects evicted clients on dispose.
- **Auto-Provisioning Flow:**
  1. Create record in `anqac_global.institutes` to obtain `seqNumber`.
  2. Build `schemaName` (`inst_{slug}_{4-digit-seq}`).
  3. Execute `CREATE SCHEMA IF NOT EXISTS "<schemaName>"` and apply tenant schema tables.

## 3. Global Storage Abstraction (`StorageModule`)
- `@Global()` module exposing `StorageService` backed by a `StorageProvider` interface.
- Default implementation: `CloudinaryStorageProvider` (swappable to S3/R2/Local by changing the bound provider).
- Logical folders: `anqac/institutes/logos`, `anqac/students/photos`, `anqac/payments/slips`, `anqac/documents/pdfs`.

## 4. Fast Public Lookup (`credential_lookups`)
- Public endpoints (`GET /public/verify/:code` and `GET /public/id-card/:token`) query `anqac_global.credential_lookups` in O(1) to resolve `tenantSchema`, then read details from that tenant schema.

## 5. PDF Generation & Mail (SMTP)
- **PDF Engine:** HTML-to-PDF via **Puppeteer** for Certificates, Transcripts, Verification Letters, Student ID Cards, and Invoices.
- **Bulk ZIP (`adm-zip`):** Extracts structured ZIP imports (Student Excel + `/photos`) and bundles batch PDFs for bulk ZIP export.
- **Mail (`nodemailer` / SMTP):** Sends admin alerts on new institute registration requests and confirmation notices on institute approval.