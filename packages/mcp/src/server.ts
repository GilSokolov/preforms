import { createRequire } from "node:module";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { formFromSchema } from "./from-schema";
import { submit } from "./submit";
import { cheatsheet, getFieldSchema, listFields, normalize, preview, validate } from "./tools";

/** Anything a tool returns is shown to the model as JSON text; `isError` marks a failed call. */
const json = (value: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] });
const failure = (message: string) => ({ isError: true, content: [{ type: "text" as const, text: message }] });

/**
 * A form is plain JSON: the field list, or an object with `fields`. It is passed as an object
 * so the model does not have to escape a JSON string inside JSON; a string is parsed as a
 * fallback, because models do send one.
 */
const formArg = z
  .union([z.array(z.unknown()), z.record(z.string(), z.unknown()), z.string()])
  .describe("The form: a list of fields, or an object with `fields`. Plain JSON.");

const componentsArg = z
  .array(z.string())
  .optional()
  .describe("Names of custom components the app registers, so they are not reported as unknown.");

function parseForm(form: z.infer<typeof formArg>): { form: unknown } | { error: string } {
  if (typeof form !== "string") return { form };
  try {
    return { form: JSON.parse(form) as unknown };
  } catch (cause) {
    return { error: `The form is a string that is not valid JSON: ${(cause as Error).message}` };
  }
}

// Resolves from both src/ and dist/.
const PACKAGE_VERSION = (createRequire(import.meta.url)("../package.json") as { version: string }).version;

/** The MCP server with the seven Preforms tools. Connect it to a transport to serve it. */
export function createServer(version = PACKAGE_VERSION): McpServer {
  const server = new McpServer({ name: "preforms", version });
  const readOnly = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };

  server.registerTool(
    "list_fields",
    {
      title: "List fields",
      description:
        "List every built-in Preforms component with a one-line summary. Use get_field_schema for the settings of one. Pass `cheatsheet: true` to also get the field and trigger cheatsheet (triggers, events, operators).",
      inputSchema: { cheatsheet: z.boolean().optional().describe("Include the cheatsheet text.") },
      annotations: readOnly,
    },
    ({ cheatsheet: withSheet }) => json({ fields: listFields(), ...(withSheet ? { cheatsheet: cheatsheet() } : {}) }),
  );

  server.registerTool(
    "get_field_schema",
    {
      title: "Get a field's JSON Schema",
      description:
        "The strict JSON Schema for one component (for example `input`, `select`), with the definitions it refers to. Settings not in it are rejected by the strict schema.",
      inputSchema: { component: z.string().describe("A component name from list_fields.") },
      annotations: readOnly,
    },
    ({ component }) => {
      const schema = getFieldSchema(component);
      return schema
        ? json(schema)
        : failure(`No component "${component}". Call list_fields for the names.`);
    },
  );

  server.registerTool(
    "validate_form",
    {
      title: "Validate a form",
      description:
        "Check a form written as JSON: unknown components, triggers that target a missing id, duplicate ids, functions. Each issue has a path, code, message and a fix. Repair every error and call again until `ok` is true.",
      inputSchema: { form: formArg, components: componentsArg },
      annotations: readOnly,
    },
    ({ form, components }) => {
      const parsed = parseForm(form);
      return "error" in parsed ? failure(parsed.error) : json(validate(parsed.form, components));
    },
  );

  server.registerTool(
    "normalize_form",
    {
      title: "Normalize a form",
      description:
        "Fill in what a hand-written form leaves out (id, name, label, kind, option objects) the way the renderer does, and validate the result. Returns the normalized form and its issues.",
      inputSchema: { form: formArg, components: componentsArg },
      annotations: readOnly,
    },
    ({ form, components }) => {
      const parsed = parseForm(form);
      return "error" in parsed ? failure(parsed.error) : json(normalize(parsed.form, components));
    },
  );

  server.registerTool(
    "render_preview",
    {
      title: "Preview a form",
      description:
        "Draw a form as one static HTML page (an approximation: common fields only, no triggers, no validation; other components show a placeholder). Returns `html` to save as a .html file and open, plus the validation issues.",
      inputSchema: { form: formArg, components: componentsArg },
      annotations: readOnly,
    },
    ({ form, components }) => {
      const parsed = parseForm(form);
      if ("error" in parsed) return failure(parsed.error);
      const { html, ...result } = preview(parsed.form, components);
      return {
        content: [
          { type: "text" as const, text: html },
          { type: "text" as const, text: JSON.stringify(result, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
    "submit_form",
    {
      title: "Submit values to a form",
      description:
        "Check values against a form as a submit would: required, type, options, min/max, step, length, pattern, array size. Returns `ok`, the typed `values` (numbers and booleans converted) and `issues`, each with a path, code and message. Fix the values and call again until `ok` is true. Triggers and cross-field rules are not run.",
      inputSchema: {
        form: formArg,
        values: z.record(z.string(), z.unknown()).describe("An object of field key to value; groups and arrays nest."),
      },
      annotations: readOnly,
    },
    ({ form, values }) => {
      const parsed = parseForm(form);
      return "error" in parsed ? failure(parsed.error) : json(submit(parsed.form, values));
    },
  );

  server.registerTool(
    "form_from_schema",
    {
      title: "Make a form from a JSON Schema or OpenAPI document",
      description:
        "Build a form from a JSON Schema, or from one schema or JSON request body of an OpenAPI document (give `name`, or `operation`). Local $ref and allOf of objects are resolved. Returns `form` (plain JSON), `warnings` for anything skipped, and validation `issues`. Edit the schema, not the form; use `fields` to add what a schema cannot say (label, hint, placeholder), keyed by dotted path. Check answers with submit_form.",
      inputSchema: {
        schema: z.record(z.string(), z.unknown()).describe("A JSON Schema, or an OpenAPI 3 / Swagger 2 document."),
        name: z.string().optional().describe("OpenAPI: the schema's name under components.schemas."),
        operation: z
          .object({ path: z.string(), method: z.string() })
          .optional()
          .describe("OpenAPI: use this operation's JSON request body."),
        fields: z
          .record(z.string(), z.record(z.string(), z.unknown()))
          .optional()
          .describe("Settings to add to a generated field, keyed by dotted path such as `address.city`."),
      },
      annotations: readOnly,
    },
    (args) => {
      const result = formFromSchema(args);
      return result.ok ? json(result) : failure(result.error);
    },
  );

  return server;
}
