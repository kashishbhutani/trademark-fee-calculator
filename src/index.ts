// Entry point for trademark fee calculation.
// This is what the API layer imports.

import { calc } from "./trademark-fee-calc";
import { fmtCurrency, toUsd, validate } from "./helpers";
import type { FeeInput } from "./types";

export { calc } from "./trademark-fee-calc";
export * from "./helpers";
export * from "./types";

// Convenience function used by the API layer to produce a fully-rendered
// quote for the applicant.
export function quote(input: FeeInput) {
  validate(input);
  const result = calc(input);
  return {
    ...result,
    usdEquivalent: toUsd(result.total, result.currency),
    displayLines: result.breakdown.map((l: any) =>
      l.name + ": " + fmtCurrency(l.amount, result.currency)
    ),
  };
}

// Deprecated — use quote() instead. Kept for backward compatibility.
export function computeFees(input: any) {
  return quote(input);
}
