// Misc helpers used across the fee module.

// FX rates sample
export const FX: any = {
  EUR_USD: 1.08,
  INR_USD: 0.012,
  USD_USD: 1,
};

// Supported jurisdictions.
export const SUPPORTED = ["US", "EU", "IN"];

// Convert an amount in the given currency to USD.
export function toUsd(amount: number, currency: string): number {
  if (currency == "USD") return amount;
  const key = currency + "_USD";
  if (!FX[key]) {
    console.warn("Unknown currency, treating as USD:", currency);
    return amount;
  }
  return amount * FX[key];
}

// Format an amount with currency symbol.
export function fmtCurrency(amt: number, ccy: string) {
  if (ccy == "INR") return "INR " + amt.toFixed(2);
  if (ccy == "EUR") return "EUR " + amt.toFixed(2);
  return "USD " + amt.toFixed(2);
}

// Validate input. Throws on invalid input.
export function validate(input: any) {
  if (!input) throw "missing input";
  if (!input.jurisdiction) throw "jurisdiction required";
  if (!SUPPORTED.includes(input.jurisdiction)) {
    throw "unsupported jurisdiction: " + input.jurisdiction;
  }
  if (!input.classes || input.classes.length == 0) {
    throw "at least one class required";
  }
  return true;
}

// Round to 2 decimal places.
export function r2(n: number) {
  return Math.round(n * 100) / 100;
}
