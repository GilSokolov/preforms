import { describe, expect, it } from "vitest";
import { composePhone, isE164, parsePhone, PHONE_COUNTRIES } from "./phone";

describe("PHONE_COUNTRIES", () => {
  it("lists each country with its name and dial code", () => {
    const cy = PHONE_COUNTRIES.find((c) => c.code === "CY");
    expect(cy).toEqual({ code: "CY", name: "Cyprus", dial: "357" });
  });

  it("covers every country in the country list", () => {
    expect(PHONE_COUNTRIES.length).toBeGreaterThan(190);
    expect(PHONE_COUNTRIES.every((c) => /^\d{1,4}$/.test(c.dial))).toBe(true);
  });
});

describe("composePhone", () => {
  it("joins the dial code and the digits into E.164", () => {
    expect(composePhone("357", "99 123456")).toBe("+35799123456");
  });

  it("drops spaces, dashes, brackets and dots the user typed", () => {
    expect(composePhone("44", "(20) 7946-0958")).toBe("+442079460958");
  });

  it("is empty when there are no digits, so required still fails", () => {
    expect(composePhone("357", "")).toBe("");
    expect(composePhone("357", " - ")).toBe("");
  });
});

describe("parsePhone", () => {
  it("splits a value into country and national digits", () => {
    expect(parsePhone("+35799123456")).toEqual({ country: "CY", national: "99123456" });
  });

  it("prefers the longest dial code, so +1242 is the Bahamas and not the US", () => {
    expect(parsePhone("+12425551234")).toEqual({ country: "BS", national: "5551234" });
    expect(parsePhone("+12125551234")).toEqual({ country: "US", national: "2125551234" });
  });

  it("settles a shared dial code with the preferred country, else the main one", () => {
    expect(parsePhone("+12125551234", "CA").country).toBe("CA");
    expect(parsePhone("+12125551234").country).toBe("US");
    expect(parsePhone("+77011234567", "KZ").country).toBe("KZ");
    expect(parsePhone("+77011234567").country).toBe("RU");
  });

  it("only considers the allowed countries when given a list", () => {
    expect(parsePhone("+12125551234", undefined, ["CA", "CY"]).country).toBe("CA");
    expect(parsePhone("+35799123456", undefined, ["CA"]).country).toBeUndefined();
  });

  it("keeps the digits when no country matches", () => {
    expect(parsePhone("+999123")).toEqual({ country: undefined, national: "999123" });
  });

  it("treats an empty or non-E.164 value as just digits", () => {
    expect(parsePhone("")).toEqual({ country: undefined, national: "" });
    expect(parsePhone("99 123 456", "CY")).toEqual({ country: "CY", national: "99123456" });
  });

  it("round-trips through composePhone", () => {
    for (const value of ["+35799123456", "+442079460958", "+12425551234", "+819012345678"]) {
      const { country, national } = parsePhone(value);
      const dial = PHONE_COUNTRIES.find((c) => c.code === country)!.dial;
      expect(composePhone(dial, national)).toBe(value);
    }
  });
});

describe("isE164", () => {
  it("accepts a plus, a non-zero first digit and 7 to 15 digits in all", () => {
    expect(isE164("+35799123456")).toBe(true);
    expect(isE164("+1234567")).toBe(true);
    expect(isE164("+123456789012345")).toBe(true);
  });

  it("rejects the rest", () => {
    for (const bad of ["", "35799123456", "+0123456789", "+123456", "+1234567890123456", "+357 99 123456", "+35799abc456"]) {
      expect(isE164(bad)).toBe(false);
    }
  });
});
