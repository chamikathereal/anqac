import type { AdminRole } from '../generated/prisma-global/index.js';

export interface JwtPayload {
  sub: string;
  email: string;
  role: AdminRole;
}

/** Attached to `req.user` by JwtAuthGuard. Never contains the password hash. */
export interface AuthenticatedAdmin {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: string;
  admin: AuthenticatedAdmin;
}

/** Prisma `select` that yields an AuthenticatedAdmin (plus isActive for checks). */
export const AUTH_ADMIN_SELECT = {
  id: true,
  email: true,
  fullName: true,
  role: true,
  isActive: true,
} as const;
