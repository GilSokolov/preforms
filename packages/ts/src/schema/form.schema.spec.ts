import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  Aggregate,
  Captcha,
  FieldArray,
  FieldGroup,
  FieldEventType,
  FieldOptionGroup,
  FormRow,
  FormSchema,
  OutputField,
  Select,
  Submit,
  TextField,
  TriggerAction,
  ValueControl,
} from "../index";

const schema = JSON.parse(readFileSync(join(process.cwd(), "schema/form.schema.json"), "utf-8"));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);

/** What a server would send: the form after a trip through JSON. */
const wire = (value: unknown) => JSON.parse(JSON.stringify(value));
const errorsOf = (value: unknown) => {
  validate(value);
  return (validate.errors ?? []).map((e) => `${e.instancePath} ${e.message}`);
};

const fullForm = () =>
  new FormSchema({
    id: "order",
    title: "Order",
    method: "post",
    action: "/api/orders",
    fields: [
      new TextField({ key: "name", label: "Name", required: true, minLength: 2 }),
      new Select({
        key: "type",
        options: ["a", { value: "b", label: "B" }, new FieldOptionGroup("More", ["c"])],
        triggers: [
          {
            on: FieldEventType.INIT,
            do: TriggerAction.FETCH,
            fetchUrl: "/api/types",
            mode: "patch",
            projection: { target: "options", select: { value: "id", label: "name" }, source: "results" },
          },
          { on: "change", do: "toggle", target: "name", toggle: ["hidden"], condition: { operator: "eq", value: "b" } },
          { on: "change", do: "update", target: "name", state: { disabled: true } },
        ],
      }),
      new FieldGroup({ key: "address", fields: [new TextField({ key: "city" })] }),
      new FieldArray({
        key: "lines",
        minItems: 1,
        fields: [new TextField({ key: "qty" })],
        aggregates: [Aggregate.sum({ field: "qty", value: 10, operator: "lte" })],
        uniqueBy: "qty" as never,
      }),
      new FormRow({ fields: [new TextField({ key: "a" }), new TextField({ key: "b" })] }),
      new OutputField({ key: "total", for: ["qty"], calculation: "qty * 2" }),
      new Captcha({ provider: "turnstile", siteKey: "k" }),
      new ValueControl({ key: "stars", control: "star-rating", value: 3 }),
      new Submit({ label: "Send" }),
    ],
    triggers: [{ on: "submit", do: "reset" }],
  });

describe("form.schema.json", () => {
  it("is itself a valid JSON Schema", () => {
    expect(new Ajv2020({ strict: false }).validateSchema(schema)).toBe(true);
  });

  it("accepts a form built from the real field classes after a JSON round trip", () => {
    expect(errorsOf(wire(fullForm()))).toEqual([]);
  });

  it("accepts a bare list of plain fields, as a server would send them", () => {
    const form = { fields: [{ component: "input", key: "email", type: "email", required: true }] };
    expect(errorsOf(form)).toEqual([]);
  });

  it("accepts a regular expression given as a string", () => {
    const form = {
      fields: [{ component: "input", key: "zip", pattern: [{ rule: String.raw`^\d{5}$`, message: "Five digits" }] }],
    };
    expect(errorsOf(form)).toEqual([]);
  });

  it("allows properties of custom fields it does not know", () => {
    expect(errorsOf({ fields: [{ component: "editor", key: "body", toolbar: ["bold"] }] })).toEqual([]);
  });

  it("rejects an element with no component", () => {
    expect(errorsOf({ fields: [{ key: "x" }] }).join()).toContain("component");
  });

  it("rejects a form with no fields, and unknown form properties", () => {
    expect(errorsOf({})).not.toEqual([]);
    expect(errorsOf({ fields: [], colour: "red" })).not.toEqual([]);
  });

  it("rejects wrongly typed field properties", () => {
    expect(errorsOf({ fields: [{ component: "input", key: "x", required: "yes" }] })).not.toEqual([]);
    expect(errorsOf({ fields: [{ component: "input", key: "x", maxLength: -1 }] })).not.toEqual([]);
  });

  it("requires what each trigger action needs", () => {
    const field = (trigger: object) => ({ fields: [{ component: "input", key: "x", triggers: [trigger] }] });
    expect(errorsOf(field({ on: "init", do: "fetch" }))).not.toEqual([]);
    expect(errorsOf(field({ on: "init", do: "fetch", fetchUrl: "/a" }))).toEqual([]);
    expect(errorsOf(field({ on: "change", do: "toggle" }))).not.toEqual([]);
    expect(errorsOf(field({ on: "click", do: "openDialog" }))).not.toEqual([]);
    expect(errorsOf(field({ on: "init", do: "load", protocol: "http" }))).not.toEqual([]);
    expect(errorsOf(field({ on: "init", do: "load", protocol: "http", url: "/a" }))).toEqual([]);
    expect(errorsOf(field({ on: "init", do: "load", protocol: "storage", key: "k" }))).toEqual([]);
    expect(errorsOf(field({ on: "init", do: "explode" }))).not.toEqual([]);
  });

  it("requires the settings of the built-in components that need them", () => {
    const one = (el: object) => ({ fields: [el] });
    expect(errorsOf(one({ component: "captcha", key: "c" }))).not.toEqual([]);
    expect(errorsOf(one({ component: "value-control", key: "v" }))).not.toEqual([]);
    expect(errorsOf(one({ component: "output", key: "o", calculation: "1" }))).not.toEqual([]);
    expect(errorsOf(one({ component: "fieldset" }))).not.toEqual([]);
  });

  it("requires key and fields on instances of groups and arrays", () => {
    expect(errorsOf(wire({ fields: [new FieldGroup({ key: "g", fields: [] })] }))).toEqual([]);
    expect(errorsOf({ fields: [{ kind: "array", component: "array", key: "a" }] })).not.toEqual([]);
  });

  it("accepts a form whose patterns were RegExp objects (they serialize as strings)", () => {
    const form = wire(new FormSchema({ fields: [new TextField({ key: "z", pattern: [[/^\d+$/, "digits"]] as never })] }));
    expect(form.fields[0].pattern[0].rule).toBe(String.raw`^\d+$`);
    expect(errorsOf(form)).toEqual([]);
  });

  it("accepts a form-level disabled, as a boolean", () => {
    const fields = [new TextField({ key: "name" })];
    expect(errorsOf(wire(new FormSchema({ disabled: true, fields })))).toEqual([]);
    expect(wire(new FormSchema({ disabled: true, fields })).disabled).toBe(true);
    expect(errorsOf({ ...wire({ fields }), disabled: "yes" })).not.toEqual([]);
  });

  it("accepts a form-level readonly, as a boolean", () => {
    const fields = [new TextField({ key: "name" })];
    expect(errorsOf(wire(new FormSchema({ readonly: true, fields })))).toEqual([]);
    expect(wire(new FormSchema({ readonly: true, fields })).readonly).toBe(true);
    expect(errorsOf({ ...wire({ fields }), readonly: "yes" })).not.toEqual([]);
  });
});
