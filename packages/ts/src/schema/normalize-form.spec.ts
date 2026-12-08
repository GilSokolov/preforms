import { describe, expect, it } from "vitest";
import { CheckboxGroup, Email, FormSchema, Select, TextField } from "..";
import { normalizeForm } from "./normalize-form";

const roundTrip = <T>(value: T): T => JSON.parse(JSON.stringify(value));

describe("normalizeForm", () => {
  it("gives a hand-written text field what the class gives it", () => {
    const [field] = normalizeForm([{ component: "input", type: "text", key: "firstName" }]);
    const built = roundTrip(new TextField({ key: "firstName" }));
    expect(field).toMatchObject({
      component: "input",
      type: "text",
      key: built.key,
      id: built.id,
      name: built.name,
      label: built.label,
      kind: built.kind,
    });
  });

  it("wraps string and number options, in groups too", () => {
    const [select] = normalizeForm([
      { component: "select", key: "c", options: ["red", 2, { label: "G", options: ["blue"] }] },
    ]) as unknown as { options: unknown[] }[];
    const built = roundTrip(new Select({ key: "c", options: ["red", 2] })).options!;
    expect(select.options.slice(0, 2)).toMatchObject(built);
    expect(select.options[2]).toMatchObject({ label: "G", options: [{ value: "blue", label: "Blue" }] });
  });

  it("labels an option that has a value and no label", () => {
    const [select] = normalizeForm([{ component: "radio", key: "r", options: [{ value: "a_b" }] }]) as unknown as {
      options: unknown[];
    }[];
    expect(select.options).toEqual([{ value: "a_b", label: "A B" }]);
  });

  it("builds checkbox-group members from options like the class", () => {
    const [group] = normalizeForm([{ component: "checkbox-group", key: "i", options: ["music", "sports"] }]) as unknown as {
      fields: Record<string, unknown>[];
      options?: unknown;
    }[];
    const built = roundTrip(new CheckboxGroup("i", ["music", "sports"])) as unknown as {
      fields: Record<string, unknown>[];
    };
    expect(group.options).toBeUndefined();
    expect(group.fields).toHaveLength(2);
    group.fields.forEach((f, i) =>
      expect(f).toMatchObject({
        component: "checkbox",
        key: built.fields[i]!["key"],
        id: built.fields[i]!["id"],
        label: built.fields[i]!["label"],
        value: built.fields[i]!["value"],
      }),
    );
  });

  it("sets autocomplete for email like the Email class", () => {
    const [field] = normalizeForm([{ component: "input", type: "email", key: "email" }]) as unknown as { autocomplete: string }[];
    expect(field.autocomplete).toBe(new Email().autocomplete);
  });

  it("numbers fields that have no key", () => {
    const out = normalizeForm([{ component: "divider" }, { component: "spacer" }]) as unknown as { id: string; kind: string }[];
    expect(out.map((f) => f.id)).toEqual(["divider-1", "spacer-2"]);
    expect(out[0]!.kind).toBe("decorative");
  });

  it("keeps what is already set", () => {
    const input = [{ component: "input", className: "mine", kind: "field", key: "a", id: "x", name: "n", label: "", autocomplete: "off" }];
    expect(normalizeForm(input)).toEqual(input);
  });

  it("renames an old component and recurses into children", () => {
    const out = normalizeForm({
      fields: [{ component: "form-title", label: "T" }, { component: "group", key: "g", fields: [{ component: "input", key: "a" }] }],
    }) as unknown as { fields: { component: string; fields?: { id: string }[] }[] };
    expect(out.fields[0]!.component).toBe("title");
    expect(out.fields[1]!.fields![0]!.id).toBe("a");
  });

  it("is idempotent and does not modify its input", () => {
    const input = { fields: [{ component: "select", key: "c", options: ["a"] }] };
    const copy = structuredClone(input);
    const once = normalizeForm(input);
    expect(input).toEqual(copy);
    expect(normalizeForm(once)).toEqual(once);
  });

  it("leaves a class-built form's JSON unchanged", () => {
    const json = roundTrip(new FormSchema({ fields: [new TextField({ key: "a" }), new Select("s", ["x"])] }));
    expect(normalizeForm(json)).toEqual(json);
  });

  it("passes class-built fields through as the same instance", () => {
    const built = new TextField({ key: "a", pattern: [[/x/, "x"]] as never });
    const [out, plain] = normalizeForm([built, { component: "input", key: "b" }]) as unknown as [
      TextField,
      { id: string },
    ];
    expect(out).toBe(built);
    expect(plain.id).toBe("b");
  });

  it("returns other input as it is", () => {
    expect(normalizeForm(null)).toBeNull();
    expect(normalizeForm({ title: "t" })).toEqual({ title: "t" });
  });

  it("leaves the strings of a list as written", () => {
    const [list] = normalizeForm([{ component: "list", options: ["One", "Two"] }]) as { options: unknown[] }[];
    expect(list!.options).toEqual(["One", "Two"]);
  });
});
