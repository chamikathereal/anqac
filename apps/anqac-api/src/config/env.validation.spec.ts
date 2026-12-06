import { validateEnv } from './env.validation.js';

const base = {
  DATABASE_URL: 'postgresql://u:p@localhost:5432/anqac_db?schema=anqac_global',
  TENANT_BASE_URL: 'postgresql://u:p@localhost:5432/anqac_db',
  JWT_SECRET: 'x'.repeat(32),
};

describe('validateEnv', () => {
  it('applies defaults', () => {
    const env = validateEnv(base);
    expect(env.PORT).toBe(4000);
    expect(env.TENANT_CLIENT_CACHE_MAX).toBe(50);
    expect(env.STORAGE_PROVIDER).toBe('cloudinary');
    expect(env.SMTP_SECURE).toBe(false);
  });

  it('coerces string numbers and booleans', () => {
    const env = validateEnv({ ...base, PORT: '5000', SMTP_SECURE: 'true' });
    expect(env.PORT).toBe(5000);
    expect(env.SMTP_SECURE).toBe(true);
  });

  it('throws when DATABASE_URL is missing', () => {
    expect(() => validateEnv({ TENANT_BASE_URL: base.TENANT_BASE_URL })).toThrow(/DATABASE_URL/);
  });

  it('accepts an unencoded "@" in the password but rejects non-postgres URLs', () => {
    expect(() =>
      validateEnv({ ...base, DATABASE_URL: 'postgresql://u:p@ss@localhost:5432/db?schema=x' }),
    ).not.toThrow();
    expect(() => validateEnv({ ...base, TENANT_BASE_URL: 'mysql://u:p@h/db' })).toThrow(
      /TENANT_BASE_URL/,
    );
  });

  it('treats empty strings as unset for optional vars', () => {
    expect(() => validateEnv({ ...base, ADMIN_ALERT_EMAIL: '', SMTP_HOST: '' })).not.toThrow();
  });

  it('requires a JWT_SECRET of at least 32 chars and defaults JWT_EXPIRES_IN', () => {
    expect(validateEnv(base).JWT_EXPIRES_IN).toBe('8h');
    expect(() => validateEnv({ ...base, JWT_SECRET: 'short' })).toThrow(/JWT_SECRET/);
    const { JWT_SECRET: _omit, ...noSecret } = base;
    expect(() => validateEnv(noSecret)).toThrow(/JWT_SECRET/);
  });

  it('rejects an unknown storage provider', () => {
    expect(() => validateEnv({ ...base, STORAGE_PROVIDER: 's3' })).toThrow(/STORAGE_PROVIDER/);
  });
});
