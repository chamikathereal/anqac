import { validateGradingRules, type GradingRuleInput } from './grading-scale.validator.js';

const r = (grade: string, minMark: number, maxMark: number): GradingRuleInput => ({
  grade,
  minMark,
  maxMark,
});
const valid = [r('A', 75, 100), r('B', 65, 74), r('C', 50, 64), r('F', 0, 49)];

describe('validateGradingRules', () => {
  it('accepts a full, non-overlapping A/B/C/F scale in any order', () => {
    expect(validateGradingRules(valid)).toEqual([]);
  });

  it('accepts a single rule covering 0..100', () => {
    expect(validateGradingRules([r('P', 0, 100)])).toEqual([]);
  });

  it('rejects overlapping ranges', () => {
    const errors = validateGradingRules([r('A', 70, 100), r('B', 50, 74), r('F', 0, 49)]);
    expect(errors).toEqual([expect.stringMatching(/B \(50–74\) overlaps grade A \(70–100\)/)]);
  });

  it('rejects a gap in the middle', () => {
    const errors = validateGradingRules([r('A', 50, 100), r('F', 0, 44)]);
    expect(errors).toEqual([expect.stringMatching(/Marks 45–49 are not covered/)]);
  });

  it('rejects not starting at 0', () => {
    expect(validateGradingRules([r('A', 50, 100), r('F', 1, 49)])).toEqual([
      expect.stringMatching(/Marks 0–0 are not covered/),
    ]);
  });

  it('rejects not ending at 100', () => {
    expect(validateGradingRules([r('A', 50, 99), r('F', 0, 49)])).toEqual([
      expect.stringMatching(/Marks 100–100 are not covered/),
    ]);
  });

  it.each([
    [r('A', 80, 70)],
    [r('A', -1, 50)],
    [r('A', 50, 101)],
  ])('rejects an invalid individual range %j', (rule) => {
    expect(validateGradingRules([rule]).join()).toMatch(/is invalid/);
  });

  it('rejects duplicate grades (case-insensitive)', () => {
    expect(validateGradingRules([r('A', 50, 100), r('a', 0, 49)]).join()).toMatch(/Duplicate grade "A"/);
  });

  it('rejects an empty rule set', () => {
    expect(validateGradingRules([])).toEqual(['A grading scale must have at least one rule']);
  });
});
