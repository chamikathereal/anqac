import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import type {
  CreateGradingScaleDto,
  GradingRuleDto,
  UpdateGradingScaleDto,
} from './dto/grading-scale.dto.js';
import { validateGradingRules } from './grading-scale.validator.js';

const INCLUDE_RULES = {
  rules: { orderBy: [{ sortOrder: 'asc' as const }, { minMark: 'asc' as const }] },
};

const toRuleRows = (rules: GradingRuleDto[]) =>
  rules.map((r, idx) => ({
    grade: r.grade,
    minMark: r.minMark,
    maxMark: r.maxMark,
    isPass: r.isPass,
    sortOrder: r.sortOrder ?? idx,
  }));

@Injectable()
export class GradingScalesService {
  constructor(private readonly prisma: GlobalPrismaService) {}

  findAll() {
    return this.prisma.gradingScale.findMany({
      include: INCLUDE_RULES,
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: string) {
    const scale = await this.prisma.gradingScale.findUnique({
      where: { id },
      include: INCLUDE_RULES,
    });
    if (!scale) throw new NotFoundException('Grading scale not found');
    return scale;
  }

  async create(dto: CreateGradingScaleDto) {
    GradingScalesService.assertValid(dto.rules);
    return this.prisma.$transaction(async (tx) => {
      if (dto.isDefault) {
        // Only one default scale at a time.
        await tx.gradingScale.updateMany({ where: { isDefault: true }, data: { isDefault: false } });
      }
      return tx.gradingScale.create({
        data: {
          name: dto.name,
          isDefault: dto.isDefault,
          rules: { create: toRuleRows(dto.rules) },
        },
        include: INCLUDE_RULES,
      });
    });
  }

  async update(id: string, dto: UpdateGradingScaleDto) {
    await this.findOne(id); // 404 before validating
    if (dto.rules) GradingScalesService.assertValid(dto.rules);

    return this.prisma.$transaction(async (tx) => {
      if (dto.isDefault === true) {
        await tx.gradingScale.updateMany({
          where: { isDefault: true, NOT: { id } },
          data: { isDefault: false },
        });
      }
      if (dto.rules) {
        await tx.gradingRule.deleteMany({ where: { scaleId: id } });
      }
      return tx.gradingScale.update({
        where: { id },
        data: {
          name: dto.name,
          isDefault: dto.isDefault,
          ...(dto.rules ? { rules: { create: toRuleRows(dto.rules) } } : {}),
        },
        include: INCLUDE_RULES,
      });
    });
  }

  /** Hard delete (rules cascade). Safe: batches keep locked JSON snapshots. Deleting the default leaves none. */
  async remove(id: string): Promise<void> {
    await this.prisma.gradingScale.delete({ where: { id } }); // P2025 → 404 via filter
  }

  static assertValid(rules: GradingRuleDto[]): void {
    const errors = validateGradingRules(rules);
    if (errors.length > 0) {
      throw new BadRequestException({ message: errors, error: 'Bad Request', statusCode: 400 });
    }
  }
}
