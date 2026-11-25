---
"@preforms/ts": minor
"@preforms/angular": minor
---

Add `MoneyField`, an amount of money (native renderer). The value is a plain decimal string (`"1234.50"`, or `""` when empty), never a float, so it cannot round. The box shows it grouped and padded (`1,234.50`) when not focused, plain digits while editing, with the currency symbol on the side the locale puts it. Options: `currency` (ISO 4217, default `USD`) and `locale` (default: the browser's).

More decimals than the currency has (2 for USD, 0 for JPY, 3 for KWD) is an error, shown as typed rather than rounded; `min` and `max` apply to the amount. The value has no currency: use a `Currency` select beside it when the user chooses one.

New in `@preforms/ts`: `parseMoney`, `formatMoney`, `plainMoney`, `moneySymbol`, `currencyDecimals`, `decimalSeparator`. There is no Material renderer yet.
