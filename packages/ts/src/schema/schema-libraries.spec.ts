import Ajv2020 from "ajv/dist/2020.js";
import { toJsonSchema } from "@valibot/to-json-schema";
import { type } from "arktype";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { FieldArray, FieldGroup, FormField } from "../index";
import { fromJsonSchema, type JsonSchemaNode } from "./from-json-schema";

// The JSON Schema each library exports for the same signup form, fed to fromJsonSchema.
const zodSchema = z.object({
  email: z.string().email().min(5),
  nickname: z.string().min(2).max(20).regex(/^[a-z]+$/),
  age: z.number().int().min(18).max(120),
  size: z.enum(["s", "m"]),
  newsletter: z.boolean().optional(),
  address: z.object({ city: z.string() }),
  tags: z.array(z.object({ label: z.string() })),
});

const valibotSchema = v.object({
  email: v.pipe(v.string(), v.email(), v.minLength(5)),
  nickname: v.pipe(v.string(), v.minLength(2), v.maxLength(20), v.regex(/^[a-z]+$/)),
  age: v.pipe(v.number(), v.integer(), v.minValue(18), v.maxValue(120)),
  size: v.picklist(["s", "m"]),
  newsletter: v.optional(v.boolean()),
  address: v.object({ city: v.string() }),
  tags: v.array(v.object({ label: v.string() })),
});

const arkSchema = type({
  email: "string.email >= 5",
  nickname: "2 <= string <= 20",
  age: "18 <= number.integer <= 120",
  size: "'s' | 'm'",
  "newsletter?": "boolean",
  address: { city: "string" },
  tags: type({ label: "string" }).array(),
});

// `regex`: whether the library schema above has a regular expression to export (the ArkType one has none).
const libraries: [string, () => JsonSchemaNode, boolean][] = [
  ["Zod", () => z.toJSONSchema(zodSchema) as JsonSchemaNode, true],
  ["Valibot", () => toJsonSchema(valibotSchema) as JsonSchemaNode, true],
  ["ArkType", () => arkSchema.toJsonSchema() as JsonSchemaNode, false],
];

const formSchema = JSON.parse(readFileSync(join(process.cwd(), "schema/form.schema.json"), "utf-8"));
const validateForm = new Ajv2020({ strict: false }).compile(formSchema);

describe.each(libraries)("%s", (_name, emit, regex) => {
  const { fields, warnings } = fromJsonSchema(emit());
  const byKey = Object.fromEntries(fields.map((f) => [f.key, f])) as Record<string, FormField<unknown>>;

  it("produces every field with no warnings", () => {
    expect(fields.map((f) => f.key).sort()).toEqual(["address", "age", "email", "newsletter", "nickname", "size", "tags"]);
    expect(warnings).toEqual([]);
  });

  it("carries required, limits and the pattern into field settings", () => {
    expect(byKey["email"]).toMatchObject({ required: true, minLength: 5 });
    expect(byKey["nickname"]).toMatchObject({ required: true, minLength: 2, maxLength: 20 });
    if (regex) {
      expect(byKey["nickname"].pattern![0].rule.test("abc")).toBe(true);
      expect(byKey["nickname"].pattern![0].rule.test("ABC")).toBe(false);
    }
    expect(byKey["age"]).toMatchObject({ component: "number", required: true, min: 18, max: 120 });
    expect(byKey["newsletter"].required).toBeFalsy();
  });

  it("maps the enum, the nested object and the array of objects", () => {
    expect(byKey["size"].component).toBe("select");
    expect(byKey["address"]).toBeInstanceOf(FieldGroup);
    expect(byKey["tags"]).toBeInstanceOf(FieldArray);
  });

  it("gives fields that validate against form.schema.json", () => {
    const json = JSON.parse(JSON.stringify({ fields }));
    expect(validateForm(json), JSON.stringify(validateForm.errors)).toBe(true);
  });
});

describe("what the libraries do not export", () => {
  it("Zod leaves a cross-field refine out of its JSON Schema", () => {
    const booking = z
      .object({ start: z.iso.date(), end: z.iso.date() })
      .refine((d) => d.end >= d.start, { message: "End after start", path: ["end"] });
    expect(JSON.stringify(z.toJSONSchema(booking))).not.toContain("End after start");
  });

  it("ArkType's email combined with a length limit exports a pattern but no format, so it is a text input", () => {
    const { fields } = fromJsonSchema(type({ email: "string.email >= 5" }).toJsonSchema() as JsonSchemaNode);
    expect((fields[0] as FormField<string>).type).toBe("text");
    expect((fields[0] as FormField<string>).pattern).toHaveLength(1);
  });

  it("ArkType's plain email exports a format, so it is an email input", () => {
    const { fields } = fromJsonSchema(type({ email: "string.email" }).toJsonSchema() as JsonSchemaNode);
    expect((fields[0] as FormField<string>).type).toBe("email");
  });
});

describe("a cross-field rule added through options.fields", () => {
  const booking = z.object({ start: z.iso.date(), end: z.iso.date() });
  const { fields, warnings } = fromJsonSchema(z.toJSONSchema(booking) as JsonSchemaNode, {
    fields: {
      end: {
        triggers: [
          {
            on: "change",
            do: "validate",
            validation: { compareTo: "start", operator: "gte", message: "End must be on or after start" },
          },
        ],
      },
    },
  });

  it("attaches the trigger to the generated field and nothing else", () => {
    expect(warnings).toEqual([]);
    expect((fields[1] as FormField<string>).triggers).toHaveLength(1);
    expect((fields[0] as FormField<string>).triggers).toBeUndefined();
  });

  it("is still valid against form.schema.json", () => {
    const json = JSON.parse(JSON.stringify({ fields }));
    expect(validateForm(json), JSON.stringify(validateForm.errors)).toBe(true);
  });
});
