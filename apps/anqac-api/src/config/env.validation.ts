import { plainToInstance, Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Matches,
  Min,
  MinLength,
  registerDecorator,
  validateSync,
  type ValidationArguments,
} from 'class-validator';

export enum NodeEnv {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export enum StorageProviderName {
  Cloudinary = 'cloudinary',
}

const toBoolean = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? ['true', '1', 'yes'].includes(value.toLowerCase()) : value;

const toInt = ({ value }: { value: unknown }) =>
  typeof value === 'string' && value.trim() !== '' ? Number(value) : value;

/**
 * Postgres connection strings: validator's isURL is too strict (e.g. rejects an
 * unencoded "@" in the password, which Prisma and WHATWG URL both accept), so we
 * check the scheme and that `new URL()` — what buildTenantUrl uses — can parse it.
 */
function IsPostgresUrl(): PropertyDecorator {
  return (target, propertyKey) =>
    registerDecorator({
      name: 'isPostgresUrl',
      target: target.constructor,
      propertyName: propertyKey as string,
      validator: {
        validate(value: unknown) {
          if (typeof value !== 'string' || !/^postgres(ql)?:\/\//.test(value)) return false;
          try {
            return new URL(value).hostname.length > 0;
          } catch {
            return false;
          }
        },
        defaultMessage: (args?: ValidationArguments) =>
          `${args?.property} must be a postgresql:// connection string`,
      },
    });
}

export class EnvironmentVariables {
  @IsEnum(NodeEnv)
  NODE_ENV: NodeEnv = NodeEnv.Development;

  @Transform(toInt)
  @IsInt()
  @Min(1)
  @Max(65535)
  PORT = 4000;

  // ── Database ─────────────────────────────────────────────
  @IsPostgresUrl()
  DATABASE_URL: string;

  @IsPostgresUrl()
  TENANT_BASE_URL: string;

  @Transform(toInt)
  @IsInt()
  @Min(1)
  TENANT_CLIENT_CACHE_MAX = 50;

  // ── Auth ─────────────────────────────────────────────────
  @IsString()
  @MinLength(32, { message: 'JWT_SECRET must be at least 32 characters' })
  JWT_SECRET: string;

  /** Seconds, or a number with s/m/h/d suffix (e.g. "8h", "30m", "1d"). */
  @IsString()
  @Matches(/^\d+[smhd]?$/, { message: 'JWT_EXPIRES_IN must look like 8h, 30m, 1d or seconds' })
  JWT_EXPIRES_IN = '8h';

  // ── HTTP / URLs ──────────────────────────────────────────
  @IsString()
  CORS_ORIGINS = 'http://localhost:3000,http://localhost:5173';

  @IsUrl({ require_tld: false })
  WEB_URL = 'http://localhost:3000';

  // ── Storage ──────────────────────────────────────────────
  @IsEnum(StorageProviderName)
  STORAGE_PROVIDER: StorageProviderName = StorageProviderName.Cloudinary;

  @IsOptional()
  @IsString()
  CLOUDINARY_CLOUD_NAME?: string;

  @IsOptional()
  @IsString()
  CLOUDINARY_API_KEY?: string;

  @IsOptional()
  @IsString()
  CLOUDINARY_API_SECRET?: string;

  // ── Mail (SMTP) ──────────────────────────────────────────
  @IsOptional()
  @IsString()
  SMTP_HOST?: string;

  @Transform(toInt)
  @IsInt()
  @Min(1)
  @Max(65535)
  SMTP_PORT = 587;

  @Transform(toBoolean)
  @IsBoolean()
  SMTP_SECURE = false;

  @IsOptional()
  @IsString()
  SMTP_USER?: string;

  @IsOptional()
  @IsString()
  SMTP_PASS?: string;

  @IsString()
  MAIL_FROM = 'ANQAC <no-reply@anqac.org>';

  @IsOptional()
  @IsEmail()
  ADMIN_ALERT_EMAIL?: string;
}

/** Used as `ConfigModule.forRoot({ validate })`. Fails fast with every problem listed. */
export function validateEnv(config: Record<string, unknown>): EnvironmentVariables {
  // Treat empty strings as "unset" so defaults/optional rules apply.
  const cleaned = Object.fromEntries(
    Object.entries(config).filter(([, v]) => !(typeof v === 'string' && v.trim() === '')),
  );
  const validated = plainToInstance(EnvironmentVariables, cleaned, {
    exposeDefaultValues: true,
  });
  const errors = validateSync(validated, { skipMissingProperties: false });
  if (errors.length > 0) {
    const details = errors
      .map((e) => `  - ${e.property}: ${Object.values(e.constraints ?? {}).join(', ')}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${details}`);
  }
  return validated;
}
