import { describe, expect, it } from "vitest";
import {
  CheckboxGroup,
  Divider,
  Email,
  FieldArray,
  FieldGroup,
  FormSchema,
  Password,
  Radio,
  Select,
  Spacer,
  Submit,
  TextField,
  toTitleCase,
} from "..";
import { normalizeForm } from "./normalize-form";

// AIJSON-7: a form written by hand as JSON must come out of `normalizeForm` the same as the
// class-built form it describes. Each spec strips from the JSON of a class form whatever the
// constructors derive, normalizes the rest, and expects the original back. If a constructor
// gains or changes a default, the matching spec fails until `normalizeForm` reproduces it.

type Node = Record<string, unknown>;

const toJson = <T>(v: T): T => JSON.parse(JSON.stringify(v));

/** Ids the constructor draws at random (`divider-<uuid>`) and `normalizeForm` counts (`divider-1`). */
const maskGeneratedId = (id: unknown) =>
  typeof id === "string" ? id.replace(/-(\d+|[0-9a-f]{8}-[0-9a-f-]{27})$/, "-#") : id;

/** The JSON a person would write: no derived `kind`, `className`, `id`, `name`, `label`, autocomplete or option labels. */
function handWritten(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(handWritten);
  if (typeof node !== "object" || node === null) return node;
  const out: Node = { ...(node as Node) };
  const key = typeof out["key"] === "string" ? out["key"] : undefined;

  delete out["kind"];
  if (out["className"] === out["component"]) delete out["className"];
  if (!key || out["id"] === key) delete out["id"];
  if (key && out["name"] === key) delete out["name"];
  if (key && out["label"] === toTitleCase(key)) delete out["label"];
  if (out["type"] === "email" || out["type"] === "tel") delete out["autocomplete"];

  if (out["component"] === "checkbox-group") {
    // The class derives its checkboxes from the options; the JSON states them as options.
    const members = out["fields"] as Node[];
    out["options"] = members.map((m) => m["key"]);
    delete out["fields"];
  } else if (Array.isArray(out["options"])) {
    out["options"] = (out["options"] as Node[]).map((o) =>
      Array.isArray(o["options"])
        ? { ...o, options: (o["options"] as Node[]).map((m) => m["value"]) }
        : o["label"] === toTitleCase(String(o["value"]))
          ? o["value"]
          : o,
    );
  }
  if (Array.isArray(out["fields"])) out["fields"] = out["fields"].map(handWritten);
  return out;
}

/** Masks generated ids everywhere so two forms with different draws compare equal. */
function masked(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(masked);
  if (typeof node !== "object" || node === null) return node;
  return Object.fromEntries(
    Object.entries(node).map(([k, v]) => [k, k === "id" ? maskGeneratedId(v) : masked(v)]),
  );
}

const parity = (fields: unknown[]) => {
  const original = toJson(fields);
  const rebuilt = normalizeForm(handWritten(original) as unknown[]);
  expect(masked(rebuilt)).toEqual(masked(original));
};

describe("hand-written JSON normalizes to the class-built form", () => {
  it("text, email and password inputs", () => {
    parity([
      new TextField({ key: "firstName", required: true, placeholder: "Ann" }),
      new Email(),
      new Password(),
      new TextField({ key: "custom_id", label: "Your id" }),
    ]);
  });

  it("select and radio with plain and labelled options", () => {
    parity([
      new Select({ key: "color", options: ["red", "blue"] }),
      new Select<number>({ key: "size", options: [1, 2, 3] }),
      new Radio("plan", [{ value: "pro", label: "Professional" }, "free"]),
    ]);
  });

  it("a checkbox group", () => {
    parity([new CheckboxGroup("interests", ["music", "sports"], ["music"])]);
  });

  it("groups and arrays with children", () => {
    parity([
      new FieldGroup({ key: "address", fields: [new TextField({ key: "street" }), new TextField({ key: "zip" })] }),
      new FieldArray({ key: "phones", fields: [new TextField({ key: "number" })] }),
    ]);
  });

  it("decorative fields and buttons that have no key", () => {
    parity([new Divider(), new Spacer(), new Submit({ label: "Go" })]);
  });

  it("a whole form schema", () => {
    const form = new FormSchema({ id: "signup", fields: [new Email(), new Submit({ label: "Go" })] });
    const original = toJson(form);
    const rebuilt = normalizeForm({ ...original, fields: handWritten(original.fields) as unknown[] });
    expect(masked(rebuilt)).toEqual(masked(original));
  });
});
