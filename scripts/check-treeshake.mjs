// PERF-4: fail when importing one field pulls other fields into a bundle.
//
// Bundles tiny fixtures against the built `@preforms/ts` (run `pnpm build` first, or use
// `pnpm treeshake`) with esbuild, minified, the way an app's bundler would. Two rules per
// fixture: the output holds none of the `component` strings of fields the fixture never
// imports, and its gzip size stays under a budget.
//
// What it does not cover: `@preforms/angular/native` and `/material` ship every renderer on
// purpose (`provideNativeForms()` registers them all), and `check-size.mjs` budgets those.
// It also shows the library's ESM shakes, not what a given app's Angular build does with it.
//
// Budgets sit about 10% above the size on 2026-11-27. Raise one on purpose, in the same
// change that grows it.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("..", import.meta.url));
const ts = join(root, "packages/ts/dist");

// The `component` string of fields no fixture imports. A string literal survives
// minification, a class name does not.
const others = ["otp", "phone", "rating", "money", "date-range", "captcha", "meter", "autocomplete"];

const fixtures = [
  {
    name: "one field (Email) from @preforms/ts",
    source: `import { Email } from "@preforms/ts"; console.log(new Email());`,
    budget: 4.4 * 1024, // 4.0 kB
  },
  {
    name: "one field and a button from @preforms/ts",
    source: `import { Email, Submit } from "@preforms/ts"; console.log([new Email(), new Submit("Go")]);`,
    budget: 5 * 1024,
  },
];

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
const dir = mkdtempSync(join(tmpdir(), "preforms-treeshake-"));
let failed = false;

try {
  fixtures.forEach((fixture, i) => {
    const entry = join(dir, `fixture-${i}.mjs`);
    const out = join(dir, `fixture-${i}.out.js`);
    writeFileSync(entry, fixture.source);

    const run = spawnSync(
      "pnpm",
      [
        "exec", "esbuild", entry, "--bundle", "--minify", "--format=esm", "--log-level=warning",
        `--alias:@preforms/ts=${join(ts, "index.js")}`,
        `--outfile=${out}`,
      ],
      { cwd: root, encoding: "utf8", shell: true },
    );
    if (run.status !== 0) {
      console.error(run.stdout, run.stderr);
      console.error(`Could not bundle "${fixture.name}". Run "pnpm build" first.`);
      process.exit(1);
    }

    const output = readFileSync(out, "utf8");
    const size = gzipSync(output, { level: 9 }).length;
    const leaked = others.filter((c) => output.includes(`"${c}"`) && !fixture.source.includes(c));
    const ok = size <= fixture.budget && leaked.length === 0;
    failed ||= !ok;

    console.log(`${ok ? "ok  " : "FAIL"} ${fixture.name}: ${kb(size)} gzip (budget ${kb(fixture.budget)})`);
    if (leaked.length) console.log(`     unused fields in the bundle: ${leaked.join(", ")}`);
  });
} finally {
  rmSync(dir, { recursive: true, force: true });
}

if (failed) {
  console.error("\nUnused code is reaching the bundle, or a bundle grew past its budget.");
  process.exit(1);
}
