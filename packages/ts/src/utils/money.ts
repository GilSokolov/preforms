/**
 * How many decimals a currency has: 2 for USD, 0 for JPY, 3 for KWD.
 *
 * @example
 * ```ts
 * import { currencyDecimals } from "@preforms/ts";
 *
 * currencyDecimals("EUR"); // 2
 * currencyDecimals("JPY"); // 0
 * ```
 */
export function currencyDecimals(currency: string, locale?: string): number {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).resolvedOptions()
    .maximumFractionDigits as number;
}

/**
 * The decimal separator of a locale: `.` for en-US, `,` for de-DE.
 *
 * @example
 * ```ts
 * import { decimalSeparator } from "@preforms/ts";
 *
 * decimalSeparator("de-DE"); // ","
 * ```
 */
export function decimalSeparator(locale?: string): string {
  return (
    new Intl.NumberFormat(locale).formatToParts(1.1).find((p) => p.type === "decimal")?.value ?? "."
  );
}

/**
 * Turns what a user typed into a plain decimal string (`"1,234.50"` becomes `"1234.50"`).
 * Only digits, the locale's first decimal separator and a leading minus count; everything
 * else (grouping, symbols, spaces) is dropped. Empty when there are no digits.
 *
 * @example
 * ```ts
 * import { parseMoney } from "@preforms/ts";
 *
 * parseMoney("1.234,50", "de-DE"); // "1234.50"
 * ```
 */
export function parseMoney(text: string, locale?: string): string {
  const decimal = decimalSeparator(locale);
  const trimmed = text.trim();
  let whole = "";
  let fraction = "";
  let seenDecimal = false;

  for (const ch of trimmed) {
    if (ch >= "0" && ch <= "9") {
      if (seenDecimal) fraction += ch;
      else whole += ch;
    } else if (ch === decimal && !seenDecimal) {
      seenDecimal = true;
    }
  }

  if (!whole && !fraction) return "";
  whole = whole.replace(/^0+(?=\d)/, "") || "0";
  const negative = trimmed.startsWith("-") && /[1-9]/.test(whole + fraction);
  return `${negative ? "-" : ""}${whole}${fraction ? `.${fraction}` : ""}`;
}

/**
 * A plain decimal string as shown to the user: grouped, padded to the currency's decimals.
 *
 * @example
 * ```ts
 * import { formatMoney } from "@preforms/ts";
 *
 * formatMoney("1234.5", "EUR", "de-DE"); // "1.234,50"
 * ```
 */
export function formatMoney(value: string, currency: string, locale?: string): string {
  if (!value) return "";
  const decimals = currencyDecimals(currency, locale);
  // A string is passed as it is, so a large amount keeps every digit.
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value as unknown as number);
}

/**
 * A plain decimal string with the locale's decimal separator and no grouping, for editing.
 *
 * @example
 * ```ts
 * import { plainMoney } from "@preforms/ts";
 *
 * plainMoney("1234.50", "de-DE"); // "1234,50"
 * ```
 */
export function plainMoney(value: string, locale?: string): string {
  return value ? value.replace(".", decimalSeparator(locale)) : "";
}

/**
 * The currency's symbol, and whether it goes before the number in this locale.
 *
 * @example
 * ```ts
 * import { moneySymbol } from "@preforms/ts";
 *
 * moneySymbol("USD", "en-US"); // { symbol: "$", before: true }
 * ```
 */
export function moneySymbol(
  currency: string,
  locale?: string,
): { symbol: string; before: boolean } {
  const parts = new Intl.NumberFormat(locale, { style: "currency", currency }).formatToParts(1);
  const at = (type: string) => parts.findIndex((p) => p.type === type);
  return {
    symbol: parts.find((p) => p.type === "currency")?.value ?? currency,
    before: at("currency") < at("integer"),
  };
}
