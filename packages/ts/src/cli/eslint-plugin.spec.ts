import { Linter } from "eslint";
import { describe, expect, it } from "vitest";
// @ts-expect-error the plugin is plain JS next to the sources
import plugin from "../../eslint/index.js";

const lint = (code: string) => {
  const linter = new Linter();
  return linter
    .verify(code, [
      {
        files: ["**/*.ts"],
        languageOptions: { ecmaVersion: 2022, sourceType: "module" },
        plugins: { preforms: plugin },
        rules: { "preforms/for-key-exists": "warn" },
      },
    ], "form.ts")
    .map((m) => m.message);
};

describe("eslint-plugin for-key-exists", () => {
  it("passes when every name in `for` is a key in the form", () => {
    expect(
      lint(`const f = [
        new NumberField({ key: "price" }),
        new NumberField({ key: "qty" }),
        new OutputField({ key: "total", for: ["price", "qty"], calculation: "price * qty" }),
      ];`),
    ).toEqual([]);
  });

  it("warns on a name no field has", () => {
    const said = lint(`const f = [
      new NumberField({ key: "price" }),
      new OutputField({ key: "total", for: ["price", "qty"], calculation: "price * qty" }),
    ];`);
    expect(said).toEqual(['No field in this form has the key "qty", so this output never recalculates.']);
  });

  it("checks a path by the key it starts with and reads keys inside groups and array rows", () => {
    expect(
      lint(`const f = [
        new FieldArray({ key: "items", fields: [new NumberField({ key: "price" }), new OutputField({ key: "sub", for: ["price"] })] }),
        new OutputField({ key: "total", for: ["items[0].price", "items"] }),
      ];`),
    ).toEqual([]);
    expect(lint(`const f = [{ component: "number", key: "a" }, { component: "output", key: "o", for: ["b.c"] }];`)).toHaveLength(1);
  });

  it("leaves a fragment with no keys alone", () => {
    expect(lint(`const f = [new OutputField({ for: ["x"] })];`)).toEqual([]);
  });
});
