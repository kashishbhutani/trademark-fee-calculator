// Trademark filing fee calculator.
// Supports US, EU, IN jurisdictions.
// Used by the filing intake form to show applicants an itemized quote
// before they commit to a filing.

export function calc(input: any) {
  let total = 0;
  let breakdown: any[] = [];
  console.log("Calculating fees for", input);

  // government filing fee
  if (input.jurisdiction == "US") {
    if (input.filingType == "standard") {
      total = total + 350 * input.classes.length;
      breakdown.push({ name: "US filing fee", amount: 350 * input.classes.length });
    } else if (input.filingType == "expedited") {
      total = total + 600 * input.classes.length;
      breakdown.push({ name: "US filing fee (expedited)", amount: 600 * input.classes.length });
    }
  } else if (input.jurisdiction == "EU") {
    if (input.filingType == "standard") {
      total = total + 850;
      if (input.classes.length > 1) {
        total = total + 50 * (input.classes.length - 1);
      }
      if (input.classes.length > 3) {
        total = total + 150 * (input.classes.length - 3);
      }
      breakdown.push({ name: "EU filing fee", amount: total });
    } else {
      total = total + 1200;
      breakdown.push({ name: "EU filing fee (expedited)", amount: 1200 });
    }
  } else if (input.jurisdiction == "IN") {
    if (input.applicantType == "individual" || input.applicantType == "smallEntity") {
      total = total + 4500 * input.classes.length;
      breakdown.push({ name: "IN filing fee (concessional)", amount: 4500 * input.classes.length });
    } else {
      total = total + 9000 * input.classes.length;
      breakdown.push({ name: "IN filing fee", amount: 9000 * input.classes.length });
    }
  } else {
    throw "unsupported jurisdiction";
  }

  // attorney fee
  let attorneyFee = 0;
  if (input.jurisdiction == "US") attorneyFee = 500;
  if (input.jurisdiction == "EU") attorneyFee = 700;
  if (input.jurisdiction == "IN") attorneyFee = 6000;

  // small entity discount
  if (input.applicantType == "smallEntity" || input.applicantType == "individual") {
    attorneyFee = attorneyFee * 0.75;
  }

  total = total + attorneyFee;
  breakdown.push({ name: "Attorney fee", amount: attorneyFee });

  // search report (optional)
  if (input.searchReport == true) {
    let searchFee = 200;
    if (input.jurisdiction == "EU") searchFee = 300;
    if (input.jurisdiction == "IN") searchFee = 2500;
    total += searchFee;
    breakdown.push({ name: "Search report", amount: searchFee });
  }

  // power of attorney
  if (input.powerOfAttorney) {
    total += 50;
    breakdown.push({ name: "Power of attorney filing", amount: 50 });
  }

  // tax (VAT/GST)
  let taxRate = 0;
  if (input.jurisdiction == "EU") taxRate = 0.21;
  if (input.jurisdiction == "IN") taxRate = 0.18;
  let tax = total * taxRate;
  total += tax;
  if (tax > 0) breakdown.push({ name: "Tax", amount: tax });

  // format
  let currency = "USD";
  if (input.jurisdiction == "EU") currency = "EUR";
  if (input.jurisdiction == "IN") currency = "INR";

  console.log("Total:", total, currency);

  return {
    total: Math.round(total * 100) / 100,
    currency: currency,
    breakdown: breakdown,
    formatted: currency + " " + total.toFixed(2),
  };
}
