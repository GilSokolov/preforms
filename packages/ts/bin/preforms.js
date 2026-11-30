#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { run } from "../dist/cli/run.js";

// exitCode, not process.exit(): exiting at once can cut off output that is being piped.
process.exitCode = run(process.argv.slice(2), {
  // File descriptor 0 is standard input.
  read: (file) => readFileSync(file === "-" ? 0 : file, "utf-8"),
  out: (text) => process.stdout.write(`${text}\n`),
  err: (text) => process.stderr.write(`${text}\n`),
});
