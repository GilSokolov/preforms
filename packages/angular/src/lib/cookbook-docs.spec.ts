import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// The cookbook page shows the code of `cookbook.spec.ts`. This fails when a recipe is
// edited in one place and not the other.
const read = (path: string) => readFileSync(resolve(__dirname, path), "utf-8").replace(/\r\n/g, "\n");
const squash = (s: string) => s.replace(/\s+/g, " ").trim();

const spec = read("./cookbook.spec.ts");
const page = read("../../../../docs/cookbook.md");

const regions = new Map(
  [...spec.matchAll(/\/\/#region recipe ([\w-]+)\n([\s\S]*?)\/\/#endregion/g)].map((m) => [m[1], m[2]]),
);
const shown = new Map(
  [...page.matchAll(/<!-- recipe: ([\w-]+) -->\n```ts\n([\s\S]*?)\n```/g)].map((m) => [m[1], m[2]]),
);

describe("docs/cookbook.md", () => {
  it("shows every recipe of the spec, and only those", () => {
    expect([...shown.keys()].sort()).toEqual([...regions.keys()].sort());
  });

  it.each([...regions.keys()])("recipe %s matches the spec", (name) => {
    expect(squash(shown.get(name) ?? "")).toBe(squash(regions.get(name)!));
  });
});
