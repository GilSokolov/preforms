import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { BUILT_IN_COMPONENTS } from "@preforms/ts";
import { describe, expect, it } from "vitest";
import { createServer } from "./server";
import { COMPONENT_SUMMARIES, getFieldSchema, listFields, normalize, preview, validate } from "./tools";

const login = [
  { component: "input", key: "email", type: "email", required: true },
  { component: "select", key: "plan", options: ["Free", "Pro"] },
  { component: "button", key: "go", type: "submit", label: "Sign in" },
];

describe("tools", () => {
  it("summarises every built-in component and no other", () => {
    expect(Object.keys(COMPONENT_SUMMARIES).sort()).toEqual([...BUILT_IN_COMPONENTS].sort());
    expect(listFields().every((f) => f.summary)).toBe(true);
  });

  it("returns a self-contained schema for a component", () => {
    const schema = getFieldSchema("select")!;
    expect(schema["$defs"]).toHaveProperty("option");
    expect(JSON.stringify(schema)).not.toContain("#/$defs/element:input");
    expect(getFieldSchema("nope")).toBeUndefined();
  });

  it("includes triggers' definitions through nested refs", () => {
    expect(Object.keys(getFieldSchema("input")!["$defs"] as object)).toContain("trigger");
  });

  it("validates with the JSON rules and counts issues", () => {
    expect(validate(login).ok).toBe(true);
    const bad = validate([{ component: "input", key: "a", triggers: [{ on: "change", do: "toggle", target: "x", toggle: ["hidden"] }] }]);
    expect(bad).toMatchObject({ ok: false, errors: 1 });
    expect(bad.issues[0]!.code).toBe("unknown-trigger-target");
    expect(validate([{ component: "map", key: "m" }]).ok).toBe(false);
    expect(validate([{ component: "map", key: "m" }], ["map"]).ok).toBe(true);
  });

  it("normalizes: fills id, name and label", () => {
    const { form } = normalize(login) as { form: Record<string, unknown>[] };
    expect(form[0]).toMatchObject({ id: "email", name: "email", label: "Email" });
  });

  it("previews as escaped static HTML with no script", () => {
    const hostile = [
      { component: "input", key: "a", label: '<img src=x onerror="alert(1)">' },
      { component: "link", key: "l", label: "x", href: "javascript:alert(1)" },
      { component: "title", key: "t", label: "<script>1</script>" },
    ];
    const { html } = preview(hostile);
    expect(html).not.toMatch(/<img|<script>1|javascript:/);
    expect(html).toContain("Content-Security-Policy");
    const ok = preview(login).html;
    expect(ok).toContain('<select');
    expect(ok).toContain("<option value=\"Pro\">Pro</option>");
    expect(ok).toContain("Sign in");
    expect(preview([{ component: "captcha", key: "c" }]).html).toContain("not drawn");
  });
});

describe("server", () => {
  const connect = async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    await createServer().connect(a);
    const client = new Client({ name: "test", version: "0" });
    await client.connect(b);
    return client;
  };
  const textOf = (result: unknown) => (result as { content: { text: string }[] }).content.map((c) => c.text);

  it("lists the five tools", async () => {
    const { tools } = await (await connect()).listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(["get_field_schema", "list_fields", "normalize_form", "render_preview", "validate_form"]);
  });

  it("answers an agent-style repair loop", async () => {
    const client = await connect();
    const broken = [{ component: "input", key: "a", triggers: [{ on: "change", do: "toggle", target: "zzz", toggle: ["hidden"] }] }];
    const first = JSON.parse(textOf(await client.callTool({ name: "validate_form", arguments: { form: broken } }))[0]!);
    expect(first.ok).toBe(false);
    expect(first.issues[0].fix).toBeTruthy();
    const fixed = JSON.parse(textOf(await client.callTool({ name: "validate_form", arguments: { form: JSON.stringify(login) } }))[0]!);
    expect(fixed.ok).toBe(true);
  });

  it("reports a bad component and a non-JSON string as errors", async () => {
    const client = await connect();
    expect(await client.callTool({ name: "get_field_schema", arguments: { component: "zzz" } })).toMatchObject({ isError: true });
    expect(await client.callTool({ name: "normalize_form", arguments: { form: "{ nope" } })).toMatchObject({ isError: true });
  });

  it("returns the page and the issues from render_preview", async () => {
    const [html, issues] = textOf(await (await connect()).callTool({ name: "render_preview", arguments: { form: login } }));
    expect(html).toMatch(/^<!doctype html>/);
    expect(JSON.parse(issues!).ok).toBe(true);
  });
});
