import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma-global/index.js';
import type { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import { PricingTemplatesService } from './pricing-templates.service.js';

const D = (v: number) => new Prisma.Decimal(v);

const existing = {
  id: 't1',
  name: 'Standard',
  perStudentFee: D(1000),
  isInstallment: true,
  installments: [
    { monthNumber: 1, amount: D(500) },
    { monthNumber: 2, amount: D(500) },
  ],
};

const makePrisma = (found: unknown = existing) => {
  const tx = {
    pricingInstallment: { deleteMany: vi.fn().mockResolvedValue({ count: 2 }) },
    pricingTemplate: { update: vi.fn().mockResolvedValue({ id: 't1' }) },
  };
  const prisma = {
    $transaction: vi.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
    pricingTemplate: {
      findUnique: vi.fn().mockResolvedValue(found),
      create: vi.fn().mockResolvedValue({ id: 'new' }),
    },
  };
  return { prisma: prisma as unknown as GlobalPrismaService, tx, raw: prisma };
};

describe('PricingTemplatesService', () => {
  it('re-validates stored installments when only the fee changes', async () => {
    const { prisma, raw } = makePrisma();
    await expect(new PricingTemplatesService(prisma).update('t1', { perStudentFee: 1200 })).rejects.toThrow(
      BadRequestException,
    );
    expect(raw.$transaction).not.toHaveBeenCalled();
  });

  it('accepts a fee change together with matching new installments and replaces them', async () => {
    const { prisma, tx } = makePrisma();
    await new PricingTemplatesService(prisma).update('t1', {
      perStudentFee: 1200,
      installments: [
        { monthNumber: 1, amount: 600 },
        { monthNumber: 2, amount: 600 },
      ],
    });
    expect(tx.pricingInstallment.deleteMany).toHaveBeenCalledWith({ where: { templateId: 't1' } });
    expect(tx.pricingTemplate.update.mock.calls[0][0].data.installments.create).toHaveLength(2);
  });

  it('keeps installments when only non-pricing fields change', async () => {
    const { prisma, tx } = makePrisma();
    await new PricingTemplatesService(prisma).update('t1', { name: 'Renamed', isActive: false });
    expect(tx.pricingInstallment.deleteMany).not.toHaveBeenCalled();
    expect(tx.pricingTemplate.update.mock.calls[0][0].data).not.toHaveProperty('installments');
  });

  it('requires installments: [] when switching to lump-sum', async () => {
    const { prisma } = makePrisma();
    const svc = new PricingTemplatesService(prisma);
    await expect(svc.update('t1', { isInstallment: false })).rejects.toThrow(BadRequestException);
    await expect(svc.update('t1', { isInstallment: false, installments: [] })).resolves.toBeDefined();
  });

  it('404s when the template does not exist', async () => {
    const { prisma } = makePrisma(null);
    await expect(new PricingTemplatesService(prisma).update('nope', { name: 'x' })).rejects.toThrow(
      NotFoundException,
    );
  });

  it('rejects an invalid create before hitting the database', async () => {
    const { prisma, raw } = makePrisma();
    await expect(
      new PricingTemplatesService(prisma).create({
        name: 'X',
        currency: 'USD',
        perStudentFee: 1000,
        isInstallment: true,
        installments: [{ monthNumber: 1, amount: 900 }],
      }),
    ).rejects.toThrow(BadRequestException);
    expect(raw.pricingTemplate.create).not.toHaveBeenCalled();
  });
});
