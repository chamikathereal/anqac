import { isPrismaKnownError, mapPrismaError } from './prisma-exception.filter.js';

const err = (code: string, meta?: Record<string, unknown>) => ({
  code,
  clientVersion: '6.19.3',
  message: 'x',
  meta,
});

describe('Prisma error mapping', () => {
  it('detects Prisma known errors by shape only', () => {
    expect(isPrismaKnownError(err('P2025'))).toBe(true);
    expect(isPrismaKnownError(new Error('boom'))).toBe(false);
    expect(isPrismaKnownError({ code: 'ENOENT', clientVersion: '1' })).toBe(false);
  });

  it('maps P2025 → 404, P2002 → 409 with fields, P2003 → 409', () => {
    expect(mapPrismaError(err('P2025'))?.status).toBe(404);
    expect(mapPrismaError(err('P2002', { target: ['email'] }))).toEqual({
      status: 409,
      message: 'A record with this email already exists',
    });
    expect(mapPrismaError(err('P2003'))?.status).toBe(409);
  });

  it('leaves unknown codes unmapped', () => {
    expect(mapPrismaError(err('P1001'))).toBeNull();
  });
});
