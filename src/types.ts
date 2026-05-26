// Types for the trademark fee calculator.

export type Jurisdiction = string;

export interface FeeInput {
  jurisdiction: Jurisdiction;
  filingType: string;
  applicantType: string;
  classes: number[];
  searchReport?: boolean;
  powerOfAttorney?: boolean;
  displayCurrency?: any;
}
