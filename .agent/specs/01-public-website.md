# Spec 01: Public Website (`anqac-web`)

Brand Name: **AMERICAN NATIONAL QUALIFICATIONS AND ACCREDITATION COUNCIL (ANQAC)**
Visual Reference: `https://www.aipqusa.com/` (Clean corporate academic layout, high trust, clear CTAs).

## Pages & Routes
1. **Home (`/`)**:
   - Header / Top Bar with prominent **"Verify Certificate"** button (`/verify`) and main navigation links.
   - Hero section introducing ANQAC, accreditation authority, and primary CTAs ("Verify Certificate", "Become an Accredited Institute").
   - Overview sections: About ANQAC, Qualification & Accreditation Standards, How Accreditation Works, Featured Accredited Institutes preview, and Footer.
2. **About ANQAC (`/about`)**: Mission, vision, governance, and accreditation standards.
3. **Accreditation Standards (`/standards`)**: Qualification framework, evaluation criteria, and quality assurance guidelines.
4. **Registered Institutes Directory (`/institutes`)**:
   - Fetches institutes where `isPublishedOnWeb = true` and `isActive = true`.
   - Live search input by institute name.
   - Card displays **only**: Logo, Institute Name, and **Short Description (max 100 chars)**.
5. **Become an Accredited Institute (`/apply`)**:
   - Form fields:
     - `instituteName` (required)
     - `contactPerson` (required)
     - `email` (required)
     - `phone` (required)
     - `address` (optional)
     - `notes` (optional)
   - Submits to API (`status = PENDING`), shows confirmation screen, and triggers admin email notification.
6. **Public Certificate Verification (`/verify` & `/verify/[code]`)**:
   - Input to enter Certificate Number or direct route `/verify/[code]` (scanned from QR code).
   - Queries `anqac_global.credential_lookups` -> resolves `tenantSchema` -> fetches credential details.
   - Displays 3 states:
     - **VALID**: Student Full Name, Student Code, Institute Name & Logo, Course Name, Issue Date, Certificate No.
     - **REVOKED**: Clear warning badge stating the credential has been revoked.
     - **NOT FOUND**: Clear message stating no valid record matches the code.
7. **Public Student ID Card (`/id/[token]`)**:
   - Public view (no login required) using unique `idCardToken`.
   - Displays Student Photo, Full Name, Student Code, NIC, Institute Name & Logo, Course/Batch, and **"Download ID Card (PDF)"** button.
8. **Contact (`/contact`)**: Official contact details and inquiry form.