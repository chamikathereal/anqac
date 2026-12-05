# Spec 03: Institute Onboarding & Tenant Academics

## Institute Registration Requests
- Public form creates `InstituteRequest` (`status = PENDING`).
- Admin can view requests (filterable by `PENDING`, `APPROVED`, `REJECTED`).
- **Reject:** Sets `status = REJECTED`, `reviewedAt`, `reviewedById`.
- **Approve:** Opens pre-filled Institute creation flow; once created, marks request `APPROVED` and sends approval email.

## Institute Creation & Auto-Provisioning
- Fields:
  - `name` (required)
  - `slug` (auto-generated from `name`, editable; lowercase letters, numbers, underscores only; max 25 chars)
  - `shortDescription` (optional, max 100 chars)
  - `logoUrl` (uploaded via `StorageService`)
  - `email`, `phone`, `address` (optional)
  - `isPublishedOnWeb` (boolean, default `true`)
  - `isActive` (boolean, default `true`)
- Auto-Provisioning Steps:
  1. Insert into `anqac_global.institutes` -> get `seqNumber`.
  2. Format `schemaName` = `inst_${slug}_${String(seqNumber).padStart(4, '0')}`.
  3. Run `CREATE SCHEMA IF NOT EXISTS "<schemaName>"` and push tenant schema tables.

## Institute Workspace (Tenant Context)
All items below live inside the selected institute's tenant schema (`x-tenant-id` or route param):
1. **Lecturers**:
   - `fullName` (required), `nic` (optional), `mobile` (required), `email` (required), `qualifications` (optional), `isActive` (boolean).
2. **Courses & Subjects**:
   - Course: `code` (required, unique in tenant), `name` (required), `durationText` (required, e.g., `"6 Months"`), `description` (optional), `isActive` (boolean).
   - Subjects under Course: `name` (required), `code` (optional), `durationText` (optional), `lecturerId` (optional), `sortOrder`.
3. **Batches (Intakes)**:
   - `courseId` (required), `name` (required, e.g., `"2026 Intake 1"`), `startDate`, `endDate`, `status` (`ACTIVE` | `COMPLETED` | `ARCHIVED`).
   - Select Pricing Template + Grading Scale (with option to customize fee/installments for this batch) -> stored as `pricingSnapshotJson` and `gradingSnapshotJson` on the batch so later global edits never mutate existing batches.