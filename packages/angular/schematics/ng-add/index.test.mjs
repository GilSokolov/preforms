// Runs the built schematic with Angular's test runner. Plain Node, not Vitest: the runner
// is CommonJS and pulls in an ES-only package that Vitest's loader cannot handle.
// `pnpm test:schematics` builds into .schematics-test first.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { SchematicTestRunner } = require("@angular-devkit/schematics/testing");
const collection = resolve(fileURLToPath(new URL("../../.schematics-test/collection.json", import.meta.url)));

async function workspace() {
  const base = new SchematicTestRunner("@schematics/angular", resolve(dirname(require.resolve("@schematics/angular/package.json")), "collection.json"));
  let tree = await base.runSchematic("workspace", { name: "ws", version: "21.0.0", newProjectRoot: "projects" });
  tree = await base.runSchematic("application", { name: "app", projectRoot: "" }, tree);
  return { runner: new SchematicTestRunner("@preforms/angular", collection), tree };
}
const pkg = (tree) => JSON.parse(tree.readContent("/package.json"));

describe("ng add @preforms/angular", () => {
  it("adds @preforms/ts and the native provider by default", async () => {
    const { runner, tree } = await workspace();
    const out = await runner.runSchematic("ng-add", {}, tree);
    const config = out.readContent("/src/app/app.config.ts");
    assert.match(config, /import \{ provideNativeForms \} from ['"]@preforms\/angular\/native['"]/);
    assert.match(config, /provideNativeForms\(\)/);
    assert.ok(pkg(out).dependencies["@preforms/ts"]);
    assert.equal(pkg(out).dependencies["@angular/material"], undefined);
  });

  it("registers the Material renderer and adds Angular Material", async () => {
    const { runner, tree } = await workspace();
    const out = await runner.runSchematic("ng-add", { renderer: "material" }, tree);
    assert.match(out.readContent("/src/app/app.config.ts"), /provideMaterialForms\(\)/);
    assert.ok(pkg(out).dependencies["@angular/material"]);
  });

  it("keeps a version of @preforms/ts the app already pins", async () => {
    const { runner, tree } = await workspace();
    const p = pkg(tree);
    p.dependencies["@preforms/ts"] = "1.0.3";
    tree.overwrite("/package.json", JSON.stringify(p));
    const out = await runner.runSchematic("ng-add", {}, tree);
    assert.equal(pkg(out).dependencies["@preforms/ts"], "1.0.3");
  });

  it("rejects an unknown project", async () => {
    const { runner, tree } = await workspace();
    await assert.rejects(runner.runSchematic("ng-add", { project: "nope" }, tree), /not in angular\.json/);
  });
});
