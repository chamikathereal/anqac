import { readFileSync } from 'node:fs';
import type { ConfigService } from '@nestjs/config';
import { TenantPrismaService, type TenantPrismaClient } from './tenant-prisma.service.js';
import { splitDdlStatements } from './tenant-schema.util.js';

type FakeClient = { url: string; $disconnect: ReturnType<typeof vi.fn> };

class TestableTenantPrismaService extends TenantPrismaService {
  created: FakeClient[] = [];
  protected override createClient(url: string): TenantPrismaClient {
    const client: FakeClient = { url, $disconnect: vi.fn().mockResolvedValue(undefined) };
    this.created.push(client);
    return client as unknown as TenantPrismaClient;
  }
}

const makeConfig = (max = 2) =>
  ({
    getOrThrow: () => ({
      globalUrl: 'postgresql://u:p@localhost/anqac_db?schema=anqac_global',
      tenantBaseUrl: 'postgresql://u:p@localhost/anqac_db',
      tenantClientCacheMax: max,
    }),
  }) as unknown as ConfigService;

describe('TenantPrismaService', () => {
  it('returns the same cached client for the same schema', () => {
    const svc = new TestableTenantPrismaService(makeConfig());
    const a = svc.getClient('inst_a_0001');
    const b = svc.getClient('inst_a_0001');
    expect(a).toBe(b);
    expect(svc.created).toHaveLength(1);
    expect(svc.created[0].url).toContain('schema=inst_a_0001');
  });

  it('disconnects the least-recently-used client on eviction', () => {
    const svc = new TestableTenantPrismaService(makeConfig(2));
    svc.getClient('inst_a_0001');
    svc.getClient('inst_b_0002');
    svc.getClient('inst_a_0001'); // touch a → b becomes LRU
    svc.getClient('inst_c_0003'); // evicts b
    expect(svc.activeClientCount).toBe(2);
    expect(svc.created[1].$disconnect).toHaveBeenCalledTimes(1);
    expect(svc.created[0].$disconnect).not.toHaveBeenCalled();
  });

  it('rejects invalid schema names before creating a client', () => {
    const svc = new TestableTenantPrismaService(makeConfig());
    expect(() => svc.getClient('inst-bad-0001')).toThrow();
    expect(() => svc.getClient('public')).toThrow();
    expect(svc.created).toHaveLength(0);
  });

  it('disconnects all clients on module destroy', async () => {
    const svc = new TestableTenantPrismaService(makeConfig(5));
    svc.getClient('inst_a_0001');
    svc.getClient('inst_b_0002');
    await svc.onModuleDestroy();
    expect(svc.activeClientCount).toBe(0);
    for (const c of svc.created) expect(c.$disconnect).toHaveBeenCalledTimes(1);
  });

  it('committed tenant-init.sql parses into all tenant tables', () => {
    const sql = readFileSync(new URL('../../prisma/tenant/tenant-init.sql', import.meta.url), 'utf8');
    const stmts = splitDdlStatements(sql);
    const tables = stmts.filter((s) => s.startsWith('CREATE TABLE')).length;
    expect(tables).toBe(10);
    expect(stmts.some((s) => /CREATE SCHEMA/i.test(s))).toBe(false);
  });
});
