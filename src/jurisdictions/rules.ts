import type { FeeInput, Jurisdiction, JurisdictionFeeRule } from "../types";

const classCount = (input: FeeInput): number => input.classes.length;

export const JURISDICTION_RULES: Record<Jurisdiction, JurisdictionFeeRule> = {
  US: {
    currency: "USD",
    attorneyFee: 500,
    searchReportFee: 200,
    taxRate: 0,
    calculateGovernmentFee(input) {
      const amount =
        input.filingType === "expedited" ? 600 * classCount(input) : 350 * classCount(input);

      return {
        name: input.filingType === "expedited" ? "US filing fee (expedited)" : "US filing fee",
        amount,
      };
    },
  },
  EU: {
    currency: "EUR",
    attorneyFee: 700,
    searchReportFee: 300,
    taxRate: 0.21,
    calculateGovernmentFee(input) {
      if (input.filingType === "expedited") {
        return { name: "EU filing fee (expedited)", amount: 1200 };
      }

      const extraClasses = Math.max(classCount(input) - 1, 0);
      const classesAboveThree = Math.max(classCount(input) - 3, 0);

      return {
        name: "EU filing fee",
        amount: 850 + 50 * extraClasses + 150 * classesAboveThree,
      };
    },
  },
  IN: {
    currency: "INR",
    attorneyFee: 6000,
    searchReportFee: 2500,
    taxRate: 0.18,
    calculateGovernmentFee(input) {
      const isConcessional =
        input.applicantType === "individual" || input.applicantType === "smallEntity";

      return {
        name: isConcessional ? "IN filing fee (concessional)" : "IN filing fee",
        amount: (isConcessional ? 4500 : 9000) * classCount(input),
      };
    },
  },
};
