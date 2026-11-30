import { normalizeForm } from "../schema/normalize-form";
import { validateForm, type FormIssue } from "../schema/validate-form";

/**
 * The `preforms` command, without Node in it: `bin/preforms.js` passes the arguments and
 * the file access in, so the specs can run it in memory.
 */

export interface CliIo {
  /** The text of a file, or of standard input for `-`. Throws when it cannot be read. */
  read(file: string): string;
  out(text: string): void;
  err(text: string): void;
}

/** What one file came to; the `--json` output is a list of these. */
export interface FileReport {
  file: string;
  /** No `error` issue and the file could be read as a form. Warnings do not clear it. */
  ok: boolean;
  /** Why the file could not be checked at all: unreadable, not JSON, or not a form. */
  error?: string;
  issues: FormIssue[];
}

const USAGE = `Usage: preforms validate <file...> [options]

Checks forms written as JSON. Use "-" to read one from standard input.

Options:
  --json               Print the result as JSON
  --component <names>  Custom component names to accept (comma separated, repeatable)
  -h, --help           Show this help

Exit code: 0 no errors (warnings allowed), 1 a file has an error, 2 wrong usage.`;

interface Args {
  files: string[];
  components: string[];
  json: boolean;
  help: boolean;
}

function parseArgs(argv: readonly string[]): Args | string {
  const args: Args = { files: [], components: [], json: false, help: false };
  const [command, ...rest] = argv;
  if (command === "-h" || command === "--help") return { ...args, help: true };
  if (command !== "validate") return command ? `Unknown command "${command}".` : "No command given.";

  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i]!;
    if (arg === "--json") args.json = true;
    else if (arg === "-h" || arg === "--help") args.help = true;
    else if (arg === "--component" || arg.startsWith("--component=")) {
      const names = arg === "--component" ? rest[++i] : arg.slice("--component=".length);
      if (!names || names.startsWith("-")) return "--component needs a name.";
      args.components.push(...names.split(",").map((n) => n.trim()).filter(Boolean));
    } else if (arg !== "-" && arg.startsWith("-")) return `Unknown option "${arg}".`;
    else args.files.push(arg);
  }

  if (!args.help && args.files.length === 0) return "No file given.";
  return args;
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

const isForm = (value: unknown) =>
  Array.isArray(value) ||
  (typeof value === "object" && value !== null && Array.isArray((value as { fields?: unknown }).fields));

function check(file: string, components: string[], io: CliIo): FileReport {
  const failed = (error: string): FileReport => ({ file, ok: false, error, issues: [] });

  let text: string;
  try {
    text = io.read(file);
  } catch (error) {
    return failed(`Cannot read the file: ${messageOf(error)}`);
  }

  let form: unknown;
  try {
    // Windows editors and PowerShell write a byte order mark, which JSON.parse refuses.
    form = JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch (error) {
    return failed(`Not valid JSON: ${messageOf(error)}`);
  }
  // validateForm has nothing to say about these, which would read as "ok".
  if (!isForm(form)) return failed("Not a form: expected a list of fields, or an object with `fields`.");

  // Normalized first, as <preforms> does, so a missing `id` or `label` is not a finding.
  const issues = validateForm(normalizeForm(form), { components, json: true });
  return { file, ok: !issues.some((i) => i.severity === "error"), issues };
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function describeReports(reports: FileReport[]): string {
  const lines: string[] = [];
  let errors = 0;
  let warnings = 0;

  for (const { file, error, issues } of reports) {
    if (error !== undefined) {
      errors++;
      lines.push(file, `  error    ${error}`);
    } else if (issues.length === 0) {
      lines.push(`${file}: ok`);
    } else {
      lines.push(file);
      for (const issue of issues) {
        if (issue.severity === "error") errors++;
        else warnings++;
        lines.push(
          `  ${issue.severity.padEnd(7)}  ${issue.path}  ${issue.code}`,
          `           ${issue.message}`,
          `           Fix: ${issue.fix}`,
        );
      }
    }
  }

  lines.push("", `${count(errors, "error")}, ${count(warnings, "warning")} in ${count(reports.length, "file")}`);
  return lines.join("\n");
}

/** Runs the command and returns the exit code. */
export function run(argv: readonly string[], io: CliIo): number {
  const args = parseArgs(argv);
  if (typeof args === "string") {
    io.err(`${args}\n\n${USAGE}`);
    return 2;
  }
  if (args.help) {
    io.out(USAGE);
    return 0;
  }

  const reports = args.files.map((file) => check(file, args.components, io));
  io.out(args.json ? JSON.stringify(reports, null, 2) : describeReports(reports));
  return reports.every((r) => r.ok) ? 0 : 1;
}
