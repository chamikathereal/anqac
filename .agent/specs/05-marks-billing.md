# Spec 05: Marks, Repeat Exams & Manual Billing

## Marks Entry & Repeat Exams
- Each `StudentMark` requires: `enrollmentId`, `subjectId`, `attemptNumber` (default `1`), `mark` (integer strictly `1 <= mark <= 100`).
- Reject marks `< 1` or `> 100` with clear validation error.
- Grade & Pass calculation:
  - Evaluate `mark` against the batch's `gradingSnapshotJson` -> set `gradeSnapshot` (e.g., `A`, `B`, `C`, `F`) and `isPass` (`boolean`).
- Repeat exams:
  - When a student fails (`isPass = false`), allow entering a new record with `attemptNumber = previousAttempt + 1` without deleting prior attempts.
  - Latest attempt per subject determines current pass/fail status for that subject.

## Marks Approval
- Admin reviews marks for a batch/enrollment and clicks **Approve Marks** (`marksApproved = true`, `marksApprovedAt = now()`).

## Dynamic Invoicing Engine
1. **Installment Invoices (`STANDARD` track):**
   - Admin selects `batchId` and `installmentMonth` (e.g., `1`, `2`, `3`).
   - Prevent duplicate invoice for the same `(batchId, installmentMonth)`.
   - Query enrollments in the batch where `track = STANDARD` AND `status = ACTIVE` (strictly excluding `DROPPED`).
   - `billedStudentCount = activeEnrollments.length`.
   - `unitAmount` = installment amount for that month from `batch.pricingSnapshotJson`.
   - `totalAmount = billedStudentCount * unitAmount`.
   - Store `billedStudentIdsJson` = array of billed student/enrollment IDs at generation time.
2. **Lump-Sum Invoices (`DIRECT_LATE_ENTRY` track):**
   - Generates lump-sum invoice (`invoiceType = LUMP_SUM`) for late-entry enrollment(s) based on configured fee.
3. **Invoice PDF:**
   - Generate printable/downloadable Invoice PDF via Puppeteer so admin can send it to the institute via Email/WhatsApp.

## Manual Payment Recording
- Admin records offline bank transfer payment against an invoice:
  - `amount` (required, > 0), `paymentDate` (required), `bankReference` (optional), `slipFile` (optional upload via `StorageService` -> `slipUrl`), `notes` (optional).
- Recalculate `totalPaid` across payments for the invoice:
  - `totalPaid === 0` -> `UNPAID`
  - `0 < totalPaid < totalAmount` -> `PARTIALLY_PAID`
  - `totalPaid >= totalAmount` -> `PAID`