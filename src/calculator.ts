import { JURISDICTION_RULES } from "./jurisdictions/rules";
import { formatCurrency, roundToTwoDecimals } from "./money";
import { validateFeeInput } from "./validation";
import type { FeeCalculationResult, FeeInput, FeeLine } from "./types";

const POWER_OF_ATTORNEY_FEE = 50;
const DISCOUNTED_APPLICANT_TYPES: ReadonlySet<FeeInput["applicantType"]> = new Set([
  "individual",
  "smallEntity",
]);
const ATTORNEY_DISCOUNT_RATE = 0.25;

export function calculateFees(input: FeeInput): FeeCalculationResult {
  validateFeeInput(input);

  const rule = JURISDICTION_RULES[input.jurisdiction];
  const breakdown: FeeLine[] = [];
  let subtotal = 0;

  const governmentFee = rule.calculateGovernmentFee(input);
  breakdown.push(governmentFee);
  subtotal += governmentFee.amount;

  const attorneyFee = calculateAttorneyFee(rule.attorneyFee, input.applicantType);
  breakdown.push({ name: "Attorney fee", amount: attorneyFee });
  subtotal += attorneyFee;

  if (input.searchReport === true) {
    breakdown.push({ name: "Search report", amount: rule.searchReportFee });
    subtotal += rule.searchReportFee;
  }

  if (input.powerOfAttorney) {
    breakdown.push({ name: "Power of attorney filing", amount: POWER_OF_ATTORNEY_FEE });
    subtotal += POWER_OF_ATTORNEY_FEE;
  }

  const tax = subtotal * rule.taxRate;
  const total = subtotal + tax;

  if (tax > 0) {
    breakdown.push({ name: "Tax", amount: tax });
  }

  return {
    total: roundToTwoDecimals(total),
    currency: rule.currency,
    breakdown,
    formatted: formatCurrency(total, rule.currency),
  };
}

function calculateAttorneyFee(baseFee: number, applicantType: FeeInput["applicantType"]): number {
  if (!DISCOUNTED_APPLICANT_TYPES.has(applicantType)) {
    return baseFee;
  }

  return baseFee * (1 - ATTORNEY_DISCOUNT_RATE);
}
