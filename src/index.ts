import { calculateFees } from "./calculator";
import { formatCurrency, toUsd } from "./money";
import type { FeeInput, FeeQuote } from "./types";

export { calculateFees, calculateFees as calc } from "./calculator";
export { FeeCalculationError, ValidationError } from "./errors";
export { formatCurrency, roundToTwoDecimals, toUsd } from "./money";
export { validateFeeInput } from "./validation";
export * from "./types";

export function quote(input: FeeInput): FeeQuote {
  const result = calculateFees(input);

  return {
    ...result,
    usdEquivalent: toUsd(result.total, result.currency),
    displayLines: result.breakdown.map(
      (line) => `${line.name}: ${formatCurrency(line.amount, result.currency)}`,
    ),
  };
}

// Deprecated: use quote() instead. Kept for backward compatibility.
export function computeFees(input: FeeInput): FeeQuote {
  return quote(input);
}
