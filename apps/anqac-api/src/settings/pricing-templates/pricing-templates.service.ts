import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { GlobalPrismaService } from '../../prisma/global-prisma.service.js';
import type {
  CreatePricingTemplateDto,
  InstallmentDto,
  ListPricingTemplatesQueryDto,
  UpdatePricingTemplateDto,
} from './dto/pricing-template.dto.js';
import {
  validatePricingTemplate,
  type PricingTemplateRulesInput,
} from './pricing-template.validator.js';

const INCLUDE_INSTALLMENTS = {
  installments: { orderBy: { monthNumber: 'asc' as const } },
};

const toInstallmentRows = (installments: InstallmentDto[]) =>
  installments.map((i) => ({ monthNumber: i.monthNumber, amount: i.amount, label: i.label ?? null }));

@Injectable()
export class PricingTemplatesService {
  constructor(private readonly prisma: GlobalPrismaService) {}

  findAll(query: ListPricingTemplatesQueryDto) {
    return this.prisma.pricingTemplate.findMany({
      where: query.isActive === undefined ? {} : { isActive: query.isActive },
      include: INCLUDE_INSTALLMENTS,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const template = await this.prisma.pricingTemplate.findUnique({
      where: { id },
      include: INCLUDE_INSTALLMENTS,
    });
    if (!template) throw new NotFoundException('Pricing template not found');
    return template;
  }

  async create(dto: CreatePricingTemplateDto) {
    PricingTemplatesService.assertValid({
      perStudentFee: dto.perStudentFee,
      isInstallment: dto.isInstallment,
      installments: dto.installments,
    });
    // Nested create runs as a single atomic statement batch.
    return this.prisma.pricingTemplate.create({
      data: {
        name: dto.name,
        currency: dto.currency,
        perStudentFee: dto.perStudentFee,
        isInstallment: dto.isInstallment,
        description: dto.description ?? null,
        installments: { create: toInstallmentRows(dto.installments) },
      },
      include: INCLUDE_INSTALLMENTS,
    });
  }

  async update(id: string, dto: UpdatePricingTemplateDto) {
    const existing = await this.findOne(id);

    // Validate the template as it will look AFTER the patch.
    PricingTemplatesService.assertValid({
      perStudentFee: dto.perStudentFee ?? existing.perStudentFee,
      isInstallment: dto.isInstallment ?? existing.isInstallment,
      installments: dto.installments ?? existing.installments,
    });

    return this.prisma.$transaction(async (tx) => {
      if (dto.installments) {
        await tx.pricingInstallment.deleteMany({ where: { templateId: id } });
      }
      return tx.pricingTemplate.update({
        where: { id },
        data: {
          name: dto.name,
          currency: dto.currency,
          perStudentFee: dto.perStudentFee,
          isInstallment: dto.isInstallment,
          description: dto.description,
          isActive: dto.isActive,
          ...(dto.installments
            ? { installments: { create: toInstallmentRows(dto.installments) } }
            : {}),
        },
        include: INCLUDE_INSTALLMENTS,
      });
    });
  }

  /** Hard delete (installments cascade). Safe: batches keep locked JSON snapshots. */
  async remove(id: string): Promise<void> {
    await this.prisma.pricingTemplate.delete({ where: { id } }); // P2025 → 404 via filter
  }

  static assertValid(input: PricingTemplateRulesInput): void {
    const errors = validatePricingTemplate(input);
    if (errors.length > 0) {
      throw new BadRequestException({ message: errors, error: 'Bad Request', statusCode: 400 });
    }
  }
}
