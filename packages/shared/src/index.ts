/** Mirrors `AdminRole` in apps/anqac-api/prisma/global/schema.prisma. */
export enum AdminRole {
    SUPER_ADMIN = 'SUPER_ADMIN',
    ADMIN = 'ADMIN',
    STAFF = 'STAFF',
}

/** Currencies allowed on pricing templates (spec 02). */
export enum Currency {
    USD = 'USD',
    LKR = 'LKR',
}

export enum EnrollmentTrack {
    STANDARD = 'STANDARD',
    DIRECT_LATE_ENTRY = 'DIRECT_LATE_ENTRY',
}

export enum EnrollmentStatus {
    ACTIVE = 'ACTIVE',
    DROPPED = 'DROPPED',
    COMPLETED = 'COMPLETED',
}