import Ajv2020 from "ajv/dist/2020.js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { normalizeForm, validateForm } from "../index";
import { scriptedModel } from "../../../../example-app/src/app/examples/generate-form/scripted-model";

// docs/generate-form.md shows the loop that example-app/.../generate-form.ts runs in the demo.
// This keeps the page and the code equal, and checks the demo's forms against the strict
// JSON Schema (a validator that builds code, so it stays out of the browser example).
const root = join(process.cwd(), "../..");
const read = (path: string) => readFileSync(join(root, path), "utf-8").replace(/\r\n/g, "\n");
const region = (text: string) => /\/\/#region generate-form\n([\s\S]*?)\n\/\/#endregion/.exec(text)?.[1];

const doc = read("docs/generate-form.md");
const strict = JSON.parse(read("packages/ts/schema/form.strict.schema.json"));
const validateStrict = new Ajv2020({ allErrors: true, strict: false }).compile(strict);

describe("docs/generate-form.md", () => {
  it("shows the code of the example's loop, unchanged", () => {
    const code = region(read("example-app/src/app/examples/generate-form/generate-form.ts"));
    expect(code).toBeDefined();
    const block = [...doc.matchAll(/```ts\n([\s\S]*?)\n```/g)].map((m) => m[1]).find((b) => b!.includes("export async function generateForm"));
    expect(block).toBe(code);
  });

  it("has the strict-schema check it recommends: it names a misspelled setting", () => {
    expect(doc).toContain("form.strict.schema.json");
    const typo = { fields: [{ component: "input", key: "a", id: "a", lable: "A" }] };
    expect(validateStrict(typo)).toBe(false);
    expect(JSON.stringify(validateStrict.errors)).toContain("lable");
  });
});

describe("the demo's scripted model", () => {
  const ask = async (prompt: string, repaired: boolean) =>
    JSON.parse(
      await scriptedModel({
        system: "",
        schema: {},
        messages: repaired
          ? [{ role: "user", content: prompt }, { role: "assistant", content: "" }, { role: "user", content: "fix" }]
          : [{ role: "user", content: prompt }],
      }),
    );

  it.each(["A signup form", "Collect feedback"])("%s: first answer is wrong, the repair is valid", async (prompt) => {
    const first = normalizeForm(await ask(prompt, false));
    expect(validateForm(first, { json: true }).map((i) => i.code)).toEqual(["unknown-trigger-target", "unknown-trigger-target"]);
    const fixed = normalizeForm(await ask(prompt, true));
    expect(validateForm(fixed, { json: true })).toEqual([]);
    expect(validateStrict(await ask(prompt, true)), JSON.stringify(validateStrict.errors)).toBe(true);
  });
});
