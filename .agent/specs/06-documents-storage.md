# Spec 06: Strict-Gated Documents, Bulk ZIP Export & Storage

## Document Eligibility Gate (Mandatory Before Generating Cert/Transcript/Letter)
A `BatchEnrollment` is eligible for **Certificate**, **Academic Transcript**, and **Verification Letter** ONLY when ALL 4 conditions pass:
1. `enrollment.status !== 'DROPPED'`.
2. `enrollment.marksApproved === true`.
3. Every subject in the course has a latest `StudentMark` with `isPass === true` (zero `F` grades).
4. All invoices applicable to this enrollment (batch installment invoices where the student was billed + any lump-sum invoice for this enrollment) have `status === 'PAID'`.

If any condition fails, return/display the exact blocking reason(s) (`MARKS_NOT_APPROVED`, `FAILED_SUBJECTS`, `UNPAID_INVOICES`, `STUDENT_DROPPED`).

## Generated Documents (Puppeteer HTML-to-PDF)
1. **Certificate PDF**: Student Name, Student Code, Course Name, Institute Name & Logo, Issue Date, unique `certificateNo`, and QR code pointing to `${WEB_URL}/verify/${certificateNo}`.
2. **Academic Transcript PDF**: Student details, course/batch info, subject-wise marks & locked grades, unique `certificateNo`, and verification QR code.
3. **Verification Letter PDF**: Official ANQAC verification letter confirming credential authenticity, unique `certificateNo`, and verification QR code.
4. **Student ID Card PDF**: Official ID card for `STANDARD` track students with matched `photoUrl`, name, NIC, student code, institute name/logo, and link `${WEB_URL}/id/${idCardToken}`.

## `credential_lookups` Registration & Revocation
- Issuing a Certificate registers `code = certificateNo` (`lookupType = CERTIFICATE`) in `anqac_global.credential_lookups` with `tenantSchema`, `instituteId`, `studentId`, `enrollmentId`.
- Issuing a `STANDARD` student ID registers `code = idCardToken` (`lookupType = STUDENT_ID_CARD`) in `anqac_global.credential_lookups`.
- **Revoking** a certificate sets `isRevoked = true` on `IssuedDocument` and `isRevoked = true` on the matching `CredentialLookup` record.

## One-Click Bulk ZIP Export (`adm-zip`)
- Endpoint for a batch that gathers all generated Certificates, Transcripts, and Verification Letters for eligible students in that batch, organizes them cleanly inside a `.zip` archive, and streams/returns the `.zip` file for download.

## Storage Service Usage
- All uploaded files (institute logos, student photos, payment bank slips) and generated PDFs go through `StorageService` (`CloudinaryStorageProvider` initially) so provider changes require zero business-logic rewrites.