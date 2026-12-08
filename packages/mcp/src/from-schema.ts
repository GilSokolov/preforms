import { fromJsonSchema, type FromJsonSchemaOptions, type JsonSchemaNode } from "@preforms/ts";
import { validate, type ValidateResult } from "./tools";

/**
 * Turn a JSON Schema, or one schema or request body of an OpenAPI document, into a form. An
 * agent edits the schema it already has instead of writing a form by hand, then submits
 * values against the result with `submit_form`.
 *
 * `fromJsonSchema` skips `$ref` and `allOf`, which OpenAPI uses everywhere, so they are
 * resolved here first: local `#/...` references are inlined and `allOf` of objects is merged.
 * A remote reference, a cycle or a conflicting `allOf` is left in place and `fromJsonSchema`
 * reports it as a skipped property.
 */

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);

export interface FromSchemaSource {
  /** A JSON Schema, or an OpenAPI 3 / Swagger 2 document. */
  schema: unknown;
  /** OpenAPI: the name under `components.schemas` (or `definitions`) to use. */
  name?: string;
  /** OpenAPI: use this operation's JSON request body instead. */
  operation?: { path: string; method: string };
  /** Settings to add to a generated field, keyed by dotted path. See `fromJsonSchema`. */
  fields?: FromJsonSchemaOptions["fields"];
}

export type FromSchemaResult =
  | ({ ok: true; form: unknown[]; warnings: string[] } & Pick<ValidateResult, "issues">)
  | { ok: false; error: string };

function pointer(root: unknown, ref: string): unknown {
  if (ref === "#") return root;
  let at: unknown = root;
  for (const part of ref.slice(2).split("/")) {
    if (!isNode(at)) return undefined;
    at = at[decodeURIComponent(part).replace(/~1/g, "/").replace(/~0/g, "~")];
  }
  return at;
}

/** Inline local `$ref`s and merge `allOf`; `trail` holds the refs being followed, to stop a cycle. */
function resolve(node: unknown, root: unknown, trail: readonly string[]): unknown {
  if (Array.isArray(node)) return node.map((n) => resolve(n, root, trail));
  if (!isNode(node)) return node;

  const ref = node["$ref"];
  if (typeof ref === "string") {
    if (!ref.startsWith("#") || trail.includes(ref)) return node;
    const target = pointer(root, ref);
    if (!isNode(target)) return node;
    const siblings = { ...node };
    delete siblings["$ref"];
    return resolve({ ...target, ...siblings }, root, [...trail, ref]);
  }

  const out: Node = {};
  for (const [key, value] of Object.entries(node)) {
    // Only keywords that hold schemas: `properties` and `enum` hold names and values.
    out[key] = key === "properties" && isNode(value)
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, root, trail)]))
      : key === "items" || key === "oneOf" || key === "allOf" || key === "anyOf"
        ? resolve(value, root, trail)
        : value;
  }

  if (Array.isArray(out["allOf"]) && out["allOf"].every((p) => isNode(p) && !("$ref" in p))) {
    const parts = out["allOf"] as Node[];
    const merged: Node = { ...out };
    delete merged["allOf"];
    for (const part of parts) {
      for (const [key, value] of Object.entries(part)) {
        if (key === "properties" && isNode(value)) merged[key] = { ...(isNode(merged[key]) ? merged[key] : {}), ...value };
        else if (key === "required" && Array.isArray(value)) merged[key] = [...new Set([...(Array.isArray(merged[key]) ? merged[key] : []), ...value])];
        else if (!(key in merged)) merged[key] = value;
      }
    }
    return merged;
  }
  return out;
}

function pick(source: FromSchemaSource): { schema: unknown; root: unknown } | { error: string } {
  const root = source.schema;
  if (!isNode(root)) return { error: "The schema must be a JSON object." };
  const isApi = "openapi" in root || "swagger" in root;
  if (!isApi) {
    if (source.name || source.operation) return { error: "`name` and `operation` apply to an OpenAPI document; this is a plain JSON Schema." };
    return { schema: root, root };
  }

  if (source.operation) {
    const { path, method } = source.operation;
    const op = pointer(root, `#/paths/${path.replace(/~/g, "~0").replace(/\//g, "~1")}/${method.toLowerCase()}`);
    if (!isNode(op)) return { error: `No operation ${method.toUpperCase()} ${path} in the document.` };
    const body = isNode(op["requestBody"]) ? op["requestBody"] : undefined;
    const content = body && isNode(body["content"]) ? body["content"] : undefined;
    const json = content && (content["application/json"] ?? Object.entries(content).find(([k]) => k.includes("json"))?.[1]);
    const schema = isNode(json) ? json["schema"] : undefined;
    if (schema !== undefined) return { schema, root };
    // Swagger 2: the body is a parameter.
    const param = Array.isArray(op["parameters"]) ? op["parameters"].find((p) => isNode(p) && p["in"] === "body") : undefined;
    if (isNode(param) && param["schema"] !== undefined) return { schema: param["schema"], root };
    return { error: `${method.toUpperCase()} ${path} has no JSON request body.` };
  }

  const components = pointer(root, "#/components/schemas") ?? root["definitions"];
  const names = isNode(components) ? Object.keys(components) : [];
  if (!source.name) return { error: `Say which schema to use with \`name\` (one of: ${names.join(", ") || "none found"}) or give an \`operation\`.` };
  const schema = isNode(components) ? components[source.name] : undefined;
  return schema === undefined
    ? { error: `No schema "${source.name}" (found: ${names.join(", ") || "none"}).` }
    : { schema, root };
}

/** The form for a schema, as plain JSON, with its warnings and the validation issues of the result. */
export function formFromSchema(source: FromSchemaSource): FromSchemaResult {
  const picked = pick(source);
  if ("error" in picked) return { ok: false, error: picked.error };
  const resolved = resolve(picked.schema, picked.root, []) as JsonSchemaNode;
  const { fields, warnings } = fromJsonSchema(resolved, source.fields ? { fields: source.fields } : {});
  const form = JSON.parse(JSON.stringify(fields)) as unknown[];
  return { ok: true, form, warnings, issues: validate(form).issues };
}
