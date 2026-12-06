import { UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import type { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import type { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';

const SECRET = 'x'.repeat(32);
const jwt = new JwtService({ secret: SECRET, signOptions: { expiresIn: '1h' } });

const makeCtx = (authorization?: string) => {
  const req: Record<string, unknown> = { headers: { authorization } };
  const context = {
    getHandler: () => undefined,
    getClass: () => undefined,
    switchToHttp: () => ({ getRequest: () => req }),
  } as unknown as ExecutionContext;
  return { context, req };
};

const activeAdmin = {
  id: 'u1',
  email: 'a@x.com',
  fullName: 'A',
  role: 'ADMIN',
  isActive: true,
};

const makeGuard = (opts: { isPublic?: boolean; admin?: unknown } = {}) => {
  const reflector = { getAllAndOverride: () => opts.isPublic ?? false } as unknown as Reflector;
  const findUnique = vi.fn().mockResolvedValue('admin' in opts ? opts.admin : activeAdmin);
  const prisma = { adminUser: { findUnique } } as unknown as GlobalPrismaService;
  return { guard: new JwtAuthGuard(reflector, jwt, prisma), findUnique };
};

describe('JwtAuthGuard', () => {
  it('skips @Public routes without touching the token or DB', async () => {
    const { guard, findUnique } = makeGuard({ isPublic: true });
    await expect(guard.canActivate(makeCtx().context)).resolves.toBe(true);
    expect(findUnique).not.toHaveBeenCalled();
  });

  it.each([undefined, 'Token abc', 'Bearer'])('rejects missing/malformed header %s', async (h) => {
    const { guard } = makeGuard();
    await expect(guard.canActivate(makeCtx(h).context)).rejects.toThrow(UnauthorizedException);
  });

  it('rejects a token signed with another secret', async () => {
    const bad = await new JwtService({ secret: 'y'.repeat(32) }).signAsync({ sub: 'u1' });
    const { guard } = makeGuard();
    await expect(guard.canActivate(makeCtx(`Bearer ${bad}`).context)).rejects.toThrow(
      'Invalid or expired token',
    );
  });

  it('rejects an expired token', async () => {
    const expired = await jwt.signAsync({ sub: 'u1' }, { expiresIn: -10 });
    const { guard } = makeGuard();
    await expect(guard.canActivate(makeCtx(`Bearer ${expired}`).context)).rejects.toThrow(
      'Invalid or expired token',
    );
  });

  it.each([
    ['inactive', { ...activeAdmin, isActive: false }],
    ['deleted', null],
  ])('rejects a valid token for a %s admin', async (_label, admin) => {
    const token = await jwt.signAsync({ sub: 'u1', email: 'a@x.com', role: 'ADMIN' });
    const { guard } = makeGuard({ admin });
    await expect(guard.canActivate(makeCtx(`Bearer ${token}`).context)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('sets req.user (without isActive) for a valid token', async () => {
    const token = await jwt.signAsync({ sub: 'u1', email: 'a@x.com', role: 'ADMIN' });
    const { guard, findUnique } = makeGuard();
    const { context, req } = makeCtx(`Bearer ${token}`);
    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(findUnique).toHaveBeenCalledWith(expect.objectContaining({ where: { id: 'u1' } }));
    expect(req.user).toEqual({ id: 'u1', email: 'a@x.com', fullName: 'A', role: 'ADMIN' });
  });
});
