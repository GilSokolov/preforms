import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { validateForm } from "./validate-form";

// docs/cookbook-json.md is meant to be pasted into prompts, so each recipe must be a form the
// strict schema and `validateForm` accept. (The angular spec renders them.)
const page = readFileSync(join(process.cwd(), "../../docs/cookbook-json.md"), "utf-8").replace(/\r\n/g, "\n");
const recipes = [...page.matchAll(/<!-- recipe: ([\w-]+) -->\n```json\n([\s\S]*?)\n```/g)].map(
  ([, name, json]) => [name, JSON.parse(json!)] as const,
);
const schema = JSON.parse(readFileSync(join(process.cwd(), "schema/form.strict.schema.json"), "utf-8"));
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);

describe("docs/cookbook-json.md", () => {
  it("has the recipes it lists", () => {
    expect(recipes.map(([name]) => name)).toEqual([
      "login", "signup", "username", "dependent-select", "show-hide", "state-flags", "order-lines", "autosave",
    ]);
  });

  it.each(recipes)("%s matches the strict schema and validateForm", (_name, fields) => {
    const form = { id: "recipe", fields };
    expect(validate(form), JSON.stringify(validate.errors)).toBe(true);
    expect(validateForm(fields, { json: true })).toEqual([]);
  });
});
