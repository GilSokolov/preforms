import { describe, expect, it } from "vitest";
import { Captcha, CheckboxGroup, Email, NumberField, Select, TextField, validateValue } from "../index";

const form = [
  { component: "input", key: "email", type: "email", required: true, pattern: ["@", "Needs an @."] },
  { component: "input", key: "age", type: "number", min: 18 },
  { component: "select", key: "plan", options: [{ value: 1, label: "Free" }, { value: 2, label: "Pro" }], required: true },
  { component: "toggle", key: "news" },
  { component: "fieldset", fields: [{ component: "input", key: "name", minLength: 2 }] },
  { component: "group", key: "address", fields: [{ component: "input", key: "zip", required: true }] },
  { component: "array", key: "items", minItems: 1, fields: [{ component: "number", key: "qty", min: 1 }] },
  { component: "button", key: "go", type: "submit" },
];

const found = (r: { errors: { path: string; code: string }[] }) => r.errors.map((e) => `${e.path}:${e.code}`).sort();

describe("validateValue", () => {
  it("types good values", () => {
    const r = validateValue(form, { email: "a@b.c", age: "30", plan: "2", news: "true", name: "Al", address: { zip: "1" }, items: [{ qty: "2" }] });
    expect(r).toMatchObject({ valid: true, errors: [] });
    expect(r.value).toMatchObject({ age: 30, plan: 2, news: true, items: [{ qty: 2 }] });
  });

  it("reports each problem with a path", () => {
    const r = validateValue(form, { email: "nope", age: 5, plan: 9, name: "A", address: {}, items: [{ qty: 0 }], extra: 1 });
    expect(found(r)).toEqual(["address.zip:required", "age:min", "email:pattern", "extra:unknown-field", "items[0].qty:min", "name:minLength", "plan:option"]);
    expect(r.valid).toBe(false);
    expect(r.value).not.toHaveProperty("extra");
  });

  it("flags missing required values and an empty array", () => {
    expect(found(validateValue(form, {}))).toEqual(["address.zip:required", "email:required", "items:minItems", "plan:required"]);
  });

  it("skips hidden and disabled fields", () => {
    const fields = [{ component: "input", key: "a", required: true, hidden: true }, { component: "input", key: "b", required: true, disabled: true }];
    expect(validateValue(fields, {}).valid).toBe(true);
  });

  it("keeps checking the fields after a wrongly typed array or group", () => {
    const fields = [
      { component: "array", key: "items", fields: [{ component: "input", key: "a" }] },
      { component: "checkbox-group", key: "tags", options: ["a"] },
      { component: "input", key: "email", required: true },
    ];
    expect(found(validateValue(fields, { items: "x", tags: 1 }))).toEqual(["email:required", "items:type", "tags:type"]);
  });

  it("rejects a value that is not an object", () => {
    expect(validateValue(form, "x").errors[0]).toMatchObject({ path: "", code: "type" });
  });

  it("accepts a { fields } object", () => {
    expect(validateValue({ fields: form }, { email: "a" }).errors.map((e) => e.code)).not.toContain("unknown-field");
  });

  it("accepts the captcha token and returns it, and requires one", () => {
    const built = [new Captcha({ provider: "turnstile", siteKey: "site" })];
    const json = [{ component: "captcha", provider: "turnstile", siteKey: "site" }];
    for (const fields of [built, json]) {
      expect(validateValue(fields, { captcha: "tok" })).toMatchObject({ valid: true, value: { captcha: "tok" } });
      expect(found(validateValue(fields, {}))).toEqual(["captcha:required"]);
    }
  });

  describe("step", () => {
    const fields = [{ component: "number", key: "n", step: 0.1 }, { component: "number", key: "m", step: 5 }];
    it("accepts a multiple, with decimals compared exactly", () => {
      expect(validateValue(fields, { n: 0.3, m: 15 }).valid).toBe(true);
    });
    it("rejects a value that is not a multiple", () => {
      expect(found(validateValue(fields, { n: 0.25, m: 7 }))).toEqual(["m:step", "n:step"]);
    });
  });

  describe("class-built fields", () => {
    it("checks the fields a server holds", () => {
      const fields = [
        new Email({ key: "email", required: true }),
        new NumberField({ key: "age", min: 18 }),
        new TextField({ key: "code", pattern: [/^[A-Z]{3}$/, "Three capitals."] }),
        new Select({ key: "color", options: [{ value: "red", label: "Red" }] }),
      ];
      const ok = validateValue(fields, { email: "a@b.co", age: "30", code: "ABC", color: "red" });
      expect(ok).toMatchObject({ valid: true, value: { age: 30, code: "ABC", color: "red" } });
      expect(found(validateValue(fields, { age: 3, code: "ab", color: "blue" }))).toEqual(["age:min", "code:pattern", "color:option", "email:required"]);
    });

    it("keeps a RegExp pattern's own message", () => {
      const r = validateValue([new TextField({ key: "code", pattern: [/^\d+$/, "Digits only."] })], { code: "x" });
      expect(r.errors[0]).toMatchObject({ code: "pattern", message: "Digits only." });
    });

    it("checks a checkbox group", () => {
      const group = new CheckboxGroup({ key: "tags", required: true, options: [{ value: "a", label: "A" }, { value: "b", label: "B" }] });
      expect(validateValue([group], { tags: { a: true } }).valid).toBe(true);
      expect(found(validateValue([group], { tags: { c: true } }))).toEqual(["tags.c:option", "tags:required"]);
    });
  });
});
