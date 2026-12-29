import { describe, expect, expectTypeOf, it } from "vitest";
import { normalizeForm } from "../../schema/normalize-form";
import { validateForm } from "../../schema/validate-form";
import { Autocomplete } from "./autocomplete.field";

const units = [
  { value: 1, label: "Sales" },
  { value: 2, label: "Support" },
];

describe("Autocomplete with multiple", () => {
  it("has an empty array value, only its options, and no suggestion limit", () => {
    const field = new Autocomplete("unitIds", units, { multiple: true });
    expect(field.value).toEqual([]);
    expect(field.optionsOnly).toBe(true);
    expect(field.maxSuggestions).toBeUndefined();
  });

  it("stays optionsOnly when told otherwise", () => {
    expect(new Autocomplete("u", units, { multiple: true, optionsOnly: false }).optionsOnly).toBe(true);
  });

  it("types the value by the options, and leaves a single one a string", () => {
    const many = new Autocomplete("unitIds", units, { multiple: true, value: [2] });
    expectTypeOf(many.value).toEqualTypeOf<number[] | undefined>();
    expectTypeOf(new Autocomplete("c", ["a"]).value).toEqualTypeOf<string | undefined>();
  });

  it("survives a JSON round trip with numeric values", () => {
    const field = new Autocomplete("unitIds", units, { multiple: true, value: [2] });
    const json = JSON.parse(JSON.stringify([field]));
    expect(json[0]).toMatchObject({ component: "autocomplete", multiple: true, value: [2] });
    expect(validateForm(json, { json: true })).toEqual([]);
  });

  it("gets an empty array from normalizeForm when a server sends no value", () => {
    const [field] = normalizeForm([{ component: "autocomplete", key: "u", multiple: true, options: ["a"] }]) as any[];
    expect(field.value).toEqual([]);
  });
});
