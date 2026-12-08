import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { checkRegression, scoreForm, type CorpusEntry, type Score, type ScoreRun } from "./eval";

/**
 * `pnpm eval`: scores forms against `evals/corpus.json` and prints the result.
 *
 *   pnpm eval                      score evals/forms/<id>.json for every entry that has one
 *   pnpm eval --gen "<command>"    run the command for each prompt (the entry as JSON on stdin,
 *                                  the form as JSON on stdout) and score what it prints
 *   pnpm eval --dir <folder>       read forms from another folder
 *   pnpm eval --only <id>          one entry
 *   pnpm eval --json               print the scores as JSON
 *   pnpm eval --label <name>       what made the forms: a model id, default "reference"
 *   pnpm eval --record             append the run to evals/scores.json (label, release, date, score)
 *   pnpm eval --check [--margin n] fail when the rate fell more than n points (default 5)
 *                                  below the latest recorded run with the same label
 */

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
// Built into packages/mcp/.eval-out by `pnpm eval`.
const evals = resolve(import.meta.dirname, "../../../evals");
const corpus = JSON.parse(readFileSync(join(evals, "corpus.json"), "utf-8")) as { entries: CorpusEntry[] };
const dir = resolve(flag("--dir") ?? join(evals, "forms"));
const gen = flag("--gen");
const only = flag("--only");

const scores: Score[] = [];
const skipped: string[] = [];
for (const entry of corpus.entries) {
  if (only && entry.id !== only) continue;
  let form: unknown;
  if (gen) {
    const run = spawnSync(gen, { input: JSON.stringify(entry), shell: true, encoding: "utf-8", maxBuffer: 16 * 1024 * 1024 });
    try {
      form = JSON.parse(run.stdout);
    } catch {
      scores.push({ id: entry.id, valid: false, renders: false, fields: false, triggers: false, submit: false, pass: false, problems: [`the generator printed no JSON (exit ${run.status})`] });
      continue;
    }
  } else {
    const file = join(dir, `${entry.id}.json`);
    if (!existsSync(file)) {
      skipped.push(entry.id);
      continue;
    }
    try {
      form = JSON.parse(readFileSync(file, "utf-8"));
    } catch {
      scores.push({ id: entry.id, valid: false, renders: false, fields: false, triggers: false, submit: false, pass: false, problems: [`${file} is not JSON`] });
      continue;
    }
  }
  scores.push(scoreForm(entry, form));
}

const passed = scores.filter((s) => s.pass).length;
if (args.includes("--json")) {
  console.log(JSON.stringify({ passed, scored: scores.length, skipped: skipped.length, scores }, null, 2));
} else {
  const mark = (ok: boolean) => (ok ? "ok" : "--");
  console.log("valid renders fields triggers submit  id");
  for (const s of scores) {
    console.log(`${mark(s.valid).padEnd(5)} ${mark(s.renders).padEnd(7)} ${mark(s.fields).padEnd(6)} ${mark(s.triggers).padEnd(8)} ${mark(s.submit).padEnd(6)}  ${s.id}`);
    for (const p of s.problems) console.log(`        ${p}`);
  }
  console.log(`\nscore: ${passed}/${scores.length}${scores.length ? ` (${Math.round((100 * passed) / scores.length)}%)` : ""}` + (skipped.length ? `, ${skipped.length} prompts have no form` : ""));
}
const label = flag("--label") ?? "reference";
const scoresFile = join(evals, "scores.json");
const history = (existsSync(scoresFile) ? (JSON.parse(readFileSync(scoresFile, "utf-8")) as { runs: ScoreRun[] }) : { runs: [] }).runs;
let regressed = false;
if (args.includes("--check")) {
  const result = checkRegression(history, { label, passed, scored: scores.length }, Number(flag("--margin") ?? 5));
  console.log(`${result.ok ? "ok" : "REGRESSION"}: ${result.message}`);
  regressed = !result.ok;
}
if (args.includes("--record")) {
  const pkg = JSON.parse(readFileSync(resolve(import.meta.dirname, "../package.json"), "utf-8")) as { version: string };
  history.push({ label, release: pkg.version, date: new Date().toISOString().slice(0, 10), passed, scored: scores.length });
  writeFileSync(scoresFile, JSON.stringify({ runs: history }, null, 2) + "\n");
  console.log(`recorded ${passed}/${scores.length} for "${label}" in evals/scores.json`);
}
// With --check, a failing prompt is not an error by itself: only a drop below the record is.
process.exit(args.includes("--check") ? (regressed ? 1 : 0) : passed === scores.length ? 0 : 1);
