// QUAL-4: fail when a published @preforms/angular entry point grows past its budget.
//
// Measures each built ESM file in dist/angular minified (esbuild) then gzipped: roughly what
// a user downloads for it. Comments and formatting do not count, so documenting code never
// fails this. It is not a tree-shaken app bundle. Run `pnpm build` first.
//
// Budgets sit about 10% above the size on 2026-11-28. Raise one on purpose, in the same
// change that grows it, so the increase is reviewed. (Before that date the unminified file
// was measured, so older figures do not compare.)
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = fileURLToPath(new URL("../dist/angular/fesm2022/", import.meta.url));

const budgets = {
  "preforms-angular-core.mjs": 29.5 * 1024, // 26.7 kB
  "preforms-angular-native.mjs": 15.5 * 1024, // 14.1 kB (native toggle, autocomplete labels)
  "preforms-angular-material.mjs": 12 * 1024, // 11.0 kB (phone, money, otp, rating, output added)
};

/** The file minified the way an app's build would, without bundling its imports. */
function minify(path) {
  const run = spawnSync(
    "pnpm",
    ["exec", "esbuild", `"${path}"`, "--minify", "--legal-comments=none", "--log-level=warning"],
    { cwd: root, encoding: "utf8", shell: true, maxBuffer: 32 * 1024 * 1024 },
  );
  if (run.status !== 0) {
    console.error(run.stderr);
    console.error(`Could not minify ${path}.`);
    process.exit(1);
  }
  return run.stdout;
}

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
let failed = false;

for (const [file, budget] of Object.entries(budgets)) {
  if (!existsSync(dist + file)) {
    console.error(`Missing ${file}. Run "pnpm build" first.`);
    process.exit(1);
  }

  const size = gzipSync(minify(dist + file), { level: 9 }).length;
  const ok = size <= budget;
  failed ||= !ok;

  console.log(`${ok ? "ok  " : "FAIL"} ${file}: ${kb(size)} minified gzip (budget ${kb(budget)})`);
}

if (failed) {
  console.error("\nAn entry point is over its budget. Shrink it, or raise the budget in scripts/check-size.mjs.");
  process.exit(1);
}
