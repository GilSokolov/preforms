import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FORM_JSON_SCHEMA, type Form } from "./index";
import { normalizeForm } from "../schema/normalize-form";
import { validateForm } from "../schema/validate-form";
// @ts-expect-error a plain ES module with no types
import { buildStrictModule } from "../../scripts/build-strict-schema.mjs";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf-8");

describe("FORM_JSON_SCHEMA", () => {
  it("is the content of form.strict.schema.json", () => {
    expect(FORM_JSON_SCHEMA).toEqual(JSON.parse(read("schema/form.strict.schema.json")));
  });

  it("is what `pnpm build:schema` writes, constant and types together", () => {
    const written = read("src/json-schema/form-json-schema.ts").replace(/\r\n/g, "\n");
    expect(written).toBe(buildStrictModule());
  });

  it("compiles as a JSON Schema", () => {
    expect(new Ajv2020({ strict: false }).validateSchema(FORM_JSON_SCHEMA)).toBe(true);
  });
});

// The `Form` type is generated from the same schema; `tsc` checks these, the specs run them.
describe("the Form type", () => {
  const form: Form = {
    id: "signup",
    method: "post",
    fields: [
      { component: "input", type: "email", key: "email", required: true, autocomplete: "email" },
      { component: "select", key: "plan", options: ["free", { value: "pro", label: "Pro" }] },
      {
        component: "group",
        key: "address",
        fields: [{ component: "input", key: "zip", pattern: [{ rule: "^\\d{5}$", message: "Five digits" }] }],
      },
      {
        component: "input",
        key: "vat",
        triggers: [
          { on: "change", do: "toggle", target: "vat", toggle: ["hidden"], condition: { field: "plan", operator: "eq", value: "free" } },
        ],
      },
      { component: "title", value: "Hi", level: 2 },
      { component: "button", type: "submit", label: "Go" },
    ],
  };

  it("holds a form that the schema accepts", () => {
    const validate = new Ajv2020({ allErrors: true, strict: false }).compile(FORM_JSON_SCHEMA);
    expect(validate(form)).toBe(true);
    expect(validateForm(normalizeForm(form), { json: true })).toEqual([]);
  });

  it("rejects, at compile time, what the schema rejects", () => {
    const rejected: unknown[] = [
      // @ts-expect-error `fields` is required
      ({ id: "x" }) satisfies Form,
      // @ts-expect-error an unknown component
      ({ fields: [{ component: "editor", key: "a" }] }) satisfies Form,
      // @ts-expect-error a divider has no options
      ({ fields: [{ component: "divider", options: ["a"] }] }) satisfies Form,
      // @ts-expect-error a button needs a type
      ({ fields: [{ component: "button", label: "Go" }] }) satisfies Form,
      // @ts-expect-error a fetch trigger needs `fetchUrl`
      ({ fields: [{ component: "input", triggers: [{ on: "change", do: "fetch" }] }] }) satisfies Form,
      // @ts-expect-error a condition is not a function
      ({ fields: [{ component: "input", triggers: [{ on: "change", do: "reset", condition: () => true }] }] }) satisfies Form,
      // @ts-expect-error a title level is a number
      ({ fields: [{ component: "title", level: "h1" }] }) satisfies Form,
    ];
    expect(rejected).toHaveLength(7);
  });
});
