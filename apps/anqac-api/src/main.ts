import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const { port } = configureApp(app);
  await app.listen(port);
  Logger.log(`ANQAC API listening on http://localhost:${port}/api`, 'Bootstrap');
}
await bootstrap();
