# System Architecture

## 1. Multi-Tenant Database Strategy (Schema-per-Tenant)
Single PostgreSQL database (`anqac_db`) split into two layers:

1. **Global Schema (`anqac_global`):**
   - Managed by `apps/anqac-api/prisma/global/schema.prisma`.
   - Tables: `admin_users`, `institute_requests`, `institutes`, `pricing_templates`, `pricing_installments`, `grading_scales`, `grading_rules`, `credential_lookups`.
2. **Tenant Schemas (`inst_{slug}_0001`, `inst_{slug}_0002`, ...):**
   - Managed by `apps/anqac-api/prisma/tenant/schema.prisma`.
   - One isolated schema per registered institute.
   - Tables: `lecturers`, `courses`, `subjects`, `batches`, `students`, `batch_enrollments`, `student_marks`, `invoices`, `payments`, `issued_documents`.

## 2. Dynamic Tenant Provisioning & Connection Pooling
- **`GlobalPrismaService`:** Singleton PrismaClient connected to `DATABASE_URL` (`?schema=anqac_global`).
- **`TenantPrismaService`:**
  - Uses `lru-cache` (e.g., max 50 active clients) to cache `PrismaClient` instances per `schemaName` and disconnect evicted clients on dispose to prevent PostgreSQL connection exhaustion.
  - Connection URL built dynamically: `${TENANT_BASE_URL}?schema=${schemaName}`.
- **Auto-Provisioning Flow:**
  - When an institute is created/approved:
    1. Insert record into `anqac_global.institutes` to obtain `seqNumber`.
    2. Generate `schemaName` (e.g., `inst_nimas_0001`).
    3. Execute `CREATE SCHEMA IF NOT EXISTS "<schemaName>"`.
    4. Push/apply tenant schema tables to the new schema.

## 3. Fast Public Verification (`credential_lookups`)
- Public endpoints (`GET /public/verify/:code` and `GET /public/id-card/:token`) MUST NOT scan tenant schemas.
- Every issued Certificate and Student ID Card registers a row in `anqac_global.credential_lookups` mapping `code` → `tenantSchema` + `studentId`/`enrollmentId`.
- Public request looks up the `tenantSchema` in O(1), then fetches full details from that specific tenant schema.

## 4. Structured Bulk Import & Document Engines
- **Excel Templates (`exceljs`):** Generated on-the-fly by API for Courses, Students, and Results.
- **Structured ZIP Import (`adm-zip`):** Extracts uploaded ZIP containing `students.xlsx` + `/photos` folder. Matches image filenames (by NIC or Student Code) to student rows and saves photos to storage.
- **Bulk ZIP Export (`adm-zip`):** Bundles all generated PDFs (Certificates, Transcripts, Verification Letters) for a batch into a single downloadable `.zip`.