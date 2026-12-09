import COUNTRY_LIST from "../../../data/countries.json";
import DIAL_CODES from "../../../data/dial-codes.json";

export interface PhoneCountry {
  /** ISO 3166-1 alpha-2 code, e.g. `CY`. */
  code: string;
  name: string;
  /** International dial code without the plus, e.g. `357`. */
  dial: string;
}

/**
 * Every country that has a dial code, in the order of the country list.
 *
 * @example
 * ```ts
 * import { PHONE_COUNTRIES } from "@preforms/ts";
 *
 * const germany = PHONE_COUNTRIES.find((c) => c.code === "DE"); // { code: "DE", name: ..., dial: "49" }
 * ```
 */
export const PHONE_COUNTRIES: PhoneCountry[] = (COUNTRY_LIST as string[]).flatMap((entry) => {
  const [code, ...name] = entry.split(",");
  const dial = (DIAL_CODES as Record<string, string>)[code.trim()];
  return dial ? [{ code: code.trim(), name: name.join(",").trim(), dial }] : [];
});

/** Dial codes shared by several countries: the one that wins when nothing else says. */
const MAIN_COUNTRY: Record<string, string> = { "1": "US", "7": "RU" };

/** Digits only, with the plus kept out: what a user typed, ready to append to a dial code. */
const digitsOf = (text: string) => text.replace(/\D/g, "");

/**
 * `+` and the dial code and the digits the user typed; empty when there are no digits.
 *
 * @example
 * ```ts
 * import { composePhone } from "@preforms/ts";
 *
 * composePhone("49", "30 1234567"); // "+49301234567"
 * ```
 */
export function composePhone(dial: string, national: string): string {
  const digits = digitsOf(national);
  return digits ? `+${dial}${digits}` : "";
}

/**
 * Splits an E.164 value into its country and national digits.
 *
 * The longest matching dial code wins, so `+1242…` is the Bahamas. A dial code shared by
 * several countries goes to `preferred` if it is one of them, else to the main one (`US`
 * for 1, `RU` for 7), else to the first in the list. A value that does not start with `+`
 * is taken as national digits of `preferred`. `allowed` limits which countries can match.
 *
 * @example
 * ```ts
 * import { parsePhone } from "@preforms/ts";
 *
 * parsePhone("+49301234567"); // { country: "DE", national: "301234567" }
 * ```
 */
export function parsePhone(
  value: string,
  preferred?: string,
  allowed?: readonly string[],
): { country: string | undefined; national: string } {
  const text = (value ?? "").trim();
  if (!text.startsWith("+")) return { country: preferred, national: digitsOf(text) };

  const digits = digitsOf(text);
  const candidates = PHONE_COUNTRIES.filter(
    (c) => (!allowed || allowed.includes(c.code)) && digits.startsWith(c.dial),
  );
  if (!candidates.length) return { country: undefined, national: digits };

  const longest = Math.max(...candidates.map((c) => c.dial.length));
  const best = candidates.filter((c) => c.dial.length === longest);
  const chosen =
    best.find((c) => c.code === preferred) ??
    best.find((c) => c.code === MAIN_COUNTRY[c.dial]) ??
    best[0];

  return { country: chosen.code, national: digits.slice(chosen.dial.length) };
}

/**
 * A plus, a first digit that is not 0, and 7 to 15 digits in all.
 *
 * @example
 * ```ts
 * import { isE164 } from "@preforms/ts";
 *
 * isE164("+49301234567"); // true
 * isE164("030 1234567"); // false
 * ```
 */
export function isE164(value: string): boolean {
  return /^\+[1-9]\d{6,14}$/.test(value);
}
