import { ValidationError } from "./errors";
import { SUPPORTED_JURISDICTIONS, type FeeInput } from "./types";

const FILING_TYPES = ["standard", "expedited"] as const;
const APPLICANT_TYPES = ["individual", "smallEntity", "company"] as const;

export function validateFeeInput(input: FeeInput): void {
  if (!input) {
    throw new ValidationError("Fee input is required.");
  }

  if (!SUPPORTED_JURISDICTIONS.includes(input.jurisdiction)) {
    throw new ValidationError(`Unsupported jurisdiction: ${input.jurisdiction}`);
  }

  if (!FILING_TYPES.includes(input.filingType)) {
    throw new ValidationError(`Unsupported filing type: ${input.filingType}`);
  }

  if (!APPLICANT_TYPES.includes(input.applicantType)) {
    throw new ValidationError(`Unsupported applicant type: ${input.applicantType}`);
  }

  if (!Array.isArray(input.classes) || input.classes.length === 0) {
    throw new ValidationError("At least one class is required.");
  }
}
