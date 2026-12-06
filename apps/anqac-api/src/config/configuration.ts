import { registerAs, type ConfigType } from '@nestjs/config';
import { StorageProviderName } from './env.validation.js';

// Values are read after `validateEnv` has run, so defaults are already applied
// to process.env-equivalent config. We re-parse here to get proper types.

const int = (v: string | undefined, fallback: number) =>
  v === undefined || v.trim() === '' ? fallback : Number(v);
const bool = (v: string | undefined) => ['true', '1', 'yes'].includes((v ?? '').toLowerCase());
const str = (v: string | undefined) => (v && v.trim() !== '' ? v : undefined);

export const appConfig = registerAs('app', () => ({
  port: int(process.env.PORT, 4000),
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000,http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  webUrl: process.env.WEB_URL ?? 'http://localhost:3000',
}));

export const databaseConfig = registerAs('database', () => ({
  globalUrl: process.env.DATABASE_URL as string,
  tenantBaseUrl: process.env.TENANT_BASE_URL as string,
  tenantClientCacheMax: int(process.env.TENANT_CLIENT_CACHE_MAX, 50),
}));

export const authConfig = registerAs('auth', () => ({
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: str(process.env.JWT_EXPIRES_IN) ?? '8h',
}));

export const storageConfig = registerAs('storage', () => ({
  provider: (process.env.STORAGE_PROVIDER as StorageProviderName) ?? StorageProviderName.Cloudinary,
  cloudinary: {
    cloudName: str(process.env.CLOUDINARY_CLOUD_NAME),
    apiKey: str(process.env.CLOUDINARY_API_KEY),
    apiSecret: str(process.env.CLOUDINARY_API_SECRET),
  },
}));

export const mailConfig = registerAs('mail', () => ({
  host: str(process.env.SMTP_HOST),
  port: int(process.env.SMTP_PORT, 587),
  secure: bool(process.env.SMTP_SECURE),
  user: str(process.env.SMTP_USER),
  pass: str(process.env.SMTP_PASS),
  from: str(process.env.MAIL_FROM) ?? 'ANQAC <no-reply@anqac.org>',
  adminAlertEmail: str(process.env.ADMIN_ALERT_EMAIL),
}));

export type AppConfig = ConfigType<typeof appConfig>;
export type DatabaseConfig = ConfigType<typeof databaseConfig>;
export type AuthConfig = ConfigType<typeof authConfig>;
export type StorageConfig = ConfigType<typeof storageConfig>;
export type MailConfig = ConfigType<typeof mailConfig>;

export const configLoaders = [appConfig, databaseConfig, authConfig, storageConfig, mailConfig];
