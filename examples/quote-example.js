const { quote } = require("../dist/src");

const result = quote({
  jurisdiction: "US",
  filingType: "standard",
  applicantType: "company",
  classes: [1, 2],
  searchReport: true,
  powerOfAttorney: true,
});

console.log(JSON.stringify(result, null, 2));
