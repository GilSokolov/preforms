// Compiles the ng-add schematic to CommonJS in dist/angular/schematics (the Angular CLI
// loads schematics with require) and copies the JSON files next to it. Run after ng-packagr,
// which empties dist/angular.
import { spawnSync } from "node:child_process";
import { cpSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
// An optional argument picks another folder (the test uses a scratch one).
const out = process.argv[2] ? resolve(process.argv[2]) : here("../../../dist/angular/schematics");

const tsc = spawnSync("pnpm", ["exec", "tsc", "-p", here("tsconfig.json"), "--outDir", out], { stdio: "inherit", shell: true });
if (tsc.status !== 0) process.exit(tsc.status ?? 1);

cpSync(here("collection.json"), `${out}/collection.json`);
cpSync(here("ng-add/schema.json"), `${out}/ng-add/schema.json`);
// The package is "type": "module"; this folder is CommonJS.
writeFileSync(`${out}/package.json`, '{ "type": "commonjs" }\n');
