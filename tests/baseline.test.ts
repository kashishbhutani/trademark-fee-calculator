import { describe, expect, it } from "vitest";

import { quote } from "../index";

describe("baseline fee calculation behavior", () => {
  it("calculates a US standard quote", () => {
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
});
