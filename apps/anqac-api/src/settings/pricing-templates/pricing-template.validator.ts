import { Prisma } from '../../generated/prisma-global/index.js';

type DecimalInput = number | string | Prisma.Decimal;

export interface InstallmentInput {
  monthNumber: number;
  amount: DecimalInput;
}

export interface PricingTemplateRulesInput {
  perStudentFee: DecimalInput;
  isInstallment: boolean;
  installments: InstallmentInput[];
}

/**
 * Spec 02 rules. Returns every violation (empty array = valid).
 * - isInstallment = true  → ≥1 installment, monthNumbers exactly 1..N, Σ amount = perStudentFee
 * - isInstallment = false → no installments (lump sum = perStudentFee)
 * Decimal arithmetic avoids float rounding (0.1 + 0.2 problems).
 */
export function validatePricingTemplate(input: PricingTemplateRulesInput): string[] {
  const errors: string[] = [];
  const { installments } = input;

  if (!input.isInstallment) {
    if (installments.length > 0) {
      errors.push('Lump-sum templates (isInstallment = false) must not include installments');
    }
    return errors;
  }

  if (installments.length === 0) {
    return ['Installment templates must include at least one installment'];
  }

  const months = installments.map((i) => i.monthNumber);
  const duplicates = [...new Set(months.filter((m, idx) => months.indexOf(m) !== idx))];
  if (duplicates.length > 0) {
    errors.push(`Duplicate installment monthNumber(s): ${duplicates.join(', ')}`);
  }
  const expected = Array.from({ length: installments.length }, (_, i) => i + 1);
  const sorted = [...new Set(months)].sort((a, b) => a - b);
  if (duplicates.length === 0 && sorted.some((m, i) => m !== expected[i])) {
    errors.push(
      `Installment monthNumbers must be sequential 1..${installments.length} (got ${sorted.join(', ')})`,
    );
  }

  const fee = new Prisma.Decimal(input.perStudentFee);
  const sum = installments.reduce(
    (acc, i) => acc.plus(new Prisma.Decimal(i.amount)),
    new Prisma.Decimal(0),
  );
  if (!sum.equals(fee)) {
    errors.push(
      `Sum of installment amounts (${sum.toFixed(2)}) must equal perStudentFee (${fee.toFixed(2)})`,
    );
  }

  return errors;
}
