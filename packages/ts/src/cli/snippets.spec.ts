import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as preforms from "../index";
import { validateForm } from "../schema/validate-form";

// snippets/preforms.code-snippets: the TypeScript snippets must name real exports, and the
// JSON ones must be fields `validateForm` accepts, so a snippet never goes stale.
interface Snippet {
  prefix: string;
  scope: string;
  body: string[];
}
const snippets = Object.entries(
  JSON.parse(readFileSync(join(process.cwd(), "snippets/preforms.code-snippets"), "utf-8")) as Record<string, Snippet>,
);
/** The text a snippet inserts when the user accepts every placeholder as it is. */
const expand = (body: string[]) =>
  body.join("\n").replace(/\$\{\d+:((?:[^}\\]|\\.)*)\}/g, "$1").replace(/\$\d+/g, "");

describe("VS Code snippets", () => {
  it("has unique prefixes starting with pf-", () => {
    const prefixes = snippets.map(([, s]) => `${s.scope}:${s.prefix}`);
    expect(new Set(prefixes).size).toBe(prefixes.length);
    for (const [, s] of snippets) expect(s.prefix).toMatch(/^pf-[a-z-]+$/);
  });

  it("names only classes @preforms/ts exports", () => {
    for (const [name, s] of snippets.filter(([, s]) => s.scope === "typescript")) {
      for (const m of expand(s.body).matchAll(/new (\w+)\(/g)) {
        expect(Object.keys(preforms), name).toContain(m[1]);
      }
    }
  });

  it("builds JSON fields that validate", () => {
    for (const [name, s] of snippets.filter(([, s]) => s.scope === "json,jsonc")) {
      const text = expand(s.body).replace(/,\s*$/, "");
      const isTrigger = text.trimStart().startsWith('"triggers"');
      const node = JSON.parse(isTrigger ? `{ "component": "input", "key": "a", "id": "a", ${text} }` : text);
      const other = { component: "input", key: "other-id", id: "other-id" };
      const issues = validateForm([node, other], { json: true }).filter((i) => i.severity === "error");
      expect(issues, name).toEqual([]);
    }
  });
});
