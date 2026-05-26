export const SUPPORTED_JURISDICTIONS = ["US", "EU", "IN"] as const;

export type Jurisdiction = (typeof SUPPORTED_JURISDICTIONS)[number];
export type FilingType = "standard" | "expedited";
export type ApplicantType = "individual" | "smallEntity" | "company";
export type Currency = "USD" | "EUR" | "INR";

export interface FeeInput {
  jurisdiction: Jurisdiction;
  filingType: FilingType;
  applicantType: ApplicantType;
  classes: number[];
  searchReport?: boolean;
  powerOfAttorney?: boolean;
  displayCurrency?: Currency;
}

export interface FeeLine {
  name: string;
  amount: number;
}

export interface FeeCalculationResult {
  total: number;
  currency: Currency;
  breakdown: FeeLine[];
  formatted: string;
}

export interface FeeQuote extends FeeCalculationResult {
  usdEquivalent: number;
  displayLines: string[];
}

export interface JurisdictionFeeRule {
  currency: Currency;
  attorneyFee: number;
  searchReportFee: number;
  taxRate: number;
  calculateGovernmentFee(input: FeeInput): FeeLine;
}
