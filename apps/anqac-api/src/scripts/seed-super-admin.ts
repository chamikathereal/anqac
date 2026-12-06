/**
 * Idempotent Super Admin seed.
 *
 *   npm run seed:super-admin -w apps/anqac-api                    # create or ensure
 *   npm run seed:super-admin -w apps/anqac-api -- --reset-password  # also overwrite password
 *
 * Reads SUPER_ADMIN_EMAIL, SUPER_ADMIN_PASSWORD, SUPER_ADMIN_FULL_NAME and DATABASE_URL from .env.
 * Never prints the password.
 */
import { AdminRole, PrismaClient } from '../generated/prisma-global/index.js';
import { hashPassword } from '../auth/password.util.js';

const MIN_PASSWORD_LENGTH = 12;

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is required (set it in apps/anqac-api/.env)`);
  return value;
}

async function main(): Promise<void> {
  const email = requireEnv('SUPER_ADMIN_EMAIL').toLowerCase();
  const password = requireEnv('SUPER_ADMIN_PASSWORD');
  const fullName = process.env.SUPER_ADMIN_FULL_NAME?.trim() || 'ANQAC Super Admin';
  const resetPassword = process.argv.includes('--reset-password');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('SUPER_ADMIN_EMAIL is not a valid email address');
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`SUPER_ADMIN_PASSWORD must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }

  const prisma = new PrismaClient({ datasourceUrl: requireEnv('DATABASE_URL') });
  try {
    const existing = await prisma.adminUser.findUnique({ where: { email } });

    if (!existing) {
      await prisma.adminUser.create({
        data: {
          email,
          fullName,
          role: AdminRole.SUPER_ADMIN,
          isActive: true,
          passwordHash: await hashPassword(password),
        },
      });
      console.log(`✔ Created SUPER_ADMIN ${email}`);
      return;
    }

    await prisma.adminUser.update({
      where: { id: existing.id },
      data: {
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
        ...(resetPassword ? { passwordHash: await hashPassword(password) } : {}),
      },
    });
    console.log(
      `✔ ${email} already exists — ensured SUPER_ADMIN + active` +
        (resetPassword ? ', password reset' : ' (password unchanged; pass --reset-password to overwrite)'),
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err: unknown) => {
  console.error(`✖ Seed failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
});
