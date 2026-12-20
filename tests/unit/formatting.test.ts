import { describe, expect, it } from "vitest";
import { formatPkr, formatQuantity } from "@/lib/formatting/pkr";
import { buildExportBanner, toCsv } from "@/lib/reports/export-meta";
import { canAccessModule } from "@/lib/permissions/modules";

describe("formatPkr", () => {
  it("formats PKR with Rs. style", () => {
    const result = formatPkr(125000);
    expect(result).toContain("125,000.00");
    expect(result.startsWith("Rs.") || result.includes("Rs.")).toBe(true);
  });

  it("formats exact Rs. output including negatives", () => {
    expect(formatPkr(125000)).toBe("Rs. 125,000.00");
    expect(formatPkr("-1500.5")).toBe("-Rs. 1,500.50");
  });
});

describe("formatQuantity", () => {
  it("respects decimal places", () => {
    expect(formatQuantity(12.5, 3)).toContain("12.5");
  });
});

describe("permissions", () => {
  it("allows sales officer sales module", () => {
    expect(canAccessModule("sales_officer", "sales")).toBe(true);
    expect(canAccessModule("sales_officer", "accounts")).toBe(false);
  });
});

describe("report export helpers", () => {
  it("builds banner lines", () => {
    const lines = buildExportBanner({
      companyName: "Demo Mills",
      reportTitle: "Trial balance",
      generatedAt: "13 Mar 2026, 16:00",
      timezone: "Asia/Karachi",
      filters: { From: "2025-07-01", To: "2026-03-13" },
    });
    expect(lines[0]).toBe("Demo Mills");
    expect(lines[1]).toBe("Trial balance");
    expect(lines[3]).toContain("From: 2025-07-01");
  });

  it("escapes csv values", () => {
    const csv = toCsv(["Name", "Amount"], [["Yarn, 20s", 100]]);
    expect(csv).toContain('"Yarn, 20s"');
  });
});
