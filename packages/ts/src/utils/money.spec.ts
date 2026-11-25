import { describe, expect, it } from "vitest";
import {
  currencyDecimals,
  formatMoney,
  moneySymbol,
  parseMoney,
  plainMoney,
} from "./money";

describe("currencyDecimals", () => {
  it("is each currency's minor unit", () => {
    expect(currencyDecimals("USD")).toBe(2);
    expect(currencyDecimals("JPY")).toBe(0);
    expect(currencyDecimals("KWD")).toBe(3);
  });
});

describe("parseMoney", () => {
  it("turns what was typed into a plain decimal string", () => {
    expect(parseMoney("1,234.50", "en-US")).toBe("1234.50");
    expect(parseMoney("  $ 99 ", "en-US")).toBe("99");
  });

  it("reads the locale's decimal separator", () => {
    expect(parseMoney("1.234,50", "de-DE")).toBe("1234.50");
    expect(parseMoney("12,5", "de-DE")).toBe("12.5");
  });

  it("is empty when there are no digits", () => {
    expect(parseMoney("", "en-US")).toBe("");
    expect(parseMoney("abc", "en-US")).toBe("");
    expect(parseMoney("-", "en-US")).toBe("");
  });

  it("keeps a leading minus, and a leading zero before a fraction", () => {
    expect(parseMoney("-12.5", "en-US")).toBe("-12.5");
    expect(parseMoney(".5", "en-US")).toBe("0.5");
    expect(parseMoney("007", "en-US")).toBe("7");
  });

  it("uses only the first decimal separator", () => {
    expect(parseMoney("1.2.3", "en-US")).toBe("1.23");
  });

  it("drops a trailing separator", () => {
    expect(parseMoney("12.", "en-US")).toBe("12");
  });
});

describe("formatMoney", () => {
  it("groups digits and pads to the currency's decimals", () => {
    expect(formatMoney("1234.5", "USD", "en-US")).toBe("1,234.50");
    expect(formatMoney("1234", "JPY", "en-US")).toBe("1,234");
    expect(formatMoney("1234.5", "EUR", "de-DE")).toBe("1.234,50");
  });

  it("is empty for an empty value", () => {
    expect(formatMoney("", "USD", "en-US")).toBe("");
  });

  it("keeps a large amount exact", () => {
    expect(formatMoney("12345678901234567.89", "USD", "en-US")).toBe("12,345,678,901,234,567.89");
  });
});

describe("plainMoney", () => {
  it("shows the value with the locale's decimal separator and no grouping", () => {
    expect(plainMoney("1234.5", "en-US")).toBe("1234.5");
    expect(plainMoney("1234.5", "de-DE")).toBe("1234,5");
    expect(plainMoney("", "en-US")).toBe("");
  });
});

describe("moneySymbol", () => {
  it("gives the symbol and which side of the number it goes", () => {
    expect(moneySymbol("USD", "en-US")).toEqual({ symbol: "$", before: true });
    expect(moneySymbol("EUR", "de-DE")).toEqual({ symbol: "€", before: false });
  });
});
