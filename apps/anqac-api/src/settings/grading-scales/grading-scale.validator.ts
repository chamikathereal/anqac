export interface GradingRuleInput {
  grade: string;
  minMark: number;
  maxMark: number;
}

export const MIN_MARK = 0;
export const MAX_MARK = 100;

/**
 * Spec 02 rules + full-coverage decision. Returns every violation (empty = valid).
 * - 0 ≤ minMark ≤ maxMark ≤ 100 per rule
 * - unique grade labels within a scale
 * - ranges (inclusive integers) must not overlap
 * - ranges must cover 0..100 with no gaps, so every valid mark gets a grade
 */
export function validateGradingRules(rules: GradingRuleInput[]): string[] {
  const errors: string[] = [];
  if (rules.length === 0) return ['A grading scale must have at least one rule'];

  for (const r of rules) {
    if (r.minMark < MIN_MARK || r.maxMark > MAX_MARK || r.minMark > r.maxMark) {
      errors.push(
        `Grade ${r.grade}: range ${r.minMark}–${r.maxMark} is invalid (need ${MIN_MARK} ≤ min ≤ max ≤ ${MAX_MARK})`,
      );
    }
  }

  const seen = new Set<string>();
  for (const r of rules) {
    const key = r.grade.trim().toUpperCase();
    if (seen.has(key)) errors.push(`Duplicate grade "${key}"`);
    seen.add(key);
  }

  // Range/coverage checks only make sense once each range is individually valid.
  if (errors.length > 0) return errors;

  const sorted = [...rules].sort((a, b) => a.minMark - b.minMark || a.maxMark - b.maxMark);
  if (sorted[0].minMark !== MIN_MARK) {
    errors.push(`Marks ${MIN_MARK}–${sorted[0].minMark - 1} are not covered by any grade`);
  }
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1];
    const cur = sorted[i];
    if (cur.minMark <= prev.maxMark) {
      errors.push(
        `Grade ${prev.grade} (${prev.minMark}–${prev.maxMark}) overlaps grade ${cur.grade} (${cur.minMark}–${cur.maxMark})`,
      );
    } else if (cur.minMark > prev.maxMark + 1) {
      errors.push(
        `Marks ${prev.maxMark + 1}–${cur.minMark - 1} are not covered by any grade (between ${prev.grade} and ${cur.grade})`,
      );
    }
  }
  const last = sorted.reduce((a, b) => (b.maxMark > a.maxMark ? b : a));
  if (last.maxMark !== MAX_MARK) {
    errors.push(`Marks ${last.maxMark + 1}–${MAX_MARK} are not covered by any grade`);
  }

  return errors;
}
