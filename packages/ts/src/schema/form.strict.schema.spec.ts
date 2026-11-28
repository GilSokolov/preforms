import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  Address,
  Aggregate,
  Autocomplete,
  Captcha,
  Caption,
  Checkbox,
  CheckboxGroup,
  Details,
  Dialog,
  Divider,
  Email,
  ErrorSummary,
  FieldArray,
  FieldGroup,
  Fieldset,
  FileField,
  FormActions,
  FormGrid,
  FormImage,
  FormRow,
  FormSchema,
  ImageField,
  Link,
  List,
  Meter,
  Money,
  NumberField,
  Otp,
  OutputField,
  Phone,
  Radio,
  Rating,
  Reset,
  Select,
  Spacer,
  Submit,
  DateField,
  DateRange,
  TextField,
  Textarea,
  Title,
  Toggle,
  ValueControl,
} from "../index";
import { BUILT_IN_COMPONENTS } from "./validate-form";
// @ts-expect-error a plain ES module with no types
import { buildStrictSchema } from "../../scripts/build-strict-schema.mjs";

const file = join(process.cwd(), "schema/form.strict.schema.json");
const schema = JSON.parse(readFileSync(file, "utf-8"));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);

const errorsOf = (value: unknown) => {
  validate(value);
  return (validate.errors ?? []).map((e) => `${e.instancePath} ${e.message}`);
};

/** What a model would write: the JSON of a class-built form, without the derived `kind`. */
const wire = (value: unknown): unknown =>
  JSON.parse(JSON.stringify(value), (k, v) => (k === "kind" ? undefined : v));

describe("form.strict.schema.json", () => {
  it("is itself a valid JSON Schema", () => {
    expect(new Ajv2020({ strict: false }).validateSchema(schema)).toBe(true);
  });

  it("is what `pnpm build:schema` writes", () => {
    expect(schema).toEqual(JSON.parse(JSON.stringify(buildStrictSchema())));
  });

  it("has a definition for every built-in component the renderer draws", () => {
    const defined = Object.keys(schema.$defs)
      .filter((k) => k.startsWith("element:"))
      .map((k) => k.slice("element:".length));
    // `value-control` and `captcha` are drawn by their own entries; both are in the union.
    const missing = BUILT_IN_COMPONENTS.filter((c) => !defined.includes(c));
    expect(missing).toEqual([]);
  });

  it("resolves every $ref", () => {
    const refs: string[] = [];
    JSON.stringify(schema, (k, v) => (k === "$ref" ? refs.push(v) && v : v));
    for (const r of refs) expect(schema.$defs[r.replace("#/$defs/", "")], r).toBeDefined();
  });
});

// What strict structured-output modes accept: closed objects, anyOf, no conditionals, no bounds.
describe("form.strict.schema.json stays inside the strict subset", () => {
  const ALLOWED = new Set([
    "$schema", "$id", "$defs", "$ref", "title", "description", "type", "enum", "const",
    "properties", "required", "additionalProperties", "items", "anyOf",
  ]);

  const problems: string[] = [];
  const check = (node: Record<string, unknown>, path: string) => {
    for (const [key, value] of Object.entries(node)) {
      if (!ALLOWED.has(key)) problems.push(`${path}: keyword "${key}" is not allowed`);
      if (key === "properties") {
        for (const [name, sub] of Object.entries(value as Record<string, Record<string, unknown>>)) {
          check(sub, `${path}.${name}`);
        }
      } else if (key === "$defs") {
        for (const [name, sub] of Object.entries(value as Record<string, Record<string, unknown>>)) {
          check(sub, `${path}/${name}`);
        }
      } else if (key === "items") check(value as Record<string, unknown>, `${path}[]`);
      else if (key === "anyOf") (value as Record<string, unknown>[]).forEach((s, i) => check(s, `${path}|${i}`));
    }
    if (node["type"] === "object" && node["additionalProperties"] !== false) {
      problems.push(`${path}: object is not closed`);
    }
    const hasShape = ["type", "enum", "const", "$ref", "anyOf"].some((k) => k in node);
    if (!hasShape && path !== "") problems.push(`${path}: schema says nothing about its value`);
  };
  check(schema, "");

  it("uses only keywords strict modes support", () => {
    expect(problems.filter((p) => p.includes("keyword"))).toEqual([]);
  });

  it("closes every object", () => {
    expect(problems.filter((p) => p.includes("not closed"))).toEqual([]);
  });

  it("types every value", () => {
    expect(problems.filter((p) => p.includes("says nothing"))).toEqual([]);
  });

  it("has no function-valued setting a model could be asked for", () => {
    expect(JSON.stringify(schema)).not.toMatch(/"(calculationFn|validator|condition_fn)"/);
  });
});

describe("form.strict.schema.json accepts forms from the real classes", () => {
  const forms: Record<string, () => unknown[]> = {
    "text inputs": () => [
      new TextField({ key: "name", required: true, minLength: 2, maxLength: 40, placeholder: "Ann" }),
      new Email(),
      new NumberField({ key: "age", min: 0, max: 120 }),
      new Textarea({ key: "bio", rows: 4 }),
      new DateField({ key: "when" }),
      new ImageField({ key: "go", src: "/go.png", alt: "Go", width: 10, height: 10 } as never),
    ],
    "choice controls": () => [
      new Select({ key: "color", options: ["red", { value: "b", label: "Blue" }], chips: true, multiple: true }),
      new Radio("plan", ["free", "pro"]),
      new Checkbox({ key: "terms" }),
      new Toggle({ key: "on" }),
      new CheckboxGroup("interests", ["music", "sports"], ["music"]),
      new Autocomplete("city", ["Oslo", "Rome"], { maxSuggestions: 5 }),
    ],
    "specialised controls": () => [
      new Money({ key: "price", currency: "EUR", locale: "nl-NL" } as never),
      new Phone({ key: "tel", defaultCountry: "NL", countries: ["NL", "DE"] }),
      new Otp({ key: "code", length: 6 } as never),
      new Rating({ key: "stars", max: 5 }),
      new Meter({ key: "level", low: 1, high: 9, optimum: 5 } as never),
      new FileField({ key: "doc", accept: ".pdf", maxSize: 100, maxFiles: 2, multiple: true } as never),
      new OutputField({ key: "total", for: ["a"], calculation: "a * 2" }),
      new Captcha({ provider: "turnstile", siteKey: "k" }),
      new ValueControl({ key: "v", control: "star-rating", value: 3 }),
      new DateRange({ key: "stay" } as never),
    ],
    "groups, arrays and containers": () => [
      new FieldGroup({ key: "address", fields: [new TextField({ key: "city" })] }),
      new FieldArray({
        key: "lines",
        minItems: 1,
        fields: [new TextField({ key: "qty" })],
        aggregates: [Aggregate.sum({ field: "qty", value: 10, operator: "lte" })],
        uniqueBy: "qty" as never,
      }),
      new FormRow({ fields: [new TextField({ key: "a" })], gap: "1rem" }),
      new FormGrid({ fields: [new TextField({ key: "b" })], columns: "1fr 1fr" } as never),
      new FormActions([new Submit({ label: "Go" }), new Reset({ label: "Clear" })]),
      new Fieldset("Legend", [new TextField({ key: "c" })]),
      new Details({ label: "More", fields: [new TextField({ key: "d" })] } as never),
      new Dialog({ id: "dlg", fields: [new TextField({ key: "e" })], closeBtn: true } as never),
      new ErrorSummary({ title: "Fix these" }),
    ],
    "decorative fields and buttons": () => [
      new Title("Order"),
      new Caption("Hello"),
      new Divider(),
      new Spacer(),
      new List(["one", "two"]),
      new Link({ href: "/terms", label: "Terms", target: "_blank" }),
      new FormImage({ src: "/a.png", alt: "A", width: "10px" }),
      new Submit({ label: "Send" }),
    ],
    "semantic fields": () => [new Address()],
  };

  for (const [name, make] of Object.entries(forms)) {
    it(name, () => {
      expect(errorsOf(wire({ fields: make() }))).toEqual([]);
    });
  }

  it("accepts a whole form with triggers of each kind", () => {
    const form = new FormSchema({
      id: "order",
      title: "Order",
      method: "post",
      action: "/api/orders",
      triggers: [{ on: "submit", do: "reset" }],
      fields: [
        new Select({
          key: "type",
          options: ["a", "b"],
          triggers: [
            {
              on: "init",
              do: "fetch",
              fetchUrl: "/api/types",
              mode: "patch",
              projection: { target: "options", select: "results" },
            },
            { on: "change", do: "toggle", target: "name", toggle: ["hidden"], condition: { operator: "eq", value: "b" } },
            { on: "change", do: "update", target: "name", state: { disabled: true } },
            { on: "blur", do: "validate", validation: { compareTo: "name", operator: "eq" } },
            { on: "change", do: "validateAsync", fetchUrl: "/api/check/$value" },
            { on: "click", do: "openDialog", target: "dlg" },
            { on: "init", do: "load", protocol: "storage", key: "draft" },
            { on: "change", do: "submit", skipValidation: true },
          ] as never,
        }),
        new TextField({ key: "name" }),
      ],
    });
    expect(errorsOf(wire(form))).toEqual([]);
  });

  it("accepts a JSON condition on another field", () => {
    const form = {
      fields: [
        {
          component: "input",
          key: "a",
          triggers: [
            { on: "change", do: "toggle", target: "a", toggle: ["hidden"], condition: { field: "b", operator: "notEmpty" } },
          ],
        },
      ],
    };
    expect(errorsOf(form)).toEqual([]);
  });
});

describe("form.strict.schema.json rejects what a model should not write", () => {
  const bad = (field: unknown) => errorsOf({ fields: [field] });

  it("a setting the component does not take", () => {
    // Controls share one set of settings, so a checkbox does take `maxLength`; the kinds do not mix.
    expect(bad({ component: "input", key: "x", fields: [] })).not.toEqual([]);
    expect(bad({ component: "input", key: "x", href: "/a" })).not.toEqual([]);
    expect(bad({ component: "button", type: "submit", options: ["a"] })).not.toEqual([]);
    expect(bad({ component: "group", key: "g", fields: [], maxLength: 3 })).not.toEqual([]);
    expect(bad({ component: "divider", options: ["a"] })).not.toEqual([]);
  });

  it("an unknown component, and a missing one", () => {
    expect(bad({ component: "editor", key: "body" })).not.toEqual([]);
    expect(bad({ key: "x" })).not.toEqual([]);
  });

  it("an unknown property anywhere, with its path", () => {
    const errors = errorsOf({ fields: [{ component: "input", key: "x", colour: "red" }], extra: 1 });
    expect(errors.join("\n")).toContain("additional properties");
  });

  it("a required setting that is missing", () => {
    expect(bad({ component: "captcha", provider: "turnstile" })).not.toEqual([]);
    expect(bad({ component: "output", key: "t", for: ["a"] })).not.toEqual([]);
    expect(bad({ component: "button", label: "Go" })).not.toEqual([]);
  });

  it("a trigger without what its action needs, or of an unknown action", () => {
    const field = (trigger: unknown) => ({ component: "input", key: "x", triggers: [trigger] });
    expect(bad(field({ on: "change", do: "fetch" }))).not.toEqual([]);
    expect(bad(field({ on: "change", do: "update", target: "y" }))).not.toEqual([]);
    expect(bad(field({ on: "change", do: "explode" }))).not.toEqual([]);
    expect(bad(field({ on: "change", do: "open_dialog", target: "d" }))).not.toEqual([]);
  });

  it("a wrongly typed setting, and a function-shaped condition", () => {
    expect(bad({ component: "input", key: "x", required: "yes" })).not.toEqual([]);
    const trigger = { on: "change", do: "validate", condition: { code: "return true" } };
    expect(bad({ component: "input", key: "x", triggers: [trigger] })).not.toEqual([]);
  });

  it("a form with no fields", () => {
    expect(errorsOf({})).not.toEqual([]);
  });
});
