import { describe, expect, it } from "vitest";
import {
  amendmentQuotation,
  completionDays,
  nonPerformanceRefundPercent,
  quotationTotal,
} from "@/lib/site";

describe("Quotation Q91126 rules", () => {
  it("line items add up to the quoted total of AED 21,775", () => {
    expect(quotationTotal(amendmentQuotation.items)).toBe(21775);
    expect(amendmentQuotation.total).toBe(21775);
  });

  it("charges AED 7,500 license cost and AED 2,000 service charges", () => {
    const price = (d: string) => amendmentQuotation.items.find((i) => i.description === d)?.price;
    expect(price("License Cost")).toBe(7500);
    expect(price("Service Charges")).toBe(2000);
  });

  it("completes transactions in 15 working days", () => {
    expect(completionDays).toBe(15);
  });

  it("refunds 80% on non-performance", () => {
    expect(nonPerformanceRefundPercent).toBe(80);
  });
});
