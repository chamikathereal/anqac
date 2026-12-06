import { Injectable, Logger, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../generated/prisma-global/index.js';
import type { DatabaseConfig } from '../config/configuration.js';

/** Singleton client for the `anqac_global` schema (DATABASE_URL). */
@Injectable()
export class GlobalPrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(GlobalPrismaService.name);

  constructor(config: ConfigService) {
    const db = config.getOrThrow<DatabaseConfig>('database');
    super({ datasourceUrl: db.globalUrl });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.logger.log('Connected to global schema');
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
