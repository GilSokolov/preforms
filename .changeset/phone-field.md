---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `PhoneField`, a phone number with a country picker (native renderer). The form sees one E.164 string, `"+35799123456"`, or `""` when no digits are entered, so `required`, triggers and submission work on a single value. Options: `defaultCountry` (an ISO code, default `US`, or the first of `countries`) and `countries` (limits the picker).

The built-in rule checks E.164 shape (a plus, a first digit that is not 0, 7 to 15 digits), not each country's numbering plan; add a `pattern` for a stricter rule. An existing value is split back into country and number by the longest matching dial code; a shared code (+1, +7) goes to `defaultCountry` if it has it, else to the US or Russia.

New in `@preforms/ts`: `PHONE_COUNTRIES`, `composePhone`, `parsePhone`, `isE164`, and `data/dial-codes.json` for the 192 countries in the country list. There is no Material renderer yet.
