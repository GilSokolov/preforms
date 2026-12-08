// AIDOC-4: every public value export should carry a TSDoc `@example` that compiles.
//
//   node scripts/check-doc-examples.mjs            check: compile every example, and fail when
//                                                  an entry point has fewer examples than the baseline
//   node scripts/check-doc-examples.mjs --update   write the current counts as the new baseline
//   node scripts/check-doc-examples.mjs --missing  list the exports that still have no example
//
// An example may leave out its imports: names it uses that an entry point exports are
// imported for it. It is compiled as a module, so it must type-check, not run.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const baselineFile = join(root, "scripts", "doc-examples-baseline.json");
const ENTRIES = [
  ["@preforms/ts", "packages/ts/src/index.ts"],
  ["@preforms/ts/external", "packages/ts/src/external/index.ts"],
  ["@preforms/angular/core", "packages/angular/src/lib/core/index.ts"],
  ["@preforms/angular/native", "packages/angular/src/lib/native/index.ts"],
  ["@preforms/angular/material", "packages/angular/src/lib/material/index.ts"],
  ["@preforms/angular/testing", "packages/angular/src/lib/testing/index.ts"],
];

const cfg = ts.readConfigFile(join(root, "tsconfig.docs.json"), ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, root);
const options = {
  ...parsed.options,
  baseUrl: root,
  paths: {
    ...parsed.options.paths,
    "@preforms/angular/native": ["./packages/angular/src/lib/native/index.ts"],
    "@preforms/angular/material": ["./packages/angular/src/lib/material/index.ts"],
    "@preforms/angular/testing": ["./packages/angular/src/lib/testing/index.ts"],
  },
};
const program = ts.createProgram(ENTRIES.map(([, f]) => join(root, f)), options);
const checker = program.getTypeChecker();

const VALUE = ts.SymbolFlags.Value;
const exportsOf = (file) => {
  const sf = program.getSourceFile(join(root, file));
  const mod = sf && checker.getSymbolAtLocation(sf);
  return mod ? checker.getExportsOfModule(mod) : [];
};

const all = new Map(); // entry -> [{ name, examples: string[] }]
const nameToEntry = new Map();
for (const [spec, file] of ENTRIES) {
  const list = [];
  for (const sym of exportsOf(file)) {
    const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    if (!(target.flags & VALUE)) continue; // types and interfaces are not runnable
    const tags = target.getJsDocTags(checker);
    if (tags.some((t) => t.name === "internal")) continue;
    const examples = tags
      .filter((t) => t.name === "example")
      .map((t) => ts.displayPartsToString(t.text))
      .filter((t) => t.trim());
    list.push({ name: sym.name, examples });
    if (!nameToEntry.has(sym.name)) nameToEntry.set(sym.name, spec);
  }
  all.set(spec, list);
}

const strip = (text) => text.replace(/^\s*```\w*\s*\n?/, "").replace(/\n?\s*```\s*$/, "");

// Compile every example as its own module.
const dir = join(root, ".doc-examples");
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const files = new Map(); // path -> label
let n = 0;
for (const [spec, list] of all) {
  for (const { name, examples } of list) {
    for (const ex of examples) {
      const code = strip(ex);
      const used = new Map();
      for (const [other, from] of nameToEntry) {
        const word = new RegExp(String.raw`\b${other}\b`);
        const imported = new RegExp(String.raw`^\s*import\b[^;]*\b${other}\b`, "m");
        if (word.test(code) && !imported.test(code)) {
          if (!used.has(from)) used.set(from, []);
          used.get(from).push(other);
        }
      }
      const imports = [...used].map(([from, names]) => `import { ${names.join(", ")} } from "${from}";`).join("\n");
      const path = join(dir, `ex${n++}.ts`);
      writeFileSync(path, `${imports}\n${code}\nexport {};\n`);
      files.set(path, `${spec} ${name}`);
    }
  }
}
const exProgram = ts.createProgram([...files.keys()], { ...options, noUnusedLocals: false });
const failures = [];
for (const path of files.keys()) {
  const sf = exProgram.getSourceFile(path);
  const diags = [...exProgram.getSyntacticDiagnostics(sf), ...exProgram.getSemanticDiagnostics(sf)];
  if (diags.length) {
    const d = diags[0];
    const pos = sf.getLineAndCharacterOfPosition(d.start ?? 0);
    failures.push(`${files.get(path)}: line ${pos.line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`);
  }
}
rmSync(dir, { recursive: true, force: true });

const counts = {};
for (const [spec, list] of all) counts[spec] = { exports: list.length, withExample: list.filter((e) => e.examples.length).length };

if (process.argv.includes("--missing")) {
  for (const [spec, list] of all) {
    console.log(`\n${spec}`);
    for (const e of list) if (!e.examples.length) console.log(`  ${e.name}`);
  }
}
console.log("entry point".padEnd(30), "with example / value exports");
for (const [spec, c] of Object.entries(counts)) console.log(spec.padEnd(30), `${c.withExample} / ${c.exports} (${Math.round((100 * c.withExample) / c.exports)}%)`);

if (process.argv.includes("--update")) {
  writeFileSync(baselineFile, JSON.stringify(Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, v.withExample])), null, 2) + "\n");
  console.log("baseline written");
}
let bad = false;
if (failures.length) {
  bad = true;
  console.error(`\n${failures.length} example(s) do not compile:`);
  for (const f of failures) console.error("  " + f);
}
try {
  const base = JSON.parse(readFileSync(baselineFile, "utf-8"));
  for (const [spec, c] of Object.entries(counts))
    if (c.withExample < (base[spec] ?? 0)) {
      bad = true;
      console.error(`\n${spec} has ${c.withExample} examples, the baseline is ${base[spec]}`);
    }
} catch {
  /* no baseline yet */
}
process.exit(bad ? 1 : 0);
