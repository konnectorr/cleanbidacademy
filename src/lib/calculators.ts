export type Money = number;

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function assertPositive(name: string, value: number): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non-negative number`);
  }
}

/** Residential / small-job price from time, labor, supplies, and target margin. */
export function cleaningPrice(input: {
  hours: number;
  hourlyLabor: number;
  supplies: number;
  overheadPercent: number;
  marginPercent: number;
}): {
  labor: number;
  overhead: number;
  cost: number;
  price: number;
  profit: number;
  markupPercent: number;
} {
  assertPositive("hours", input.hours);
  assertPositive("hourlyLabor", input.hourlyLabor);
  assertPositive("supplies", input.supplies);
  if (input.marginPercent >= 100) throw new Error("margin must be below 100%");
  const labor = input.hours * input.hourlyLabor;
  const direct = labor + input.supplies;
  const overhead = direct * (input.overheadPercent / 100);
  const cost = direct + overhead;
  const price = cost / (1 - input.marginPercent / 100);
  const profit = price - cost;
  const markupPercent = cost === 0 ? 0 : (profit / cost) * 100;
  return {
    labor: roundMoney(labor),
    overhead: roundMoney(overhead),
    cost: roundMoney(cost),
    price: roundMoney(price),
    profit: roundMoney(profit),
    markupPercent: roundMoney(markupPercent),
  };
}

export function startupCost(items: { name: string; amount: number }[]): {
  total: number;
  items: { name: string; amount: number }[];
} {
  const cleaned = items.map((item) => {
    assertPositive(item.name, item.amount);
    return { name: item.name, amount: roundMoney(item.amount) };
  });
  const total = roundMoney(cleaned.reduce((sum, item) => sum + item.amount, 0));
  return { total, items: cleaned };
}

export function earnings(input: {
  jobsPerWeek: number;
  averageTicket: number;
  weeksPerYear: number;
  costPercent: number;
}): { weeklyRevenue: number; annualRevenue: number; annualCost: number; annualProfit: number } {
  assertPositive("jobsPerWeek", input.jobsPerWeek);
  assertPositive("averageTicket", input.averageTicket);
  assertPositive("weeksPerYear", input.weeksPerYear);
  const weeklyRevenue = input.jobsPerWeek * input.averageTicket;
  const annualRevenue = weeklyRevenue * input.weeksPerYear;
  const annualCost = annualRevenue * (input.costPercent / 100);
  return {
    weeklyRevenue: roundMoney(weeklyRevenue),
    annualRevenue: roundMoney(annualRevenue),
    annualCost: roundMoney(annualCost),
    annualProfit: roundMoney(annualRevenue - annualCost),
  };
}

export function profitMargin(input: { price: number; cost: number }): {
  profit: number;
  marginPercent: number;
  markupPercent: number;
} {
  assertPositive("price", input.price);
  assertPositive("cost", input.cost);
  if (input.price === 0) throw new Error("price must be greater than zero");
  const profit = input.price - input.cost;
  return {
    profit: roundMoney(profit),
    marginPercent: roundMoney((profit / input.price) * 100),
    markupPercent: roundMoney(input.cost === 0 ? 0 : (profit / input.cost) * 100),
  };
}

export function priceFromMargin(cost: number, marginPercent: number): number {
  if (marginPercent >= 100) throw new Error("margin must be below 100%");
  return roundMoney(cost / (1 - marginPercent / 100));
}

export function priceFromMarkup(cost: number, markupPercent: number): number {
  return roundMoney(cost * (1 + markupPercent / 100));
}

export function employeeCost(input: {
  hourlyWage: number;
  hoursPerWeek: number;
  payrollTaxPercent: number;
  benefitsMonthly: number;
  workersCompPercent: number;
}): { weeklyWage: number; burden: number; weeklyCost: number; monthlyCost: number; annualCost: number } {
  assertPositive("hourlyWage", input.hourlyWage);
  assertPositive("hoursPerWeek", input.hoursPerWeek);
  const weeklyWage = input.hourlyWage * input.hoursPerWeek;
  const tax = weeklyWage * (input.payrollTaxPercent / 100);
  const comp = weeklyWage * (input.workersCompPercent / 100);
  const benefitsWeekly = input.benefitsMonthly / 4.333;
  const weeklyCost = weeklyWage + tax + comp + benefitsWeekly;
  return {
    weeklyWage: roundMoney(weeklyWage),
    burden: roundMoney(tax + comp + benefitsWeekly),
    weeklyCost: roundMoney(weeklyCost),
    monthlyCost: roundMoney(weeklyCost * 4.333),
    annualCost: roundMoney(weeklyCost * 52),
  };
}

export function cleaningTime(input: {
  cleanableSqFt: number;
  productionRateSqFtPerHour: number;
  crewSize: number;
}): { laborHours: number; durationHours: number } {
  if (input.productionRateSqFtPerHour <= 0) throw new Error("production rate must be greater than zero");
  if (input.crewSize <= 0) throw new Error("crew size must be greater than zero");
  assertPositive("cleanableSqFt", input.cleanableSqFt);
  const laborHours = input.cleanableSqFt / input.productionRateSqFtPerHour;
  return {
    laborHours: roundMoney(laborHours),
    durationHours: roundMoney(laborHours / input.crewSize),
  };
}

export type BidPricingMode = "margin" | "markup";

export type CommercialBidInput = {
  propertyType: string;
  cleanableSqFt: number;
  productionRateSqFtPerHour: number;
  visitsPerMonth: number;
  crewSize: number;
  laborRate: number;
  payrollBurdenPercent: number;
  equipmentPerVisit: number;
  consumablesPerVisit: number;
  transportPerVisit: number;
  insuranceMonthly: number;
  overheadPercent: number;
  pricingMode: BidPricingMode;
  desiredPercent: number;
};

export type CommercialBidResult = {
  laborHoursPerVisit: number;
  durationHoursPerVisit: number;
  laborCostPerVisit: number;
  directCostPerVisit: number;
  monthlyDirectCost: number;
  overheadMonthly: number;
  monthlyCost: number;
  recommendedMonthlyBid: number;
  annualContractValue: number;
  breakEvenMonthly: number;
  operatingProfitMonthly: number;
  operatingMarginPercent: number;
  markupPercent: number;
  pricingMode: BidPricingMode;
  desiredPercent: number;
};

/**
 * Flagship commercial bid math.
 * Labor hours are person-hours: cleanable sq ft / production rate.
 * Crew size changes visit duration, not total labor hours.
 * Margin: price = cost / (1 - margin). Markup: price = cost * (1 + markup).
 */
export function commercialBid(input: CommercialBidInput): CommercialBidResult {
  if (input.productionRateSqFtPerHour <= 0) throw new Error("production rate must be greater than zero");
  if (input.crewSize <= 0) throw new Error("crew size must be greater than zero");
  if (input.visitsPerMonth <= 0) throw new Error("visits per month must be greater than zero");
  if (input.pricingMode === "margin" && input.desiredPercent >= 100) {
    throw new Error("desired margin must be below 100%");
  }
  const laborHoursPerVisit = input.cleanableSqFt / input.productionRateSqFtPerHour;
  const durationHoursPerVisit = laborHoursPerVisit / input.crewSize;
  const laborCostPerVisit =
    laborHoursPerVisit * input.laborRate * (1 + input.payrollBurdenPercent / 100);
  const directCostPerVisit =
    laborCostPerVisit + input.equipmentPerVisit + input.consumablesPerVisit + input.transportPerVisit;
  const monthlyDirectCost = directCostPerVisit * input.visitsPerMonth + input.insuranceMonthly;
  const overheadMonthly = monthlyDirectCost * (input.overheadPercent / 100);
  const monthlyCost = monthlyDirectCost + overheadMonthly;
  const recommendedMonthlyBid =
    input.pricingMode === "margin"
      ? monthlyCost / (1 - input.desiredPercent / 100)
      : monthlyCost * (1 + input.desiredPercent / 100);
  const operatingProfitMonthly = recommendedMonthlyBid - monthlyCost;
  return {
    laborHoursPerVisit: roundMoney(laborHoursPerVisit),
    durationHoursPerVisit: roundMoney(durationHoursPerVisit),
    laborCostPerVisit: roundMoney(laborCostPerVisit),
    directCostPerVisit: roundMoney(directCostPerVisit),
    monthlyDirectCost: roundMoney(monthlyDirectCost),
    overheadMonthly: roundMoney(overheadMonthly),
    monthlyCost: roundMoney(monthlyCost),
    recommendedMonthlyBid: roundMoney(recommendedMonthlyBid),
    annualContractValue: roundMoney(recommendedMonthlyBid * 12),
    breakEvenMonthly: roundMoney(monthlyCost),
    operatingProfitMonthly: roundMoney(operatingProfitMonthly),
    operatingMarginPercent: roundMoney(
      recommendedMonthlyBid === 0 ? 0 : (operatingProfitMonthly / recommendedMonthlyBid) * 100,
    ),
    markupPercent: roundMoney(monthlyCost === 0 ? 0 : (operatingProfitMonthly / monthlyCost) * 100),
    pricingMode: input.pricingMode,
    desiredPercent: input.desiredPercent,
  };
}

const NAME_PREFIX = ["Northline", "Brightwell", "Harbor", "Summit", "Cedar", "Lumen", "Oak &", "True"];
const NAME_CORE = ["Clean", "Care", "Facility", "Janitorial", "Shine", "Keep", "Works", "Standard"];
const NAME_SUFFIX = ["Co.", "Services", "Group", "Partners", "Studio", "Collective"];

export function generateBusinessNames(seed: string, count = 8): string[] {
  const base = seed.trim() || "clean";
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
  const names: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = NAME_PREFIX[(hash + i * 3) % NAME_PREFIX.length];
    const b = NAME_CORE[(hash + i * 5) % NAME_CORE.length];
    const c = NAME_SUFFIX[(hash + i * 7) % NAME_SUFFIX.length];
    names.push(`${a} ${b} ${c}`);
  }
  return [...new Set(names)];
}
