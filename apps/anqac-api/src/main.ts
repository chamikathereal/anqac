import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import type { AppConfig } from './config/configuration.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const { port, corsOrigins } = app.get(ConfigService).getOrThrow<AppConfig>('app');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.enableCors({ origin: corsOrigins, credentials: true });
  app.enableShutdownHooks();

  await app.listen(port);
  Logger.log(`ANQAC API listening on http://localhost:${port}`, 'Bootstrap');
}
await bootstrap();
