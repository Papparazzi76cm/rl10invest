import { describe, expect, it } from "vitest";
import {
  INVESTMENT_PRICE,
  PROPERTY_ASSET_COUNT,
  calculateInvestmentScenario,
} from "@/components/landing/investmentMath";

describe("Los Patos investment calculator", () => {
  it("preserves the confirmed package price and asset count", () => {
    expect(INVESTMENT_PRICE).toBe(1_800_000);
    expect(PROPERTY_ASSET_COUNT).toBe(23);
  });

  it("calculates annual operating results without presenting them as actual income", () => {
    const result = calculateInvestmentScenario({
      nightlyRate: 120,
      occupancy: 60,
      operatingCosts: 35,
      parkingIncome: 0,
      acquisitionCosts: 0,
      targetYield: 6,
    });

    expect(result.grossRevenue).toBe(157_680);
    expect(result.operatingExpenses).toBe(55_188);
    expect(result.operatingResult).toBe(102_492);
    expect(result.targetAnnualResult).toBe(108_000);
    expect(result.targetMonthlyPerPenthouse).toBe(1_500);
  });

  it("includes optional acquisition costs in the total-investment return", () => {
    const result = calculateInvestmentScenario({
      nightlyRate: 120,
      occupancy: 60,
      operatingCosts: 35,
      parkingIncome: 0,
      acquisitionCosts: 10,
      targetYield: 5,
    });

    expect(result.totalInvestment).toBe(1_980_000);
    expect(result.targetAnnualResult).toBe(99_000);
    expect(result.yieldOnTotalInvestment).toBeLessThan(result.yieldOnPrice);
  });
});
