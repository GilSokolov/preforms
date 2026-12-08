import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { BUILT_IN_COMPONENTS } from "@preforms/ts";
import { describe, expect, it } from "vitest";
import { createServer } from "./server";
import { formFromSchema } from "./from-schema";
import { submit } from "./submit";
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

  it("lists the seven tools", async () => {
    const { tools } = await (await connect()).listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(["form_from_schema", "get_field_schema", "list_fields", "normalize_form", "render_preview", "submit_form", "validate_form"]);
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

describe("submit", () => {
  const form = [
    { component: "input", key: "email", type: "email", required: true, pattern: ["@", "Needs an @."] },
    { component: "input", key: "age", type: "number", min: 18 },
    { component: "select", key: "plan", options: [{ value: 1, label: "Free" }, { value: 2, label: "Pro" }], required: true },
    { component: "toggle", key: "news" },
    { component: "fieldset", fields: [{ component: "input", key: "name", minLength: 2 }] },
    { component: "group", key: "address", fields: [{ component: "input", key: "zip", required: true }] },
    { component: "array", key: "items", minItems: 1, fields: [{ component: "number", key: "qty", min: 1 }] },
    { component: "button", key: "go", type: "submit" },
  ];

  it("types good values", () => {
    const r = submit(form, { email: "a@b.c", age: "30", plan: "2", news: "true", name: "Al", address: { zip: "1" }, items: [{ qty: "2" }] });
    expect(r).toMatchObject({ ok: true, issues: [] });
    expect(r.values).toMatchObject({ age: 30, plan: 2, news: true, items: [{ qty: 2 }] });
  });

  it("reports each problem with a path", () => {
    const r = submit(form, { email: "nope", age: 5, plan: 9, name: "A", address: {}, items: [{ qty: 0 }], extra: 1 });
    const found = r.issues.map((i) => `${i.path}:${i.code}`).sort();
    expect(found).toEqual(["address.zip:required", "age:min", "email:pattern", "extra:unknown-field", "items[0].qty:min", "name:minLength", "plan:option"]);
    expect(r.ok).toBe(false);
  });

  it("flags missing required values and an empty array", () => {
    const found = submit(form, {}).issues.map((i) => `${i.path}:${i.code}`).sort();
    expect(found).toEqual(["address.zip:required", "email:required", "items:minItems", "plan:required"]);
  });

  it("skips hidden and disabled fields", () => {
    expect(submit([{ component: "input", key: "a", required: true, hidden: true }], {}).ok).toBe(true);
  });

  it("answers over MCP", async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    await createServer().connect(a);
    const client = new Client({ name: "test", version: "0" });
    await client.connect(b);
    const res = await client.callTool({ name: "submit_form", arguments: { form, values: { email: "x" } } });
    const body = JSON.parse((res as { content: { text: string }[] }).content[0]!.text);
    expect(body.ok).toBe(false);
  });
});

describe("form_from_schema", () => {
  const api = {
    openapi: "3.0.3",
    paths: {
      "/users": {
        post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/NewUser" } } } } },
      },
    },
    components: {
      schemas: {
        Base: { type: "object", required: ["email"], properties: { email: { type: "string", format: "email" } } },
        Address: { type: "object", required: ["zip"], properties: { zip: { type: "string", pattern: "^\\d{5}$" } } },
        NewUser: {
          allOf: [
            { $ref: "#/components/schemas/Base" },
            {
              type: "object",
              required: ["plan"],
              properties: {
                plan: { type: "string", enum: ["free", "pro"] },
                age: { type: "integer", minimum: 18 },
                address: { $ref: "#/components/schemas/Address" },
                parent: { $ref: "#/components/schemas/NewUser" },
              },
            },
          ],
        },
      },
    },
  };

  it("round trips: schema to form to submit", () => {
    const made = formFromSchema({ schema: api, operation: { path: "/users", method: "post" } });
    if (!made.ok) throw new Error(made.error);
    expect(made.form.map((f) => (f as { key: string }).key)).toEqual(["email", "plan", "age", "address"]);
    expect(made.issues.filter((i) => i.severity === "error")).toEqual([]);
    expect(made.warnings.join()).toContain("$ref");

    const good = submit(made.form, { email: "a@b.c", plan: "pro", age: "30", address: { zip: "12345" } });
    expect(good).toMatchObject({ ok: true, values: { age: 30, plan: "pro" } });
    const bad = submit(made.form, { email: "a@b.c", plan: "gold", age: 3, address: { zip: "x" } });
    expect(bad.issues.map((i) => `${i.path}:${i.code}`).sort()).toEqual(["address.zip:pattern", "age:min", "plan:option"]);
  });

  it("takes a named schema and a plain JSON Schema", () => {
    expect(formFromSchema({ schema: api, name: "Address" })).toMatchObject({ ok: true });
    expect(formFromSchema({ schema: { type: "object", properties: { a: { type: "string" } } } })).toMatchObject({ ok: true });
  });

  it("explains what to choose or fix", () => {
    expect(formFromSchema({ schema: api })).toMatchObject({ ok: false, error: expect.stringContaining("NewUser") });
    expect(formFromSchema({ schema: api, name: "Nope" })).toMatchObject({ ok: false });
    expect(formFromSchema({ schema: api, operation: { path: "/x", method: "get" } })).toMatchObject({ ok: false });
  });

  it("applies per-field settings and answers over MCP", async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    await createServer().connect(a);
    const client = new Client({ name: "test", version: "0" });
    await client.connect(b);
    const res = await client.callTool({
      name: "form_from_schema",
      arguments: { schema: api, name: "Base", fields: { email: { placeholder: "you@example.com" } } },
    });
    const body = JSON.parse((res as { content: { text: string }[] }).content[0]!.text);
    expect(body.form[0]).toMatchObject({ key: "email", placeholder: "you@example.com", required: true });
  });
});
