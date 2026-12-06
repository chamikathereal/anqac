/**
 * Auth + Global Settings e2e against the local anqac_db (anqac_global schema).
 * Creates its own admins / templates / scales with a unique tag and removes them
 * afterwards; restores whichever grading scale was the default before the run.
 */
import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { hashPassword } from '../src/auth/password.util.js';
import { AdminRole } from '../src/generated/prisma-global/index.js';
import { GlobalPrismaService } from '../src/prisma/global-prisma.service.js';

const TAG = `e2e_${randomUUID().slice(0, 8)}`;
const PASSWORD = 'e2e-password-123!';
const email = (role: string) => `${TAG}_${role.toLowerCase()}@e2e.test`;

describe('Auth & Global Settings (e2e)', () => {
  let app: INestApplication;
  let prisma: GlobalPrismaService;
  let previousDefaultId: string | null = null;
  const tokens: Record<string, string> = {};
  const createdScaleIds: string[] = [];
  const createdTemplateIds: string[] = [];

  const http = () => request(app.getHttpServer());
  const as = (role: string) => ({ Authorization: `Bearer ${tokens[role]}` });

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
    prisma = app.get(GlobalPrismaService);

    previousDefaultId =
      (await prisma.gradingScale.findFirst({ where: { isDefault: true }, select: { id: true } }))
        ?.id ?? null;

    const passwordHash = await hashPassword(PASSWORD);
    for (const role of Object.values(AdminRole)) {
      await prisma.adminUser.create({
        data: { email: email(role), fullName: `${TAG} ${role}`, role, passwordHash },
      });
    }
    await prisma.adminUser.create({
      data: {
        email: email('inactive'),
        fullName: `${TAG} inactive`,
        role: AdminRole.ADMIN,
        passwordHash,
        isActive: false,
      },
    });
  });

  afterAll(async () => {
    if (prisma) {
      await prisma.pricingTemplate.deleteMany({ where: { id: { in: createdTemplateIds } } });
      await prisma.gradingScale.deleteMany({ where: { id: { in: createdScaleIds } } });
      if (previousDefaultId) {
        await prisma.gradingScale.updateMany({
          where: { id: previousDefaultId },
          data: { isDefault: true },
        });
      }
      await prisma.adminUser.deleteMany({ where: { email: { startsWith: TAG } } });
    }
    await app?.close();
  });

  describe('auth', () => {
    it('logs in every role (email is case-insensitive)', async () => {
      for (const role of Object.values(AdminRole)) {
        const res = await http()
          .post('/api/erp/auth/login')
          .send({ email: email(role).toUpperCase(), password: PASSWORD })
          .expect(200);
        expect(res.body.admin).toMatchObject({ email: email(role), role });
        expect(res.body.admin).not.toHaveProperty('passwordHash');
        tokens[role] = res.body.accessToken;
      }
    });

    it('rejects wrong password and inactive accounts with the same 401', async () => {
      const wrong = await http()
        .post('/api/erp/auth/login')
        .send({ email: email('ADMIN'), password: 'nope' })
        .expect(401);
      const inactive = await http()
        .post('/api/erp/auth/login')
        .send({ email: email('inactive'), password: PASSWORD })
        .expect(401);
      expect(wrong.body.message).toBe(inactive.body.message);
    });

    it('validates the login body', () =>
      http().post('/api/erp/auth/login').send({ email: 'not-an-email' }).expect(400));

    it('GET /me requires a token and returns the profile', async () => {
      await http().get('/api/erp/auth/me').expect(401);
      const res = await http().get('/api/erp/auth/me').set(as('STAFF')).expect(200);
      expect(res.body).toMatchObject({ email: email('STAFF'), role: 'STAFF' });
    });
  });

  describe('pricing templates', () => {
    const body = {
      name: `${TAG} Standard`,
      perStudentFee: 1000,
      installments: [
        { monthNumber: 1, amount: 400, label: 'Month 1' },
        { monthNumber: 2, amount: 300 },
        { monthNumber: 3, amount: 300 },
      ],
    };

    it('401 without a token, 403 for STAFF writes, 200 for STAFF reads', async () => {
      await http().get('/api/erp/settings/pricing-templates').expect(401);
      await http().post('/api/erp/settings/pricing-templates').set(as('STAFF')).send(body).expect(403);
      await http().get('/api/erp/settings/pricing-templates').set(as('STAFF')).expect(200);
    });

    it('ADMIN creates, reads, updates and deletes a template', async () => {
      const created = await http()
        .post('/api/erp/settings/pricing-templates')
        .set(as('ADMIN'))
        .send(body)
        .expect(201);
      createdTemplateIds.push(created.body.id);
      expect(created.body).toMatchObject({ currency: 'USD', isInstallment: true, perStudentFee: '1000' });
      expect(created.body.installments.map((i: { monthNumber: number }) => i.monthNumber)).toEqual([1, 2, 3]);

      const id = created.body.id as string;
      await http().get(`/api/erp/settings/pricing-templates/${id}`).set(as('STAFF')).expect(200);

      const updated = await http()
        .patch(`/api/erp/settings/pricing-templates/${id}`)
        .set(as('ADMIN'))
        .send({ perStudentFee: 600, installments: [{ monthNumber: 1, amount: 300 }, { monthNumber: 2, amount: 300 }] })
        .expect(200);
      expect(updated.body.installments).toHaveLength(2);

      // Fee change alone no longer matches stored installments.
      await http()
        .patch(`/api/erp/settings/pricing-templates/${id}`)
        .set(as('ADMIN'))
        .send({ perStudentFee: 700 })
        .expect(400);

      const inactive = await http()
        .get('/api/erp/settings/pricing-templates?isActive=false')
        .set(as('ADMIN'))
        .expect(200);
      expect(inactive.body.some((t: { id: string }) => t.id === id)).toBe(false);

      await http().delete(`/api/erp/settings/pricing-templates/${id}`).set(as('ADMIN')).expect(204);
      await http().get(`/api/erp/settings/pricing-templates/${id}`).set(as('ADMIN')).expect(404);
      await http().delete(`/api/erp/settings/pricing-templates/${id}`).set(as('ADMIN')).expect(404);
    });

    it('rejects a sum mismatch, bad currency and unknown fields', async () => {
      const bad = await http()
        .post('/api/erp/settings/pricing-templates')
        .set(as('SUPER_ADMIN'))
        .send({ ...body, installments: [{ monthNumber: 1, amount: 400 }, { monthNumber: 2, amount: 300 }] })
        .expect(400);
      expect(bad.body.message.join()).toMatch(/must equal perStudentFee/);

      await http()
        .post('/api/erp/settings/pricing-templates')
        .set(as('ADMIN'))
        .send({ ...body, currency: 'EUR' })
        .expect(400);
      await http()
        .post('/api/erp/settings/pricing-templates')
        .set(as('ADMIN'))
        .send({ ...body, hacker: true })
        .expect(400);
      await http().get('/api/erp/settings/pricing-templates/not-a-uuid').set(as('ADMIN')).expect(400);
    });
  });

  describe('grading scales', () => {
    const rules = [
      { grade: 'a', minMark: 75, maxMark: 100, isPass: true },
      { grade: 'B', minMark: 50, maxMark: 74, isPass: true },
      { grade: 'F', minMark: 0, maxMark: 49, isPass: false },
    ];

    it('rejects a scale with a gap', async () => {
      const res = await http()
        .post('/api/erp/settings/grading-scales')
        .set(as('ADMIN'))
        .send({ name: `${TAG} gap`, rules: [rules[0], { ...rules[2], maxMark: 44 }] })
        .expect(400);
      expect(res.body.message.join()).toMatch(/45–74 are not covered/);
    });

    it('STAFF cannot create scales', () =>
      http()
        .post('/api/erp/settings/grading-scales')
        .set(as('STAFF'))
        .send({ name: `${TAG} staff`, rules })
        .expect(403));

    it('keeps only one default scale', async () => {
      const first = await http()
        .post('/api/erp/settings/grading-scales')
        .set(as('ADMIN'))
        .send({ name: `${TAG} first`, isDefault: true, rules })
        .expect(201);
      createdScaleIds.push(first.body.id);
      expect(first.body.rules[0]).toMatchObject({ grade: 'A', sortOrder: 0 });

      const second = await http()
        .post('/api/erp/settings/grading-scales')
        .set(as('ADMIN'))
        .send({ name: `${TAG} second`, isDefault: true, rules })
        .expect(201);
      createdScaleIds.push(second.body.id);

      const defaults = await prisma.gradingScale.findMany({ where: { isDefault: true } });
      expect(defaults.map((s) => s.id)).toEqual([second.body.id]);

      // Switch back via PATCH.
      await http()
        .patch(`/api/erp/settings/grading-scales/${first.body.id}`)
        .set(as('ADMIN'))
        .send({ isDefault: true })
        .expect(200);
      const after = await prisma.gradingScale.findMany({ where: { isDefault: true } });
      expect(after.map((s) => s.id)).toEqual([first.body.id]);
    });
  });
});
