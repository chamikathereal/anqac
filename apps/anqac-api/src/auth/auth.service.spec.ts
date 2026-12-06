import { UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { GlobalPrismaService } from '../prisma/global-prisma.service.js';
import { AuthService } from './auth.service.js';
import { hashPassword } from './password.util.js';

const jwt = new JwtService({ secret: 'x'.repeat(32), signOptions: { expiresIn: '8h' } });
const config = { getOrThrow: () => ({ jwtSecret: 'x'.repeat(32), jwtExpiresIn: '8h' }) } as unknown as ConfigService;

let passwordHash: string;
beforeAll(async () => {
  passwordHash = await hashPassword('correct horse battery');
});

const makeService = (user: Record<string, unknown> | null) => {
  const findUnique = vi.fn().mockResolvedValue(user);
  const prisma = { adminUser: { findUnique } } as unknown as GlobalPrismaService;
  return { service: new AuthService(prisma, jwt, config), findUnique };
};

const dbUser = () => ({
  id: 'u1',
  email: 'admin@anqac.org',
  fullName: 'Admin',
  role: 'ADMIN',
  isActive: true,
  passwordHash,
});

describe('AuthService.login', () => {
  it('returns a verifiable token and the admin without passwordHash', async () => {
    const { service, findUnique } = makeService(dbUser());
    const res = await service.login({ email: '  Admin@ANQAC.org ', password: 'correct horse battery' });

    expect(findUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { email: 'admin@anqac.org' } }),
    );
    expect(res.admin).toEqual({ id: 'u1', email: 'admin@anqac.org', fullName: 'Admin', role: 'ADMIN' });
    expect(res.admin).not.toHaveProperty('passwordHash');
    expect(res.expiresIn).toBe('8h');
    const payload = await jwt.verifyAsync(res.accessToken);
    expect(payload).toMatchObject({ sub: 'u1', email: 'admin@anqac.org', role: 'ADMIN' });
  });

  it.each([
    ['unknown email', null, 'correct horse battery'],
    ['wrong password', 'user', 'nope'],
    ['inactive account', 'inactive', 'correct horse battery'],
  ])('rejects %s with the same generic message', async (_label, kind, password) => {
    const user = kind === null ? null : { ...dbUser(), isActive: kind !== 'inactive' };
    const { service } = makeService(user);
    const err = await service.login({ email: 'admin@anqac.org', password }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(UnauthorizedException);
    expect((err as Error).message).toBe('Invalid email or password');
  });
});
