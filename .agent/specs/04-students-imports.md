# Spec 04: Students, Enrollments, Excel Templates & ZIP Import

## Downloadable Excel Templates (`exceljs`)
Provide endpoints to generate and download `.xlsx` templates:
1. **Courses & Subjects Template**: `courseCode`, `courseName`, `durationText`, `courseDescription`, `subjectCode`, `subjectName`, `subjectDurationText`, `lecturerEmail`.
2. **Students Template**: `fullName`, `nic`, `dob` (`YYYY-MM-DD`), `mobile`, `email`, `address`, `track` (`STANDARD` | `DIRECT_LATE_ENTRY`).
3. **Marks / Results Template**: `nicOrStudentCode`, `subjectCode`, `attemptNumber`, `mark` (`1-100`).

## Student Profiles & Two-Track Enrollment
- Student fields:
  - `studentCode` (auto-generated unique code, e.g., `ANQAC-{seq4}-{year}-{studentSeq3}`)
  - `fullName` (required), `nic` (required, unique in tenant), `dob`, `mobile`, `email`, `address`
  - `photoUrl` (uploaded via `StorageService`)
  - `idCardToken` (unique token generated for `STANDARD` track enrollments; registered in `anqac_global.credential_lookups`)
- Enrollment tracks (`BatchEnrollment.track`):
  - `STANDARD`: Full batch participation, installment billing, Student ID Card + unique link.
  - `DIRECT_LATE_ENTRY`: Mid-course/late-entry certification track, lump-sum billing, no Student ID Card.
- One student can enroll in multiple courses/batches over time.

## Bulk Excel Import & Structured ZIP Import (`adm-zip`)
- **Bulk Excel Import (Courses / Students / Marks):**
  - Parses rows, validates each row, skips/reports invalid rows with `{ rowNumber, reason }`, and imports valid rows.
- **Structured ZIP Import (Students + Photos):**
  - Accepts a `.zip` file containing a Student Excel sheet (`.xlsx`/`.csv`) and a folder of student images (`.jpg`, `.jpeg`, `.png`, `.webp`).
  - Matches each image file (by filename matching student `nic` or `studentCode`, case-insensitive), uploads matched photos via `StorageService`, sets `student.photoUrl`, and returns a summary (`createdCount`, `matchedPhotosCount`, `unmatchedPhotos[]`, `rowErrors[]`).

## Dropout Handling
- Action to mark an enrollment as `DROPPED` (`status = DROPPED`, `droppedAt = now()`).
- Historical invoices already generated are untouched.
- Future installment invoices exclude `DROPPED` students, and document generation is blocked for dropped enrollments.