import { describe, expect, it } from "vitest";

function isBalanced(lines: Array<{ debit: number; credit: number }>): boolean {
  const debit = lines.reduce((sum, line) => sum + line.debit, 0);
  const credit = lines.reduce((sum, line) => sum + line.credit, 0);
  return Number(debit.toFixed(2)) === Number(credit.toFixed(2));
}

describe("journal balance rule", () => {
  it("accepts balanced lines", () => {
    expect(
      isBalanced([
        { debit: 1000, credit: 0 },
        { debit: 0, credit: 1000 },
      ]),
    ).toBe(true);
  });

  it("rejects unbalanced lines", () => {
    expect(
      isBalanced([
        { debit: 1000, credit: 0 },
        { debit: 0, credit: 900 },
      ]),
    ).toBe(false);
  });
});
