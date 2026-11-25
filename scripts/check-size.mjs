// QUAL-4: fail when a published @preforms/angular entry point grows past its budget.
//
// Measures the gzip size of the built ESM file in dist/angular (what a consumer's bundler
// receives), not a tree-shaken app bundle. Run `pnpm build` first.
//
// Budgets sit about 10% above the size on 2026-11-20. Raise one on purpose, in the same
// change that grows it, so the increase is reviewed.
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/angular/fesm2022/", import.meta.url));

const budgets = {
  // 34.5 kB (2026-11-23). Was 31 kB at UX-6; the dirty guard, `state` signals, `[disabled]`/
  // `[readonly]`, `[(value)]`, `setErrors`, the form events, `touchAll` and `fieldState`
  // added about 4 kB over 12 commits without a raise, so this one covers them all.
  "preforms-angular-core.mjs": 38 * 1024,
  "preforms-angular-native.mjs": 11.5 * 1024, // 11.4 kB (select chips added 0.7, with the options now inline in each select)
  "preforms-angular-material.mjs": 10.5 * 1024, // 10.4 kB (select chips added 0.7)
};

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
let failed = false;

for (const [file, budget] of Object.entries(budgets)) {
  let source;
  try {
    source = readFileSync(dist + file);
  } catch {
    console.error(`Missing ${file}. Run "pnpm build" first.`);
    process.exit(1);
  }

  const size = gzipSync(source, { level: 9 }).length;
  const ok = size <= budget;
  failed ||= !ok;

  console.log(`${ok ? "ok  " : "FAIL"} ${file}: ${kb(size)} gzip (budget ${kb(budget)})`);
}

if (failed) {
  console.error("\nAn entry point is over its budget. Shrink it, or raise the budget in scripts/check-size.mjs.");
  process.exit(1);
}
