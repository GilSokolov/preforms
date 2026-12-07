import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUILT_IN_COMPONENTS, validateForm } from "./validate-form";

// docs/field-examples.md feeds llms-full.txt and is meant to be copied into prompts, so each
// example must be a field the strict schema and `validateForm` both accept.
const doc = readFileSync(join(process.cwd(), "../../docs/field-examples.md"), "utf-8");
const examples = [...doc.matchAll(/## `([^`]+)`[\s\S]*?```json\n([\s\S]*?)\n```/g)].map(
  ([, name, json]) => [name, JSON.parse(json)] as const,
);
const schema = JSON.parse(readFileSync(join(process.cwd(), "schema/form.strict.schema.json"), "utf-8"));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);

describe("docs/field-examples.md", () => {
  it("has an example for every built-in component", () => {
    const have = examples.map(([name]) => name);
    expect(BUILT_IN_COMPONENTS.filter((c) => !have.includes(c))).toEqual([]);
  });

  it.each(examples)("%s matches its own component and the strict schema", (name, field) => {
    expect(field.component).toBe(name);
    const form = { id: "example", fields: [field] };
    expect(validate(form), JSON.stringify(validate.errors)).toBe(true);
    expect(validateForm(form.fields, { json: true })).toEqual([]);
  });
});
