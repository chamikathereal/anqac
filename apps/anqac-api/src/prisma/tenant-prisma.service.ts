import { readFileSync } from 'node:fs';
import { Injectable, Logger, type OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LRUCache } from 'lru-cache';
import { PrismaClient as TenantPrismaClient } from '../generated/prisma-tenant/index.js';
import type { DatabaseConfig } from '../config/configuration.js';
import { assertValidSchemaName, buildTenantUrl, splitDdlStatements } from './tenant-schema.util.js';

export { TenantPrismaClient };

// Resolves from both src/prisma and dist/prisma (both sit two levels below the app root).
const TENANT_DDL_PATH = new URL('../../prisma/tenant/tenant-init.sql', import.meta.url);

/**
 * Per-tenant Prisma clients, cached in an LRU (evicted clients are disconnected),
 * plus provisioning of new `inst_{slug}_{seq}` schemas.
 */
@Injectable()
export class TenantPrismaService implements OnModuleDestroy {
  private readonly logger = new Logger(TenantPrismaService.name);
  private readonly baseUrl: string;
  private readonly cache: LRUCache<string, TenantPrismaClient>;
  private ddlStatements?: string[];

  constructor(config: ConfigService) {
    const db = config.getOrThrow<DatabaseConfig>('database');
    this.baseUrl = db.tenantBaseUrl;
    this.cache = new LRUCache<string, TenantPrismaClient>({
      max: db.tenantClientCacheMax,
      dispose: (client, schemaName) => {
        client.$disconnect().catch((err: unknown) => {
          this.logger.warn(`Failed to disconnect tenant client "${schemaName}": ${String(err)}`);
        });
      },
    });
  }

  /** Returns a (cached) client bound to the given tenant schema. Connects lazily on first query. */
  getClient(schemaName: string): TenantPrismaClient {
    assertValidSchemaName(schemaName);
    let client = this.cache.get(schemaName);
    if (!client) {
      client = this.createClient(buildTenantUrl(this.baseUrl, schemaName));
      this.cache.set(schemaName, client);
    }
    return client;
  }

  /** Number of currently cached tenant clients (for diagnostics/tests). */
  get activeClientCount(): number {
    return this.cache.size;
  }

  /**
   * Creates the tenant schema and all tenant tables in a single transaction.
   * Idempotent: a schema that already contains the tenant tables is left untouched.
   * @returns true if tables were created, false if the schema was already provisioned.
   */
  async provisionTenantSchema(schemaName: string): Promise<boolean> {
    assertValidSchemaName(schemaName);
    const statements = this.loadDdl();
    const client = this.getClient(schemaName);

    const created = await client.$transaction(
      async (tx) => {
        const existing = await tx.$queryRaw<{ count: bigint }[]>`
          SELECT COUNT(*)::bigint AS count FROM information_schema.tables
          WHERE table_schema = ${schemaName} AND table_name = 'lecturers'`;
        if (Number(existing[0]?.count ?? 0) > 0) return false;

        // schemaName is validated against /^inst_[a-z0-9_]+_\d{4}$/ above — safe to quote.
        await tx.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS "${schemaName}"`);
        await tx.$executeRawUnsafe(`SET LOCAL search_path TO "${schemaName}"`);
        for (const statement of statements) {
          await tx.$executeRawUnsafe(statement);
        }
        return true;
      },
      { timeout: 60_000, maxWait: 10_000 },
    );

    this.logger.log(
      created
        ? `Provisioned tenant schema "${schemaName}" (${statements.length} statements)`
        : `Tenant schema "${schemaName}" already provisioned — skipped`,
    );
    return created;
  }

  async onModuleDestroy(): Promise<void> {
    this.cache.clear(); // triggers dispose → $disconnect for every cached client
  }

  /** Overridable for tests. */
  protected createClient(url: string): TenantPrismaClient {
    return new TenantPrismaClient({ datasourceUrl: url });
  }

  /** Overridable for tests. */
  protected readDdlFile(): string {
    return readFileSync(TENANT_DDL_PATH, 'utf8');
  }

  private loadDdl(): string[] {
    if (!this.ddlStatements) {
      this.ddlStatements = splitDdlStatements(this.readDdlFile());
      if (this.ddlStatements.length === 0) {
        throw new Error('Tenant DDL (prisma/tenant/tenant-init.sql) is empty');
      }
    }
    return this.ddlStatements;
  }
}
