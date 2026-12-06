import { validatePricingTemplate } from './pricing-template.validator.js';

const inst = (...amounts: number[]) => amounts.map((amount, i) => ({ monthNumber: i + 1, amount }));

describe('validatePricingTemplate', () => {
  it('accepts installments that sum exactly, including cents', () => {
    expect(
      validatePricingTemplate({
        perStudentFee: 1000,
        isInstallment: true,
        installments: inst(333.33, 333.33, 333.34),
      }),
    ).toEqual([]);
  });

  it('is not fooled by float rounding (0.1 + 0.2 = 0.3)', () => {
    expect(
      validatePricingTemplate({ perStudentFee: 0.3, isInstallment: true, installments: inst(0.1, 0.2) }),
    ).toEqual([]);
  });

  it('accepts months in any order as long as they are 1..N', () => {
    expect(
      validatePricingTemplate({
        perStudentFee: 300,
        isInstallment: true,
        installments: [
          { monthNumber: 3, amount: 100 },
          { monthNumber: 1, amount: 100 },
          { monthNumber: 2, amount: 100 },
        ],
      }),
    ).toEqual([]);
  });

  it('rejects a sum mismatch', () => {
    const errors = validatePricingTemplate({
      perStudentFee: 1000,
      isInstallment: true,
      installments: inst(400, 300, 200),
    });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toMatch(/900\.00.*1000\.00/);
  });

  it('rejects duplicate month numbers', () => {
    const errors = validatePricingTemplate({
      perStudentFee: 200,
      isInstallment: true,
      installments: [
        { monthNumber: 1, amount: 100 },
        { monthNumber: 1, amount: 100 },
      ],
    });
    expect(errors.join()).toMatch(/Duplicate installment monthNumber/);
  });

  it.each([
    [[1, 3]],
    [[2, 3]],
  ])('rejects non-sequential months %j', (months) => {
    const errors = validatePricingTemplate({
      perStudentFee: 200,
      isInstallment: true,
      installments: months.map((monthNumber) => ({ monthNumber, amount: 100 })),
    });
    expect(errors.join()).toMatch(/sequential 1\.\.2/);
  });

  it('requires at least one installment when isInstallment = true', () => {
    expect(
      validatePricingTemplate({ perStudentFee: 100, isInstallment: true, installments: [] }),
    ).toEqual(['Installment templates must include at least one installment']);
  });

  it('accepts a lump-sum template with no installments', () => {
    expect(
      validatePricingTemplate({ perStudentFee: 100, isInstallment: false, installments: [] }),
    ).toEqual([]);
  });

  it('rejects installments on a lump-sum template', () => {
    expect(
      validatePricingTemplate({ perStudentFee: 100, isInstallment: false, installments: inst(100) }),
    ).toEqual(['Lump-sum templates (isInstallment = false) must not include installments']);
  });
});
