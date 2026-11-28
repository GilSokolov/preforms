import { describe, expect, it } from "vitest";
import {
  Aggregate,
  CheckboxGroup,
  Email,
  FieldArray,
  FieldGroup,
  FormSchema,
  Password,
  Select,
  Submit,
  TextField,
} from "..";
import { validateForm } from "./validate-form";

const codes = (form: unknown, options?: Parameters<typeof validateForm>[1]) =>
  validateForm(form, options).map((i) => [i.code, i.path]);

describe("validateForm: clean forms", () => {
  it("accepts a class-built form, as a list or as a FormSchema", () => {
    const fields = [new Email(), new Password({ minLength: 8 }), new Submit("Go")];
    expect(validateForm(fields)).toEqual([]);
    expect(validateForm(new FormSchema({ fields }))).toEqual([]);
  });

  it("accepts the same form after a JSON round trip", () => {
    const json = JSON.parse(JSON.stringify(new FormSchema({ fields: [new Email(), new Submit("Go")] })));
    expect(validateForm(json)).toEqual([]);
  });

  it("accepts a dependent select whose trigger sits on the receiving field", () => {
    const fields = [
      new Select({ key: "country", options: ["us", "fr"] }),
      new Select({
        key: "city",
        options: [],
        triggers: [
          {
            on: "change",
            source: "country",
            do: "fetch",
            fetchUrl: "/api/cities?country=$value&x={country}",
            projection: { target: "options", select: "name" },
          },
        ],
      }),
    ];
    expect(validateForm(fields)).toEqual([]);
  });

  it("returns nothing for input that is not a form", () => {
    expect(validateForm(undefined)).toEqual([]);
    expect(validateForm({})).toEqual([]);
    expect(validateForm("fields")).toEqual([]);
    expect(validateForm([null, 3, "x"])).toEqual([]);
  });
});

describe("validateForm: components", () => {
  it("reports an unknown component with its path, and lets the components option allow it", () => {
    const form = {
      fields: [
        { component: "input", id: "a", key: "a" },
        { component: "gauge", id: "r", key: "r" },
      ],
    };
    expect(codes(form)).toEqual([["unknown-component", "fields[1].component"]]);
    expect(codes(form, { components: ["gauge"] })).toEqual([]);
  });

  it("reports a field with no component", () => {
    expect(codes([{ id: "a", key: "a" }])).toEqual([["unknown-component", "fields[0].component"]]);
  });

  it("does not draw the meter, which has a model but no renderer", () => {
    expect(codes([{ component: "meter", id: "m", key: "m" }])).toEqual([
      ["unknown-component", "fields[0].component"],
    ]);
  });
});

describe("validateForm: ids and keys", () => {
  it("reports a field that has a key but no id", () => {
    const [issue] = validateForm([{ component: "input", key: "email" }]);
    expect(issue).toMatchObject({ code: "missing-id", severity: "error", path: "fields[0].id" });
    expect(issue!.fix).toContain('id: "email"');
  });

  it("does not ask a layout or button with no key for an id", () => {
    expect(validateForm([{ component: "title" }, { component: "button", kind: "button" }])).toEqual([]);
  });

  it("reports a duplicate id and says where the first one is", () => {
    const [issue] = validateForm([
      { component: "input", id: "a", key: "a" },
      { component: "input", id: "a", key: "b" },
    ]);
    expect(issue).toMatchObject({ code: "duplicate-id", path: "fields[1].id" });
    expect(issue!.message).toContain("fields[0].id");
  });

  it("reports a duplicate key", () => {
    expect(
      codes([
        { component: "input", id: "a", key: "k" },
        { component: "input", id: "b", key: "k" },
      ]),
    ).toEqual([["duplicate-key", "fields[1].key"]]);
  });

  it("lets radio inputs of one group share a key, but not a radio and a text input", () => {
    const radios = [
      { component: "input", type: "radio", id: "r1", key: "size" },
      { component: "input", type: "radio", id: "r2", key: "size" },
    ];
    expect(validateForm(radios)).toEqual([]);
    expect(codes([...radios, { component: "input", type: "text", id: "t", key: "size" }])).toEqual([
      ["duplicate-key", "fields[2].key"],
    ]);
  });

  it("sees through layout wrappers when it counts keys and ids", () => {
    expect(
      codes([
        { component: "input", id: "a", key: "k" },
        { component: "form-row", fields: [{ component: "input", id: "a", key: "k" }] },
      ]).map(([c]) => c),
    ).toEqual(["duplicate-id", "duplicate-key"]);
  });

  it("gives each group its own keys", () => {
    const fields = [
      new TextField({ key: "name" }),
      new FieldGroup({ key: "billing", fields: [new TextField({ key: "name", id: "billing-name" })] }),
    ];
    expect(validateForm(fields)).toEqual([]);
  });

  it("gives each array its own row scope", () => {
    const fields = [
      new TextField({ key: "name" }),
      new FieldArray({ key: "items", fields: [new TextField({ key: "name", id: "item-name" })] }),
      new FieldArray({ key: "more", fields: [new TextField({ key: "name", id: "item-name" })] }),
    ];
    expect(validateForm(fields)).toEqual([]);
  });

  it("does not mix the boxes of two checkbox groups that share option values", () => {
    const fields = [
      new CheckboxGroup({ key: "a", options: ["x", "y"] }),
      new CheckboxGroup({ key: "b", options: ["x", "y"] }),
    ];
    expect(validateForm(fields)).toEqual([]);
  });
});

describe("validateForm: triggers", () => {
  const field = (trigger: Record<string, unknown>) => [
    { component: "input", id: "a", key: "a", triggers: [trigger] },
    { component: "input", id: "b", key: "b" },
  ];

  it("reports a target that no field has", () => {
    const [issue] = validateForm(field({ on: "change", do: "toggle", target: "nope", toggle: ["hidden"] }));
    expect(issue).toMatchObject({
      code: "unknown-trigger-target",
      severity: "error",
      path: "fields[0].triggers[0].target",
    });
  });

  it("reports each missing id in a list of targets, and none that exist", () => {
    const issues = validateForm(field({ on: "change", do: "update", target: ["b", "x", "y"], state: {} }));
    expect(issues.map((i) => i.message.match(/"(\w+)"/)![1])).toEqual(["x", "y"]);
  });

  it("reports a source that no field has", () => {
    expect(codes(field({ on: "change", do: "update", source: "ghost", state: {} }))).toEqual([
      ["unknown-trigger-source", "fields[0].triggers[0].source"],
    ]);
  });

  it("accepts $value targets, row references and a target that is another field's id", () => {
    expect(validateForm(field({ on: "change", do: "update", target: "$value-title", state: {} }))).toEqual([]);
    expect(validateForm(field({ on: "change", do: "update", target: "b[$index]", state: {} }))).toEqual([]);
    expect(validateForm(field({ on: "change", do: "update", target: "b", state: {} }))).toEqual([]);
  });

  it("finds a target in a dialog or a nested layout", () => {
    const form = [
      { component: "input", id: "a", key: "a", triggers: [{ on: "click", do: "openDialog", target: "dlg" }] },
      { component: "dialog", id: "dlg", fields: [] },
    ];
    expect(validateForm(form)).toEqual([]);
  });

  it.each(["fetch", "validateAsync", "load"])("warns that a %s trigger ignores target", (action) => {
    const [issue] = validateForm(field({ on: "change", do: action, target: "b", fetchUrl: "/x", url: "/x" }));
    expect(issue).toMatchObject({
      code: "fetch-target-ignored",
      severity: "warning",
      path: "fields[0].triggers[0].target",
    });
  });

  it("catches the dependent select written the wrong way round", () => {
    const wrong = [
      new Select({
        key: "country",
        options: ["us"],
        triggers: [
          {
            on: "change",
            do: "fetch",
            fetchUrl: "/api/cities",
            target: "city",
            projection: { target: "options", select: "n" },
          },
        ],
      }),
      new Select({ key: "city", options: [] }),
    ];
    expect(codes(wrong).map(([c]) => c)).toEqual(["fetch-target-ignored", "empty-options"]);
  });

  it("reports a placeholder that matches no field key, in fetchUrl and in a load url", () => {
    const form = [
      {
        component: "input",
        id: "a",
        key: "a",
        triggers: [
          { on: "change", do: "fetch", fetchUrl: "/x/{a}/{nope}" },
          { on: "change", do: "load", protocol: "http", url: "/y/{ghost.id}" },
        ],
      },
    ];
    expect(codes(form)).toEqual([
      ["unknown-placeholder", "fields[0].triggers[0].fetchUrl"],
      ["unknown-placeholder", "fields[0].triggers[1].url"],
    ]);
  });
});

describe("validateForm: options", () => {
  it("warns about a choice field with no options and nothing to fill them", () => {
    expect(codes([new Select({ key: "s", options: [] })])).toEqual([["empty-options", "fields[0].options"]]);
    expect(codes([{ component: "radio", id: "r", key: "r" }])).toEqual([["empty-options", "fields[0].options"]]);
  });

  it("stays quiet when a fetch or load trigger on the field fills them", () => {
    const form = [
      {
        component: "select",
        id: "s",
        key: "s",
        options: [],
        triggers: [{ on: "init", do: "fetch", fetchUrl: "/x" }],
      },
    ];
    expect(validateForm(form)).toEqual([]);
  });

  it("warns about an option group with no options", () => {
    const form = [
      {
        component: "select",
        id: "s",
        key: "s",
        options: [
          { label: "Fruit", options: [] },
          { label: "Veg", options: [{ value: "a", label: "A" }] },
        ],
      },
    ];
    expect(codes(form)).toEqual([["empty-options", "fields[0].options[0].options"]]);
  });

  it("does not need options on an array of rows", () => {
    const array = new FieldArray({
      key: "items",
      fields: [new TextField({ key: "n" })],
      aggregates: [Aggregate.unique("n")],
    });
    expect(validateForm([array])).toEqual([]);
  });
});

describe("validateForm renamed components", () => {
  it("still accepts the old component names", () => {
    const old = ["form-description", "form-divider", "form-spacer", "form-title", "form-list", "form-link"];
    expect(validateForm(old.map((component) => ({ component })))).toEqual([]);
  });
});

describe("validateForm old trigger action names", () => {
  it("accepts the snake_case names", () => {
    const trigger = { on: "click", do: "open_dialog", target: "dlg" };
    const field = { component: "input", id: "a", key: "a", triggers: [trigger] };
    const dialog = { component: "dialog", id: "dlg", key: "dlg", fields: [] };
    expect(validateForm([field, dialog]).filter((i) => i.severity === "error")).toEqual([]);
  });

  it("warns that an old validate_async trigger ignores target", () => {
    const trigger = { on: "change", do: "validate_async", target: "other", fetchUrl: "/x/$value" };
    const field = { component: "input", id: "a", key: "a", triggers: [trigger] };
    const other = { component: "input", id: "other", key: "other" };
    expect(validateForm([field, other]).map((i) => i.code)).toContain("fetch-target-ignored");
  });
});

describe("validateForm JSON conditions", () => {
  const withCondition = (condition: unknown) => [
    { component: "input", id: "a", key: "a", triggers: [{ on: "change", do: "validate", condition }] },
    { component: "input", id: "country", key: "country" },
  ];

  it("accepts a condition on a field that exists", () => {
    const issues = validateForm(withCondition({ field: "country", operator: "eq", value: "NL" }));
    expect(issues).toEqual([]);
  });

  it("reports a condition on a field that does not", () => {
    const issues = validateForm(withCondition({ field: "contry", operator: "eq", value: "NL" }));
    expect(issues).toMatchObject([{ path: "fields[0].triggers[0].condition.field", code: "unknown-condition-field" }]);
  });

  it("accepts a dotted path whose first part is a group", () => {
    const form = [
      { component: "group", id: "address", key: "address", fields: [] },
      { component: "input", id: "a", key: "a", triggers: [{ on: "change", do: "validate", condition: { field: "address.zip", operator: "empty" } }] },
    ];
    expect(validateForm(form)).toEqual([]);
  });

  it("allows a function condition unless the form must be JSON", () => {
    const form = withCondition(() => true);
    expect(validateForm(form)).toEqual([]);
    expect(validateForm(form, { json: true })).toMatchObject([
      { path: "fields[0].triggers[0].condition", code: "function-value", severity: "error" },
    ]);
  });

  it("finds a function anywhere, in a class-built form too", () => {
    const field = new TextField({
      key: "a",
      triggers: [{ on: "change", do: "validate", condition: () => true }] as never,
    });
    expect(validateForm({ fields: [field] }, { json: true }).map((i) => i.code)).toEqual(["function-value"]);
  });

  it("passes a form that is plain JSON", () => {
    const form = withCondition({ field: "country", operator: "eq", value: "NL" });
    expect(validateForm(JSON.parse(JSON.stringify(form)), { json: true })).toEqual([]);
  });
});

describe("validateForm validateAsync URLs", () => {
  const field = (fetchUrl: string) => ({
    component: "input",
    id: "name",
    key: "name",
    triggers: [{ on: "change", do: "validateAsync", fetchUrl }],
  });

  it("reports a placeholder that matches no field key", () => {
    expect(validateForm([field("/check/{nmae}")])).toMatchObject([
      { path: "fields[0].triggers[0].fetchUrl", code: "unknown-placeholder", severity: "error" },
    ]);
  });

  it("accepts a placeholder that matches a key, and `$value`", () => {
    expect(validateForm([field("/check/{name}?v=$value")])).toEqual([]);
  });
});
