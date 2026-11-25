import { describe, expect, it } from "vitest";
import { PhoneField } from "./phone.field";

describe("PhoneField", () => {
  it("sets component to 'phone' and type to 'tel'", () => {
    const field = new PhoneField({ key: "mobile" });
    expect(field.component).toBe("phone");
    expect(field.type).toBe("tel");
  });

  it("starts empty", () => {
    expect(new PhoneField({ key: "mobile" }).value).toBe("");
  });

  it("keeps the initial E.164 value", () => {
    expect(new PhoneField({ key: "mobile", value: "+35799123456" }).value).toBe("+35799123456");
  });

  it("stores the default country and the allowed countries", () => {
    const field = new PhoneField({ key: "mobile", defaultCountry: "CY", countries: ["CY", "GR"] });
    expect(field.defaultCountry).toBe("CY");
    expect(field.countries).toEqual(["CY", "GR"]);
  });

  it("leaves both unset by default", () => {
    const field = new PhoneField({ key: "mobile" });
    expect(field.defaultCountry).toBeUndefined();
    expect(field.countries).toBeUndefined();
  });

  it("asks the browser to fill a telephone number", () => {
    expect(new PhoneField({ key: "mobile" }).autocomplete).toBe("tel");
  });
});
