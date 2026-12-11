import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

// A11Y-1: run axe on every example page and write a report. This does not fail on
// violations yet: A11Y-2 to A11Y-4 fix them, then a baseline can turn this into a gate.
// A page that cannot load or be scanned does fail.
//
// Routes come from the sidebar's example links, so a new example is covered
// without touching this file. Output: a11y-report/axe-report.json (and a summary line
// per page in the test output).
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"];

interface PageReport {
  route: string;
  violations: {
    id: string;
    impact: string | null | undefined;
    help: string;
    nodes: number;
    targets: string[];
  }[];
}

test("axe: every example page", async ({ page }) => {
  test.setTimeout(240_000);

  await page.goto("/examples/basic-form");
  const hrefs = await page
    .locator('a[href^="/examples/"]:not([href$=".md"])')
    .evaluateAll((links) =>
      links.map((a) => (a as HTMLAnchorElement).getAttribute("href") ?? ""),
    );
  const routes = [...new Set(hrefs)];

  expect(routes.length, "the sidebar lists the examples").toBeGreaterThan(10);

  const reports: PageReport[] = [];

  for (const route of routes) {
    await page.goto(route);
    // Fields resolve in an async ngOnInit; wait for the form to render and settle.
    // Not every example draws a <preforms> (the generate-form one is a custom page), so the
    // heading is what proves the page loaded; a form, when there is one, gets a moment to render.
    await page.locator("h1").first().waitFor();
    await page
      .locator("preforms")
      .first()
      .waitFor({ state: "attached", timeout: 3000 })
      .catch(() => undefined);
    await page.waitForTimeout(500);

    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();

    reports.push({
      route,
      violations: violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
      })),
    });
  }

  mkdirSync("a11y-report", { recursive: true });
  writeFileSync("a11y-report/axe-report.json", JSON.stringify(reports, null, 2));

  for (const r of reports) {
    const summary = r.violations.map((v) => `${v.id}(${v.nodes})`).join(", ");
    console.log(`${r.route}: ${r.violations.length} rule(s) ${summary}`);
  }
});
