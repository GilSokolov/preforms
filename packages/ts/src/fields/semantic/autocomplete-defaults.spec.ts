import { describe, expect, it } from "vitest";
import { TextField } from "../inputs";
import {
  City,
  Email,
  FirstName,
  FullName,
  LastName,
  MiddleName,
  Name,
  Password,
  PhoneNumber,
  PostalCode,
  State,
  Street,
  UserName,
} from ".";

// A11Y/UX-7: `autocomplete` only takes the tokens the HTML spec defines. Deriving it from
// the key produced invalid values (`password`, `age`, `volume`) that axe reports.
describe("autocomplete defaults", () => {
  it("is not set on a plain field, so the attribute is omitted", () => {
    expect(new TextField({ key: "age" }).autocomplete).toBeUndefined();
    expect(
      new TextField({ key: "volume", name: "vol" }).autocomplete,
    ).toBeUndefined();
  });

  it("keeps an explicit value", () => {
    expect(
      new TextField({ key: "pin", autocomplete: "off" }).autocomplete,
    ).toBe("off");
  });

  it.each([
    ["Email", new Email(), "email"],
    ["Password", new Password(), "current-password"],
    ["FirstName", new FirstName(), "given-name"],
    ["MiddleName", new MiddleName(), "additional-name"],
    ["LastName", new LastName(), "family-name"],
    ["FullName", new FullName(), "name"],
    ["Name", new Name(), "name"],
    ["UserName", new UserName(), "username"],
    ["PhoneNumber", new PhoneNumber(), "tel"],
    ["PostalCode", new PostalCode(), "postal-code"],
    ["City", new City(), "address-level2"],
    ["State", new State(), "address-level1"],
    ["Street", new Street(), "street-address"],
  ])("%s defaults to a valid token", (_name, field, token) => {
    expect(field.autocomplete).toBe(token);
  });

  it("lets the caller override a semantic default", () => {
    expect(new Password({ autocomplete: "new-password" }).autocomplete).toBe(
      "new-password",
    );
  });
});
