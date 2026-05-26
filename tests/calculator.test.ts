import { describe, expect, it } from "vitest";

import { computeFees, quote, ValidationError, type FeeInput } from "../src";

describe("quote", () => {
  it("calculates a US standard quote with optional fees", () => {
    expect(
      quote({
        jurisdiction: "US",
        filingType: "standard",
        applicantType: "company",
        classes: [1, 2],
        searchReport: true,
        powerOfAttorney: true,
      }),
    ).toEqual({
      total: 1450,
      currency: "USD",
      breakdown: [
        { name: "US filing fee", amount: 700 },
        { name: "Attorney fee", amount: 500 },
        { name: "Search report", amount: 200 },
        { name: "Power of attorney filing", amount: 50 },
      ],
      formatted: "USD 1450.00",
      usdEquivalent: 1450,
      displayLines: [
        "US filing fee: USD 700.00",
        "Attorney fee: USD 500.00",
        "Search report: USD 200.00",
        "Power of attorney filing: USD 50.00",
      ],
    });
  });

  it("calculates an EU standard quote with additional class fees and VAT", () => {
    const result = quote({
      jurisdiction: "EU",
      filingType: "standard",
      applicantType: "company",
      classes: [1, 2, 3, 4],
    });
    const { usdEquivalent, ...resultWithoutUsdEquivalent } = result;

    expect(resultWithoutUsdEquivalent).toEqual({
      total: 2238.5,
      currency: "EUR",
      breakdown: [
        { name: "EU filing fee", amount: 1150 },
        { name: "Attorney fee", amount: 700 },
        { name: "Tax", amount: 388.5 },
      ],
      formatted: "EUR 2238.50",
      displayLines: [
        "EU filing fee: EUR 1150.00",
        "Attorney fee: EUR 700.00",
        "Tax: EUR 388.50",
      ],
    });
    expect(usdEquivalent).toBeCloseTo(2417.58);
  });

  it("calculates an EU expedited quote using the legacy flat filing fee behavior", () => {
    expect(
      quote({
        jurisdiction: "EU",
        filingType: "expedited",
        applicantType: "individual",
        classes: [1, 2, 3],
        searchReport: true,
      }),
    ).toMatchObject({
      total: 2450.25,
      currency: "EUR",
      breakdown: [
        { name: "EU filing fee (expedited)", amount: 1200 },
        { name: "Attorney fee", amount: 525 },
        { name: "Search report", amount: 300 },
        { name: "Tax", amount: 425.25 },
      ],
      formatted: "EUR 2450.25",
      usdEquivalent: 2646.27,
    });
  });

  it("calculates an IN concessional quote with GST", () => {
    expect(
      quote({
        jurisdiction: "IN",
        filingType: "standard",
        applicantType: "smallEntity",
        classes: [1, 2],
        searchReport: true,
        powerOfAttorney: true,
      }),
    ).toMatchObject({
      total: 18939,
      currency: "INR",
      breakdown: [
        { name: "IN filing fee (concessional)", amount: 9000 },
        { name: "Attorney fee", amount: 4500 },
        { name: "Search report", amount: 2500 },
        { name: "Power of attorney filing", amount: 50 },
        { name: "Tax", amount: 2889 },
      ],
      formatted: "INR 18939.00",
      usdEquivalent: 227.268,
    });
  });

  it("keeps computeFees as a backwards-compatible alias", () => {
    const input: FeeInput = {
      jurisdiction: "US",
      filingType: "expedited",
      applicantType: "individual",
      classes: [1],
    };

    expect(computeFees(input)).toEqual(quote(input));
  });

  it("throws a validation error for unsupported jurisdictions", () => {
    expect(() =>
      quote({
        jurisdiction: "CA",
        filingType: "standard",
        applicantType: "company",
        classes: [1],
      } as unknown as FeeInput),
    ).toThrow(ValidationError);
  });

  it("throws a validation error when no classes are provided", () => {
    expect(() =>
      quote({
        jurisdiction: "US",
        filingType: "standard",
        applicantType: "company",
        classes: [],
      }),
    ).toThrow("At least one class is required.");
  });
});
