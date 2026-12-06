import { SetMetadata } from '@nestjs/common';
import type { AdminRole } from '../../generated/prisma-global/index.js';

export const ROLES_KEY = 'roles';

/** Restricts a route (or controller) to the listed roles. No decorator = any authenticated admin. */
export const Roles = (...roles: AdminRole[]) => SetMetadata(ROLES_KEY, roles);
