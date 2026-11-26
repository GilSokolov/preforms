import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error a plain .mjs script with no types
import { renderPage } from "../../../../scripts/theming-docs.mjs";

// docs/theming.md is generated from the `var(--preforms-*)` calls in the library's styles.
// This fails when a token is added, removed or given another default and the page was not
// regenerated: run `pnpm docs:theming`.
describe("docs/theming.md", () => {
  it("lists every token the library reads, with its default", () => {
    const page = readFileSync(resolve(__dirname, "../../../../docs/theming.md"), "utf-8").replace(/\r\n/g, "\n");
    expect(page).toBe(renderPage());
  });
});
