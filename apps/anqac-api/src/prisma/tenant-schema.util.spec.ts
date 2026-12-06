import {
  assertValidSchemaName,
  buildSchemaName,
  buildTenantUrl,
  isValidSchemaName,
  sanitizeSlug,
  splitDdlStatements,
} from './tenant-schema.util.js';

describe('tenant-schema.util', () => {
  describe('sanitizeSlug', () => {
    it('lowercases and replaces hyphens/spaces with underscores', () => {
      expect(sanitizeSlug('NIMAS Campus-One')).toBe('nimas_campus_one');
    });
    it('collapses and trims underscores', () => {
      expect(sanitizeSlug('--a__b  c--')).toBe('a_b_c');
    });
    it('truncates to 25 chars without a trailing underscore', () => {
      const s = sanitizeSlug('abcdefghijklmnopqrstuvwx yz');
      expect(s.length).toBeLessThanOrEqual(25);
      expect(s.endsWith('_')).toBe(false);
    });
    it('throws for slugs with no usable characters', () => {
      expect(() => sanitizeSlug('---')).toThrow();
    });
  });

  describe('buildSchemaName', () => {
    it('pads the sequence to 4 digits', () => {
      expect(buildSchemaName('nimas', 1)).toBe('inst_nimas_0001');
      expect(buildSchemaName('My-Inst', 42)).toBe('inst_my_inst_0042');
    });
    it('rejects out-of-range sequences', () => {
      expect(() => buildSchemaName('a', 0)).toThrow();
      expect(() => buildSchemaName('a', 10000)).toThrow();
    });
  });

  describe('schema name validation', () => {
    it.each(['inst_nimas_0001', 'inst_a_b_c_9999'])('accepts %s', (n) => {
      expect(isValidSchemaName(n)).toBe(true);
    });
    it.each([
      'inst-nimas-0001',
      'inst_nimas_1',
      'public',
      'inst_x_0001"; DROP SCHEMA anqac_global; --',
      `inst_${'a'.repeat(26)}_0001`,
      'INST_NIMAS_0001',
    ])('rejects %s', (n) => {
      expect(() => assertValidSchemaName(n)).toThrow();
    });
  });

  describe('buildTenantUrl', () => {
    it('sets the schema param', () => {
      expect(buildTenantUrl('postgresql://u:p@localhost:5432/anqac_db', 'inst_a_0001')).toBe(
        'postgresql://u:p@localhost:5432/anqac_db?schema=inst_a_0001',
      );
    });
    it('preserves existing params and overrides schema', () => {
      const url = new URL(
        buildTenantUrl('postgresql://u:p@h/db?connection_limit=5&schema=public', 'inst_a_0001'),
      );
      expect(url.searchParams.get('schema')).toBe('inst_a_0001');
      expect(url.searchParams.get('connection_limit')).toBe('5');
    });
  });

  describe('splitDdlStatements', () => {
    it('drops comments and CREATE SCHEMA, splits on statement ends', () => {
      const sql = [
        '-- CreateSchema',
        'CREATE SCHEMA IF NOT EXISTS "public";',
        '',
        '-- CreateEnum',
        "CREATE TYPE \"A\" AS ENUM ('X', 'Y');",
        '',
        '-- CreateTable',
        'CREATE TABLE "t" (',
        '    "id" TEXT NOT NULL,',
        '    CONSTRAINT "t_pkey" PRIMARY KEY ("id")',
        ');',
      ].join('\n');
      const stmts = splitDdlStatements(sql);
      expect(stmts).toHaveLength(2);
      expect(stmts[0]).toMatch(/^CREATE TYPE/);
      expect(stmts[1]).toMatch(/^CREATE TABLE "t"/);
    });
  });
});
