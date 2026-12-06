import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { AuthenticatedAdmin } from '../auth.types.js';

/** Injects the authenticated admin set by JwtAuthGuard. */
export const CurrentAdmin = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedAdmin =>
    ctx.switchToHttp().getRequest<{ user: AuthenticatedAdmin }>().user,
);
