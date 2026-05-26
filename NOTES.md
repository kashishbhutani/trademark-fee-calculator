# Refactor Notes

## What I changed

I started by adding a small TypeScript/Vitest setup so the existing behavior had at least one baseline test before changing the implementation. After that, I moved the source into `src/` and split the calculator by responsibility.

The biggest change is in how jurisdiction logic is represented. The original `calc()` function had all US/EU/IN logic inside one conditional chain. I replaced that with a `JURISDICTION_RULES` map where each jurisdiction owns its currency, base attorney fee, search report fee, tax rate, and government fee calculation. I did not want to introduce a full rules engine for three jurisdictions, but I did want the next jurisdiction to be added in one obvious place.

I also tightened the types around the public API. `Jurisdiction`, `FilingType`, `ApplicantType`, and `Currency` are now explicit unions instead of broad strings/`any`. The existing entry points are still there: `quote()`, `calc()`, and the deprecated `computeFees()` wrapper.

## Bugs vs. cleanup

The main thing I would call a real bug/risk was throwing strings. That makes errors harder to catch consistently in an API layer, so I changed validation failures to throw `ValidationError`.

The other issues were more about maintainability than broken math: public `any`, console logging in calculation code, formatting/FX/validation mixed into the calculator, and a structure that would be easy to accidentally break while adding another jurisdiction.

## Things I preserved instead of guessing

I left the following behavior unchanged because changing it would require domain confirmation:

- EU expedited filings still use a flat government fee, not a per-class fee.
- The power of attorney fee is still a flat `50` in whatever currency the quote uses.
- `displayCurrency` is still accepted in the input shape but not used.
- USD equivalent values are not rounded after FX conversion.

## What I would do next

If I had more time, I would first confirm the ambiguous rules above with whoever owns fees/legal ops. After that I would add more combination-based tests, especially filing type + applicant type + optional fees across all jurisdictions. I would also consider adding stable fee line codes, because downstream billing/audit code should probably not depend on display labels like `"Attorney fee"`.
