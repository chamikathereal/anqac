/**
 * Tenant schema naming helpers (RULES §4):
 *   inst_{sanitized_slug}_{4_digit_seq}  e.g. inst_nimas_0001
 * - lowercase alphanumerics + underscores only (NEVER hyphens)
 * - slug part max 25 chars (stays well within PostgreSQL's 63-char limit)
 */

export const MAX_SLUG_LENGTH = 25;
const SCHEMA_NAME_REGEX = /^inst_[a-z0-9_]{1,25}_\d{4}$/;

export function sanitizeSlug(slug: string): string {
  const sanitized = slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/_$/, '');
  if (!sanitized) {
    throw new Error(`Cannot derive a schema-safe slug from "${slug}"`);
  }
  return sanitized;
}

export function buildSchemaName(slug: string, seqNumber: number): string {
  if (!Number.isInteger(seqNumber) || seqNumber < 1 || seqNumber > 9999) {
    throw new Error(`Invalid tenant sequence number: ${seqNumber} (must be 1–9999)`);
  }
  return `inst_${sanitizeSlug(slug)}_${String(seqNumber).padStart(4, '0')}`;
}

export function isValidSchemaName(name: string): boolean {
  return SCHEMA_NAME_REGEX.test(name);
}

/** Guard before a schema name is ever interpolated into SQL or a connection URL. */
export function assertValidSchemaName(name: string): void {
  if (!isValidSchemaName(name)) {
    throw new Error(`Invalid tenant schema name: "${name}"`);
  }
}

/** Sets/overrides `?schema=` on the tenant base URL, preserving other query params. */
export function buildTenantUrl(baseUrl: string, schemaName: string): string {
  assertValidSchemaName(schemaName);
  const url = new URL(baseUrl);
  url.searchParams.set('schema', schemaName);
  return url.toString();
}

/**
 * Splits the `prisma migrate diff` output into executable statements.
 * Drops comments and any `CREATE SCHEMA` (the diff emits one for "public").
 * Safe because the generated DDL contains no function bodies / dollar quoting.
 */
export function splitDdlStatements(sql: string): string[] {
  return sql
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n')
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !/^CREATE SCHEMA\b/i.test(s));
}
