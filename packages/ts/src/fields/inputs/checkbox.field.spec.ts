import { describe, expect, it } from "vitest";
import { Checkbox } from "./checkbox.field";

describe("Checkbox", () => {
  it("sets component and type to 'checkbox'", () => {
    const field = new Checkbox("acceptTerms");
    expect(field.component).toBe("checkbox");
    expect(field.type).toBe("checkbox");
  });

  it("supports the (key, value) constructor overload", () => {
    const field = new Checkbox("acceptTerms", true);

    expect(field.key).toBe("acceptTerms");
    expect(field.value).toBe(true);
  });

  it("supports the full config object overload", () => {
    const field = new Checkbox({ key: "acceptTerms", value: true });

    expect(field.key).toBe("acceptTerms");
    expect(field.value).toBe(true);
  });

  it("auto-generates a title-case label from the key string overload", () => {
    const field = new Checkbox("acceptTerms");
    expect(field.label).toBe("Accept Terms");
  });
});
