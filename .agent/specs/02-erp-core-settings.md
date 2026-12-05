# Spec 02: ERP Core, Auth, Dashboard & Global Settings

## Authentication & RBAC
- Admin login (`email`, `password`) returning JWT access token.
- Roles:
  - `SUPER_ADMIN`: Full access including Staff User management.
  - `ADMIN`: Full operational access across institutes, academics, students, billing, and documents.
  - `STAFF`: Create/view/import operational data; cannot delete/revoke or manage staff/global settings.
- Auth Guard & Role Guard applied to all protected `/api/erp/*` routes.

## Staff User Management (`SUPER_ADMIN` only)
- List staff/admin users, create user (`fullName`, `email`, `password`, `role`), toggle `isActive`, reset/change password.

## Main ERP Dashboard
- KPIs:
  - Total Registered / Active Institutes
  - Pending Institute Registration Requests count
  - Total Students count
  - Unpaid / Partially Paid Invoices count & total pending amount
  - Total Payments Recorded
- Quick list of recent `PENDING` institute registration requests with direct review action.

## Global Pricing & Installment Templates
- Fields:
  - `name` (required)
  - `currency` (`USD` | `LKR`, default `USD`)
  - `perStudentFee` (required, decimal > 0)
  - `isInstallment` (boolean)
  - `description` (optional)
  - `installments[]`: `{ monthNumber, amount, label }`
- Validation:
  - If `isInstallment = true`, sum of `installments[].amount` MUST equal `perStudentFee` and `monthNumber` must be sequential (`1..N`).

## Global Grading Scales & Rules
- Grading Scale: `name`, `isDefault` (only one default scale at a time).
- Grading Rules: `grade` (e.g., `A`, `B`, `C`, `F`), `minMark` (`0..100`), `maxMark` (`0..100`), `isPass` (boolean), `sortOrder`.
- Validation:
  - `0 <= minMark <= maxMark <= 100`.
  - Mark ranges within a scale must NOT overlap.