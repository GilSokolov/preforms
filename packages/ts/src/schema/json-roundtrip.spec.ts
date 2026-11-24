import { describe, expect, it } from "vitest";
import { FormSchema, SelectField, SubmitButton, TextField, FieldArray, FieldGroup, FormFieldOptionGroup } from "../index";

const roundTrip = <T>(value: T): T => JSON.parse(JSON.stringify(value));

describe("JSON round trip of a form built from classes", () => {
  it("writes a RegExp pattern rule as its source string", () => {
    const field = new TextField({ key: "zip", pattern: [[/^\d{5}$/, "Five digits"]] as never });
    const json = roundTrip(field);
    expect(json.pattern).toEqual([{ rule: String.raw`^\d{5}$`, message: "Five digits" }]);
  });

  it("keeps the extra settings of a pattern rule", () => {
    const field = new TextField({ key: "z", pattern: [{ rule: /a/, message: "m", meta: { x: 1 } }] as never });
    expect(roundTrip(field).pattern![0]).toEqual({ rule: "a", message: "m", meta: { x: 1 } });
  });

  it("leaves a field without patterns as it was", () => {
    const json = roundTrip(new TextField({ key: "name", required: true, label: "Name" }));
    expect(json).toMatchObject({ key: "name", required: true, label: "Name", component: "input" });
    expect("pattern" in json).toBe(false);
  });

  it("serializes patterns inside groups, arrays and the form", () => {
    const form = new FormSchema({
      fields: [
        new FieldGroup({ key: "g", fields: [new TextField({ key: "a", pattern: [[/x/, "x"]] as never })] }),
        new FieldArray({ key: "rows", fields: [new TextField({ key: "b", pattern: [[/y/, "y"]] as never })] }),
        new SubmitButton({ label: "Go" }),
      ],
    });
    const json = roundTrip(form) as unknown as { fields: { fields: { pattern: { rule: string }[] }[] }[] };
    expect(json.fields[0].fields[0].pattern[0].rule).toBe("x");
    expect(json.fields[1].fields[0].pattern[0].rule).toBe("y");
  });

  it("keeps options and option groups", () => {
    const field = new SelectField({ key: "s", options: ["a", new FormFieldOptionGroup("G", ["b"])] });
    const json = roundTrip(field);
    expect(json.options).toHaveLength(2);
    expect(json.options![1]).toMatchObject({ label: "G", options: [{ value: "b" }] });
  });

  it("does not change the instance it serialized", () => {
    const field = new TextField({ key: "zip", pattern: [[/^\d+$/, "digits"]] as never });
    JSON.stringify(field);
    expect(field.pattern![0].rule).toBeInstanceOf(RegExp);
  });
});
