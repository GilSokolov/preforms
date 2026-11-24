import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FieldArray, FieldGroup, FormField } from "../index";
import { fromJsonSchema, type JsonSchemaNode } from "./from-json-schema";

const field = (schema: object, key = "x") => {
  const { fields, warnings } = fromJsonSchema({
    type: "object",
    properties: { [key]: schema as JsonSchemaNode },
  });
  return { field: fields[0] as FormField<unknown>, fields, warnings };
};

describe("fromJsonSchema", () => {
  it("maps a string to a text input", () => {
    const { field: f, warnings } = field({ type: "string", title: "Full name", description: "As on your ID" });
    expect(f).toMatchObject({ component: "input", type: "text", key: "x", label: "Full name", description: "As on your ID" });
    expect(warnings).toEqual([]);
  });

  it.each([
    ["email", "email"],
    ["uri", "url"],
    ["date", "date"],
    ["date-time", "datetime-local"],
    ["password", "password"],
  ])("maps format %s to input type %s", (format, type) => {
    expect(field({ type: "string", format }).field.type).toBe(type);
  });

  it("treats a write-only string as a password", () => {
    expect(field({ type: "string", writeOnly: true }).field.type).toBe("password");
  });

  it("maps string limits and a pattern", () => {
    const { field: f } = field({ type: "string", minLength: 2, maxLength: 8, pattern: "^[a-z]+$" });
    expect(f).toMatchObject({ minLength: 2, maxLength: 8 });
    expect(f.pattern![0].rule.test("abc")).toBe(true);
    expect(f.pattern![0].rule.test("ABC")).toBe(false);
  });

  it("maps numbers with limits and a step", () => {
    const { field: f } = field({ type: "number", minimum: 1, maximum: 9, multipleOf: 0.5 });
    expect(f).toMatchObject({ component: "number", min: 1, max: 9, step: 0.5 });
  });

  it("gives an integer a whole-number step", () => {
    expect(field({ type: "integer" }).field.step).toBe(1);
  });

  it("maps a boolean to a checkbox", () => {
    expect(field({ type: "boolean", default: true }).field).toMatchObject({ component: "checkbox", value: true });
  });

  it("maps an enum to a select, with titles from oneOf/const", () => {
    const plain = field({ type: "string", enum: ["a", "b"] }).field;
    expect(plain.component).toBe("select");
    expect(plain.options!.map((o) => (o as { value: string }).value)).toEqual(["a", "b"]);

    const titled = field({ oneOf: [{ const: "s", title: "Small" }, { const: "l", title: "Large" }] }).field;
    expect(titled.component).toBe("select");
    expect(titled.options).toMatchObject([{ value: "s", label: "Small" }, { value: "l", label: "Large" }]);
  });

  it("maps an array of enum values to a multiple select", () => {
    const { field: f } = field({ type: "array", items: { enum: ["a", "b"] } });
    expect(f).toMatchObject({ component: "select", multiple: true });
  });

  it("maps default, readOnly and required", () => {
    const { fields } = fromJsonSchema({
      type: "object",
      required: ["a"],
      properties: { a: { type: "string", default: "hi" }, b: { type: "string", readOnly: true } },
    });
    expect(fields[0]).toMatchObject({ key: "a", required: true, value: "hi" });
    expect(fields[1]).toMatchObject({ key: "b", readonly: true });
    expect(fields[1].required).toBeFalsy();
  });

  it("maps a nested object to a group and an array of objects to a field array", () => {
    const { fields } = fromJsonSchema({
      type: "object",
      properties: {
        address: { type: "object", required: ["city"], properties: { city: { type: "string" } } },
        lines: { type: "array", minItems: 1, maxItems: 5, items: { type: "object", properties: { qty: { type: "integer" } } } },
      },
    });
    expect(fields[0]).toBeInstanceOf(FieldGroup);
    expect((fields[0] as FieldGroup).fields[0]).toMatchObject({ key: "city", required: true });
    expect(fields[1]).toBeInstanceOf(FieldArray);
    expect(fields[1]).toMatchObject({ minItems: 1, maxItems: 5 });
    expect((fields[1] as FieldArray).fields[0]).toMatchObject({ key: "qty", component: "number" });
  });

  it("keeps the property order", () => {
    const { fields } = fromJsonSchema({ type: "object", properties: { z: { type: "string" }, a: { type: "string" } } });
    expect(fields.map((f) => f.key)).toEqual(["z", "a"]);
  });

  it("uses the non-null type of a nullable type", () => {
    expect(field({ type: ["string", "null"] }).field.component).toBe("input");
  });

  it("skips what it cannot map and says so with the path", () => {
    const { fields, warnings } = fromJsonSchema({
      type: "object",
      properties: {
        ok: { type: "string" },
        ref: { $ref: "#/$defs/thing" },
        any: { anyOf: [{ type: "string" }, { type: "number" }] },
        weird: { type: "null" },
        lim: { type: "number", exclusiveMinimum: 0 },
      },
    });
    expect(fields.map((f) => f.key)).toEqual(["ok", "lim"]);
    expect(warnings.join("\n")).toContain("#/properties/ref");
    expect(warnings.join("\n")).toContain("#/properties/any");
    expect(warnings.join("\n")).toContain("#/properties/weird");
    expect(warnings.join("\n")).toContain("exclusiveMinimum");
    expect(warnings.join("\n")).toContain('"$ref" is not supported');
    expect(warnings.join("\n")).toContain('"anyOf" is not supported');
  });

  it("warns when the root is not an object with properties", () => {
    expect(fromJsonSchema({ type: "string" })).toMatchObject({ fields: [] });
    expect(fromJsonSchema({ type: "string" }).warnings).not.toEqual([]);
  });

  it("produces fields that validate against form.schema.json", () => {
    const schema = JSON.parse(readFileSync(join(process.cwd(), "schema/form.schema.json"), "utf-8"));
    const validate = new Ajv2020({ strict: false }).compile(schema);
    const { fields } = fromJsonSchema({
      type: "object",
      required: ["email"],
      properties: {
        email: { type: "string", format: "email", pattern: "^.+@.+$" },
        size: { enum: ["s", "m"] },
        qty: { type: "integer", minimum: 1 },
        agree: { type: "boolean" },
        lines: { type: "array", items: { type: "object", properties: { n: { type: "string" } } } },
      },
    });
    const json = JSON.parse(JSON.stringify({ fields }));
    expect(validate(json), JSON.stringify(validate.errors)).toBe(true);
  });

  describe("options.fields", () => {
    const schema: JsonSchemaNode = {
      type: "object",
      properties: {
        email: { type: "string", format: "email" },
        address: { type: "object", properties: { city: { type: "string" } } },
        lines: { type: "array", items: { type: "object", properties: { qty: { type: "integer" } } } },
      },
    };

    it("adds settings to a top-level field", () => {
      const { fields, warnings } = fromJsonSchema(schema, {
        fields: { email: { label: "Work email", placeholder: "you@work.com", hint: "We never share it" } },
      });
      expect(fields[0]).toMatchObject({ label: "Work email", placeholder: "you@work.com", hint: "We never share it", type: "email" });
      expect(warnings).toEqual([]);
    });

    it("reaches nested properties by dotted path, array items directly under the array", () => {
      const { fields } = fromJsonSchema(schema, {
        fields: { "address.city": { label: "Town" }, "lines.qty": { label: "How many" } },
      });
      expect((fields[1] as FieldGroup).fields[0].label).toBe("Town");
      expect((fields[2] as FieldArray).fields[0].label).toBe("How many");
    });

    it("lets an override replace a generated setting", () => {
      const { fields } = fromJsonSchema(schema, { fields: { email: { type: "text" } } });
      expect((fields[0] as FormField<string>).type).toBe("text");
    });

    it("warns about an override that matches no field", () => {
      const { warnings } = fromJsonSchema(schema, { fields: { nope: { label: "x" } } });
      expect(warnings).toEqual(['options.fields["nope"] matched no generated field.']);
    });
  });
});
