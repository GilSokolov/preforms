import { describe, expect, it } from "vitest";
import { Autocomplete } from "./autocomplete.field";

describe("Autocomplete", () => {
  it("sets component to 'autocomplete'", () => {
    const field = new Autocomplete("country", ["Cyprus", "France"]);
    expect(field.component).toBe("autocomplete");
  });

  it("normalizes string options into FormFieldOption instances", () => {
    const field = new Autocomplete("country", ["Cyprus", "France"]);
    expect(field.options).toHaveLength(2);
    expect((field.options?.[0] as { value: unknown }).value).toBe("Cyprus");
  });

  it("defaults value to an empty string", () => {
    const field = new Autocomplete("country", ["Cyprus"]);
    expect(field.value).toBe("");
  });

  it("defaults maxSuggestions to 5", () => {
    const field = new Autocomplete("country", ["Cyprus"]);
    expect(field.maxSuggestions).toBe(5);
  });

  it("respects a custom maxSuggestions and initial value", () => {
    const field = new Autocomplete("country", ["Cyprus"], {
      maxSuggestions: 10,
      value: "Cyprus",
    });

    expect(field.maxSuggestions).toBe(10);
    expect(field.value).toBe("Cyprus");
  });
});
