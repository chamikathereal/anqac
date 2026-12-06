import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppConfig } from './config/configuration.js';

/** Shared HTTP setup for main.ts and e2e tests, so tests exercise the real pipeline. */
export function configureApp(app: INestApplication): AppConfig {
  const appConfig = app.get(ConfigService).getOrThrow<AppConfig>('app');

  // All routes live under /api (ERP: /api/erp/*, public: /api/public/*).
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.enableCors({ origin: appConfig.corsOrigins, credentials: true });
  app.enableShutdownHooks();
  return appConfig;
}
