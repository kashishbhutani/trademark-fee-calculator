import type { Currency } from "./types";

const USD_EXCHANGE_RATES: Record<Currency, number> = {
  EUR: 1.08,
  INR: 0.012,
  USD: 1,
};

export function roundToTwoDecimals(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function formatCurrency(amount: number, currency: Currency): string {
  return `${currency} ${amount.toFixed(2)}`;
}

export function toUsd(amount: number, currency: Currency): number {
  return amount * USD_EXCHANGE_RATES[currency];
}
