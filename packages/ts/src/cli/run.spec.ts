import { describe, expect, it } from "vitest";
import { run, type FileReport } from "./run";

const good = JSON.stringify({ fields: [{ component: "input", key: "email" }] });
const bad = JSON.stringify({
  fields: [
    {
      component: "input",
      key: "email",
      triggers: [{ on: "change", do: "toggle", target: "nope", toggle: ["hidden"] }],
    },
  ],
});
const warned = JSON.stringify([{ component: "select", key: "color" }]);

const cli = (argv: string[], files: Record<string, string> = {}) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = run(argv, {
    read: (file) => {
      const text = files[file];
      if (text === undefined) throw new Error(`no such file: ${file}`);
      return text;
    },
    out: (text) => out.push(text),
    err: (text) => err.push(text),
  });
  return { code, out: out.join("\n"), err: err.join("\n") };
};

const reports = (argv: string[], files: Record<string, string>): FileReport[] =>
  JSON.parse(cli([...argv, "--json"], files).out);

describe("preforms validate", () => {
  it("exits 0 for a hand-written form that has no id or label", () => {
    const result = cli(["validate", "a.json"], { "a.json": good });
    expect(result.code).toBe(0);
    expect(result.out).toContain("a.json: ok");
    expect(result.out).toContain("0 errors, 0 warnings in 1 file");
  });

  it("exits 1 and prints the path, code, message and fix of an error", () => {
    const result = cli(["validate", "a.json"], { "a.json": bad });
    expect(result.code).toBe(1);
    expect(result.out).toContain("fields[0].triggers[0].target  unknown-trigger-target");
    expect(result.out).toContain('No field has the id "nope"');
    expect(result.out).toContain("Fix: ");
    expect(result.out).toContain("1 error, 0 warnings in 1 file");
  });

  it("exits 0 when there are only warnings", () => {
    const result = cli(["validate", "a.json"], { "a.json": warned });
    expect(result.code).toBe(0);
    expect(result.out).toContain("empty-options");
    expect(result.out).toContain("0 errors, 1 warning in 1 file");
  });

  it("checks every file and exits 1 when any of them has an error", () => {
    const result = reports(["validate", "a.json", "b.json"], { "a.json": good, "b.json": bad });
    expect(result.map((r) => [r.file, r.ok, r.issues.length])).toEqual([
      ["a.json", true, 0],
      ["b.json", false, 1],
    ]);
    expect(cli(["validate", "a.json", "b.json"], { "a.json": good, "b.json": bad }).code).toBe(1);
  });

  it.each([
    ["a file that cannot be read", {}, "Cannot read the file"],
    ["text that is not JSON", { "a.json": "{ fields: [" }, "Not valid JSON"],
    ["JSON that is not a form", { "a.json": '{ "name": "x" }' }, "Not a form"],
    ["a JSON string", { "a.json": '"fields"' }, "Not a form"],
  ])("reports %s as an error", (_, files, message) => {
    const result = cli(["validate", "a.json"], files as Record<string, string>);
    expect(result.code).toBe(1);
    expect(result.out).toContain(message);
    expect(reports(["validate", "a.json"], files as Record<string, string>)[0]!.error).toContain(message);
  });

  it("reads a file that starts with a byte order mark", () => {
    expect(cli(["validate", "a.json"], { "a.json": `\uFEFF${good}` }).code).toBe(0);
  });

  it("passes `-` to the reader, for standard input", () => {
    expect(cli(["validate", "-"], { "-": good }).code).toBe(0);
  });

  it("accepts the custom components it is told about", () => {
    const files = { "a.json": JSON.stringify([{ component: "map", key: "a" }, { component: "chart", key: "b" }]) };
    expect(cli(["validate", "a.json"], files).code).toBe(1);
    expect(cli(["validate", "a.json", "--component", "map,chart"], files).code).toBe(0);
    expect(cli(["validate", "--component=map", "--component", "chart", "a.json"], files).code).toBe(0);
  });

  it("prints the usage for --help and exits 0", () => {
    for (const argv of [["--help"], ["-h"], ["validate", "--help"]]) {
      const result = cli(argv);
      expect(result.code).toBe(0);
      expect(result.out).toContain("Usage: preforms validate");
    }
  });

  it.each([
    [[], "No command given"],
    [["lint", "a.json"], 'Unknown command "lint"'],
    [["validate"], "No file given"],
    [["validate", "a.json", "--jsn"], 'Unknown option "--jsn"'],
    [["validate", "a.json", "--component"], "--component needs a name"],
    [["validate", "--component", "--json", "a.json"], "--component needs a name"],
  ])("exits 2 for wrong usage %j", (argv, message) => {
    const result = cli(argv, { "a.json": good });
    expect(result.code).toBe(2);
    expect(result.err).toContain(message);
    expect(result.out).toBe("");
  });
});
