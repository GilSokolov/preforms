import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ComparisonOperator, FieldEventType, FormEventType, TriggerAction } from "../core";
import { normalizeForm } from "./normalize-form";
import { BUILT_IN_COMPONENTS, validateForm } from "./validate-form";

// CHEATSHEET.md ships in the package for people and models that write forms. It is written by
// hand, so this fails when the code gains a component, action, event or operator it lacks.
const sheet = readFileSync(join(process.cwd(), "CHEATSHEET.md"), "utf-8");
const mentions = (name: string) => sheet.includes(`\`${name}\``) || sheet.includes(`"${name}"`);

describe("CHEATSHEET.md", () => {
  it.each([
    ["component", BUILT_IN_COMPONENTS],
    ["trigger action", Object.values(TriggerAction)],
    ["field event", Object.values(FieldEventType)],
    ["form event", Object.values(FormEventType)],
    ["operator", Object.values(ComparisonOperator)],
  ])("names every %s", (_what, names) => {
    expect((names as string[]).filter((n) => !mentions(n))).toEqual([]);
  });

  it("has an example form that validates as JSON", () => {
    const json = sheet.split("```json")[1].split("```")[0];
    // The example leaves `id` out, as the page tells authors to: `normalizeForm` fills it.
    expect(validateForm(normalizeForm(JSON.parse(json)), { json: true })).toEqual([]);
  });
});
