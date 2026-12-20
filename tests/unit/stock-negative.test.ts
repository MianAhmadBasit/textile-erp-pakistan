import { describe, expect, it } from "vitest";

function wouldGoNegative(current: number, signedQty: number, allowNegative: boolean) {
  const next = current + signedQty;
  if (next < 0 && !allowNegative) {
    return { ok: false as const, error: "Negative stock is blocked" };
  }
  return { ok: true as const, balance: next };
}

describe("negative stock guard", () => {
  it("blocks negative when not allowed", () => {
    const result = wouldGoNegative(5, -6, false);
    expect(result.ok).toBe(false);
  });

  it("allows when configured", () => {
    const result = wouldGoNegative(5, -6, true);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.balance).toBe(-1);
  });
});
