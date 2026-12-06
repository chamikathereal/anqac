import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard.js';

const ctx = (user?: { role: string }) =>
  ({
    getHandler: () => undefined,
    getClass: () => undefined,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  }) as unknown as ExecutionContext;

const reflectorReturning = (roles: string[] | undefined) =>
  ({ getAllAndOverride: () => roles }) as unknown as Reflector;

describe('RolesGuard', () => {
  it('allows any authenticated admin when no @Roles metadata', () => {
    expect(new RolesGuard(reflectorReturning(undefined)).canActivate(ctx({ role: 'STAFF' }))).toBe(true);
  });

  it('allows a matching role', () => {
    const guard = new RolesGuard(reflectorReturning(['SUPER_ADMIN', 'ADMIN']));
    expect(guard.canActivate(ctx({ role: 'ADMIN' }))).toBe(true);
  });

  it('forbids a non-matching role', () => {
    const guard = new RolesGuard(reflectorReturning(['SUPER_ADMIN', 'ADMIN']));
    expect(() => guard.canActivate(ctx({ role: 'STAFF' }))).toThrow(ForbiddenException);
  });

  it('forbids when roles are required but there is no user', () => {
    const guard = new RolesGuard(reflectorReturning(['ADMIN']));
    expect(() => guard.canActivate(ctx(undefined))).toThrow(ForbiddenException);
  });
});
