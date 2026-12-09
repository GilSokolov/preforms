import { describe, expect, it } from "vitest";
import { Timezone } from "./timezone.field";

describe("Timezone", () => {
  it("sets the key to 'timezone' and component to 'autocomplete'", () => {
    const field = new Timezone();
    expect(field.key).toBe("timezone");
    expect(field.component).toBe("autocomplete");
  });

  it("defaults required to true and loads the IANA list", () => {
    const field = new Timezone();
    expect(field.required).toBe(true);
    const values = field.options?.map((o) => (o as { value: unknown }).value);
    expect(values).toContain("Europe/Oslo");
    expect(values).toContain("UTC");
  });

  it("uses the id as value and a readable label", () => {
    const opt = new Timezone().options?.find(
      (o) => (o as { value: unknown }).value === "America/New_York",
    ) as { label: string } | undefined;
    expect(opt?.label).toBe("America/New York");
  });

  it("accepts a raw string value via the shorthand constructor", () => {
    expect(new Timezone("Europe/Oslo").value).toBe("Europe/Oslo");
  });

  it("allows overriding the option list and key", () => {
    const field = new Timezone({
      key: "tz",
      options: ["UTC", "Europe/Oslo"],
    });
    expect(field.key).toBe("tz");
    expect(field.options).toHaveLength(2);
  });

  it("is options-only by default and can be relaxed", () => {
    expect(new Timezone().optionsOnly).toBe(true);
    expect(new Timezone({ optionsOnly: false }).optionsOnly).toBe(false);
  });
});
