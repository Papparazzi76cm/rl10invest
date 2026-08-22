export const INVESTMENT_PRICE = 1_800_000;
export const PENTHOUSE_COUNT = 6;
export const PARKING_COUNT = 11;
export const STORAGE_COUNT = 6;
export const PROPERTY_ASSET_COUNT = PENTHOUSE_COUNT + PARKING_COUNT + STORAGE_COUNT;

export interface InvestmentScenario {
  nightlyRate: number;
  occupancy: number;
  operatingCosts: number;
  parkingIncome: number;
  acquisitionCosts: number;
  targetYield: number;
}

export function calculateInvestmentScenario(scenario: InvestmentScenario) {
  const occupiedNights = PENTHOUSE_COUNT * 365 * (scenario.occupancy / 100);
  const accommodationRevenue = occupiedNights * scenario.nightlyRate;
  const grossRevenue = accommodationRevenue + scenario.parkingIncome;
  const operatingExpenses = grossRevenue * (scenario.operatingCosts / 100);
  const operatingResult = grossRevenue - operatingExpenses;
  const acquisitionExpenses = INVESTMENT_PRICE * (scenario.acquisitionCosts / 100);
  const totalInvestment = INVESTMENT_PRICE + acquisitionExpenses;
  const yieldOnPrice = (operatingResult / INVESTMENT_PRICE) * 100;
  const yieldOnTotalInvestment = (operatingResult / totalInvestment) * 100;
  const targetAnnualResult = totalInvestment * (scenario.targetYield / 100);

  return {
    occupiedNights,
    accommodationRevenue,
    grossRevenue,
    operatingExpenses,
    operatingResult,
    acquisitionExpenses,
    totalInvestment,
    yieldOnPrice,
    yieldOnTotalInvestment,
    targetAnnualResult,
    targetMonthlyPerPenthouse: targetAnnualResult / PENTHOUSE_COUNT / 12,
    differenceToTarget: operatingResult - targetAnnualResult,
  };
}
