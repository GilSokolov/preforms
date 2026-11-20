// Print roadmap progress from the Status column in ROADMAP.md.
//
//   pnpm roadmap:progress
//
// Symbols: ✅ done, 🟡 partial, ⬜ open, ➖ dropped (left out of every count).
// Percent counts only ✅; "with partial" adds half a point for each 🟡.
// The 1.0.0 gate is read from the "## 1.0.0 gate" list in the same file.
// Exits 1 when a step row has no status or the gate names an id that has no row.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const file = fileURLToPath(new URL("../ROADMAP.md", import.meta.url));
const lines = readFileSync(file, "utf8").split(/\r?\n/);

const steps = new Map(); // id -> { status, tier }
const problems = [];
let tier = "Intro";
let inGate = false;
const gateText = [];

for (const line of lines) {
  const heading = line.match(/^## (.*)/);
  if (heading) {
    inGate = /^1\.0\.0 gate/.test(heading[1]);
    const t = heading[1].match(/^(Tier \d+)/);
    if (t) tier = t[1];
    continue;
  }
  if (inGate) gateText.push(line);
  const row = line.match(/^\| (\S+) \| ([A-Z0-9]+-[A-Z]?\d+) \|/);
  if (row) {
    if (!"✅🟡⬜➖".includes(row[1])) problems.push(`${row[2]}: unknown status "${row[1]}"`);
    steps.set(row[2], { status: row[1], tier });
  } else if (/^\| [A-Z0-9]+-[A-Z]?\d+ \|/.test(line)) {
    problems.push(`${line.split("|")[1].trim()}: row has no status column`);
  }
}

function summarize(entries) {
  const c = { "✅": 0, "🟡": 0, "⬜": 0, "➖": 0 };
  for (const { status } of entries) c[status]++;
  const live = c["✅"] + c["🟡"] + c["⬜"];
  return { ...c, live, pct: live ? (100 * c["✅"]) / live : 0, pctHalf: live ? (100 * (c["✅"] + c["🟡"] / 2)) / live : 0 };
}

function row(label, s) {
  return `${label.padEnd(10)} ${String(s["✅"]).padStart(4)} ${String(s["🟡"]).padStart(4)} ${String(s["⬜"]).padStart(4)} ${String(s["➖"]).padStart(4)}  ${String(s.live).padStart(5)}  ${s.pct.toFixed(0).padStart(4)}%  ${s.pctHalf.toFixed(0).padStart(5)}%`;
}

console.log("           done  par  open drop  steps   done  w/partial");
const tiers = [...new Set([...steps.values()].map((s) => s.tier))];
for (const t of tiers) console.log(row(t, summarize([...steps.values()].filter((s) => s.tier === t))));
console.log(row("All", summarize([...steps.values()])));

// Gate: expand "X-1 to X-8" and "X-1 and X-2" into ids.
const gateIds = [];
const text = gateText.join("\n").replace(/\([^)]*\)/g, "");
for (const m of text.matchAll(/([A-Z0-9]+-[A-Z]?)(\d+)\s+(?:to|and)\s+[A-Z0-9]+-[A-Z]?(\d+)/g)) {
  const [, prefix, from, to] = m;
  const isRange = /\sto\s/.test(m[0]);
  if (isRange) for (let n = +from; n <= +to; n++) gateIds.push(prefix + n);
  else gateIds.push(prefix + from, prefix + to);
}
const missing = gateIds.filter((id) => !steps.has(id));
for (const id of missing) problems.push(`1.0.0 gate names ${id}, which has no row`);
const gate = gateIds.filter((id) => steps.has(id)).map((id) => ({ id, ...steps.get(id) }));
console.log("");
console.log(row("1.0.0 gate", summarize(gate)));
const open = gate.filter((g) => g.status !== "✅");
if (open.length) console.log("  not done: " + open.map((g) => `${g.status} ${g.id}`).join(", "));

if (problems.length) {
  console.error("\n" + problems.join("\n"));
  process.exit(1);
}
