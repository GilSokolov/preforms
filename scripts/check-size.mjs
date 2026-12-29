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
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = fileURLToPath(new URL("../dist/angular/fesm2022/", import.meta.url));

const budgets = {
  "preforms-angular-core.mjs": 36 * 1024, // 32.8 kB (multiple autocomplete base; `list` rows: the summary card's template and styles)
  "preforms-angular-native.mjs": 15.5 * 1024, // 14.1 kB (native toggle, autocomplete labels)
  "preforms-angular-material.mjs": 14 * 1024, // 12.7 kB (multiple autocomplete listbox; phone, money, otp, rating, output added)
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

// PERF-5: the renderers are separate chunks. An app that imports `native` must not receive
// `material` (or the reverse), and `core` must not import either, so each entry point may
// import only what is listed here. A new import between entry points fails the build.
const allowed = {
  "preforms-angular-core.mjs": [],
  "preforms-angular-native.mjs": ["@preforms/angular/core"],
  "preforms-angular-material.mjs": ["@preforms/angular/core"],
};
for (const [file, may] of Object.entries(allowed)) {
  const source = readFileSync(dist + file, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""); // comments hold @example imports
  const imports = [...new Set([...source.matchAll(/(?:from|import)\s*\(?\s*['"](@preforms\/[^'"]+)['"]/g)].map((m) => m[1]))];
  const extra = imports.filter((name) => name !== "@preforms/ts" && !may.includes(name));
  failed ||= extra.length > 0;
  console.log(
    `${extra.length ? "FAIL" : "ok  "} ${file}: imports ${imports.join(", ") || "no entry point"}` +
      (extra.length ? ` (not allowed: ${extra.join(", ")})` : ""),
  );
}

if (failed) {
  console.error("\nAn entry point is over its budget, or imports one it should not. Shrink it, or raise the budget in scripts/check-size.mjs.");
  process.exit(1);
}
