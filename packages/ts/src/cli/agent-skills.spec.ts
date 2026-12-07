import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUILT_IN_COMPONENTS } from "../schema/validate-form";

// agent-skills/ holds the same instructions for Claude Code and Cursor. They are two files
// because each tool wants its own frontmatter, so this keeps them from drifting apart.
const read = (path: string) =>
  readFileSync(join(process.cwd(), "../../agent-skills", path), "utf-8").replace(/\r\n/g, "\n");
const split = (text: string) => {
  const [, front, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text) ?? [];
  return { front: front ?? "", body: body ?? "" };
};

describe("agent-skills", () => {
  const skill = split(read("build-preforms-form/SKILL.md"));
  const rule = split(read("cursor/preforms-form.mdc"));

  it("has the same instructions for Claude Code and Cursor", () => {
    expect(skill.body.length).toBeGreaterThan(500);
    expect(rule.body).toBe(skill.body);
  });

  it("names the skill and says when to use it", () => {
    expect(skill.front).toMatch(/^name: build-preforms-form$/m);
    const description = /^description: (.+)$/m.exec(skill.front)?.[1] ?? "";
    expect(description).toContain("Preforms");
    expect(rule.front).toContain(`description: ${description}`);
  });

  it("only uses components and commands that exist", () => {
    for (const component of ["input", "select", "button"]) expect(BUILT_IN_COMPONENTS).toContain(component);
    expect(skill.body).toContain("npx @preforms/ts validate");
    expect(skill.body).toContain("node_modules/@preforms/ts/CHEATSHEET.md");
    expect(skill.body).toContain("node_modules/@preforms/ts/schema/form.strict.schema.json");
  });
});
