import { BadRequestException } from '@nestjs/common';
import type { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import { GradingScalesService } from './grading-scales.service.js';

const rules = [
  { grade: 'A', minMark: 50, maxMark: 100, isPass: true },
  { grade: 'F', minMark: 0, maxMark: 49, isPass: false },
];

const makePrisma = () => {
  const tx = {
    gradingScale: {
      updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      create: vi.fn().mockResolvedValue({ id: 'new' }),
      update: vi.fn().mockResolvedValue({ id: 's1' }),
    },
    gradingRule: { deleteMany: vi.fn().mockResolvedValue({ count: 2 }) },
  };
  const prisma = {
    $transaction: vi.fn((fn: (t: typeof tx) => unknown) => fn(tx)),
    gradingScale: { findUnique: vi.fn().mockResolvedValue({ id: 's1', rules: [] }) },
  };
  return { prisma: prisma as unknown as GlobalPrismaService, tx, raw: prisma };
};

describe('GradingScalesService', () => {
  it('clears the existing default before creating a new default scale', async () => {
    const { prisma, tx } = makePrisma();
    await new GradingScalesService(prisma).create({ name: 'S', isDefault: true, rules });
    expect(tx.gradingScale.updateMany).toHaveBeenCalledWith({
      where: { isDefault: true },
      data: { isDefault: false },
    });
    expect(tx.gradingScale.updateMany.mock.invocationCallOrder[0]).toBeLessThan(
      tx.gradingScale.create.mock.invocationCallOrder[0],
    );
  });

  it('does not touch other scales when creating a non-default scale', async () => {
    const { prisma, tx } = makePrisma();
    await new GradingScalesService(prisma).create({ name: 'S', isDefault: false, rules });
    expect(tx.gradingScale.updateMany).not.toHaveBeenCalled();
    expect(tx.gradingScale.create.mock.calls[0][0].data.rules.create[1].sortOrder).toBe(1);
  });

  it('on update to default, clears every OTHER default', async () => {
    const { prisma, tx } = makePrisma();
    await new GradingScalesService(prisma).update('s1', { isDefault: true });
    expect(tx.gradingScale.updateMany).toHaveBeenCalledWith({
      where: { isDefault: true, NOT: { id: 's1' } },
      data: { isDefault: false },
    });
    expect(tx.gradingRule.deleteMany).not.toHaveBeenCalled();
  });

  it('replaces rules wholesale on update and rejects invalid rule sets before writing', async () => {
    const { prisma, tx, raw } = makePrisma();
    const svc = new GradingScalesService(prisma);
    await svc.update('s1', { rules });
    expect(tx.gradingRule.deleteMany).toHaveBeenCalledWith({ where: { scaleId: 's1' } });

    raw.$transaction.mockClear();
    await expect(
      svc.update('s1', { rules: [{ grade: 'A', minMark: 50, maxMark: 100, isPass: true }] }),
    ).rejects.toThrow(BadRequestException);
    expect(raw.$transaction).not.toHaveBeenCalled();
  });
});
