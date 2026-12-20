import { describe, expect, it } from "vitest";
import { signupSchema } from "@/lib/validations/common";

const valid = {
  fullName: "Ahmed Raza",
  email: "ahmed@example.com",
  password: "strongpass1",
  confirmPassword: "strongpass1",
};

describe("signupSchema", () => {
  it("accepts a valid sign-up", () => {
    expect(signupSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects mismatched passwords on the confirm field", () => {
    const result = signupSchema.safeParse({ ...valid, confirmPassword: "different1" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["confirmPassword"]);
  });

  it("rejects short passwords, bad emails and blank names", () => {
    expect(signupSchema.safeParse({ ...valid, password: "short", confirmPassword: "short" }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, fullName: "  " }).success).toBe(false);
  });
});
