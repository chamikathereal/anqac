import bcrypt from 'bcryptjs';

/** bcrypt cost factor. 12 ≈ 250ms per hash on modern hardware. */
export const BCRYPT_COST = 12;

/** Plain functions (no DI) so the seed script can reuse them. */
export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_COST);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
