import { describe, expect, it } from "vitest";
import {
  cleaningPrice,
  commercialBid,
  priceFromMargin,
  priceFromMarkup,
  profitMargin,
} from "../src/lib/calculators";

describe("profit margin vs markup", () => {
  it("treats margin and markup as different prices", () => {
    expect(priceFromMargin(100, 20)).toBe(125);
    expect(priceFromMarkup(100, 20)).toBe(120);
    const result = profitMargin({ price: 125, cost: 100 });
    expect(result.marginPercent).toBe(20);
    expect(result.markupPercent).toBe(25);
  });
});

describe("cleaning price", () => {
  it("builds a price from cost and margin", () => {
    const result = cleaningPrice({
      hours: 2,
      hourlyLabor: 20,
      supplies: 10,
      overheadPercent: 0,
      marginPercent: 20,
    });
    expect(result.cost).toBe(50);
    expect(result.price).toBe(62.5);
  });
});

describe("commercial bid calculator", () => {
  const base = {
    propertyType: "Office",
    cleanableSqFt: 12000,
    productionRateSqFtPerHour: 3000,
    visitsPerMonth: 20,
    crewSize: 2,
    laborRate: 18,
    payrollBurdenPercent: 22,
    equipmentPerVisit: 8,
    consumablesPerVisit: 14,
    transportPerVisit: 12,
    insuranceMonthly: 180,
    overheadPercent: 12,
    desiredPercent: 20,
  };

  it("computes labor hours from area and production rate", () => {
    const result = commercialBid({ ...base, pricingMode: "margin" });
    expect(result.laborHoursPerVisit).toBe(4);
    expect(result.durationHoursPerVisit).toBe(2);
  });

  it("prices a 20% margin higher than a 20% markup", () => {
    const margin = commercialBid({ ...base, pricingMode: "margin" });
    const markup = commercialBid({ ...base, pricingMode: "markup" });
    expect(margin.recommendedMonthlyBid).toBeGreaterThan(markup.recommendedMonthlyBid);
    expect(margin.operatingMarginPercent).toBeCloseTo(20, 1);
    expect(markup.markupPercent).toBeCloseTo(20, 1);
    expect(margin.annualContractValue).toBeCloseTo(margin.recommendedMonthlyBid * 12, 1);
    expect(margin.breakEvenMonthly).toBe(margin.monthlyCost);
    expect(margin.operatingProfitMonthly).toBeCloseTo(margin.recommendedMonthlyBid - margin.monthlyCost, 1);
  });
});
