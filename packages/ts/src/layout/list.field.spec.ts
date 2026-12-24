import { describe, expect, it } from "vitest";
import { normalizeForm } from "../schema/normalize-form";
import { validateForm } from "../schema/validate-form";
import { List, ListItem } from "./list.field";

describe("List", () => {
  it("sets component to 'list' and a default className", () => {
    const field = new List(["one", "two"]);
    expect(field.component).toBe("list");
    expect(field.className).toBe("preforms-form-list");
  });

  it("supports the shorthand string-array constructor", () => {
    const field = new List(["one", "two"]);
    expect(field.options).toEqual(["one", "two"]);
  });

  it("supports the full config object constructor", () => {
    const field = new List({
      options: ["a", "b", "c"],
      className: "custom-list",
    });

    expect(field.options).toEqual(["a", "b", "c"]);
    expect(field.className).toBe("custom-list");
  });
});

describe("List rows", () => {
  it("takes ListItem rows, groups and a subtitle, all plain data", () => {
    const field = new List({
      subtitle: "4 payments",
      options: [
        new List({ label: "Charges", options: [new ListItem({ icon: "percent", label: "Fees", value: "25.45" })] }),
        new ListItem({ label: "Net", value: "469.55", prominent: true }),
      ],
    });

    expect(JSON.parse(JSON.stringify(field))).toMatchObject({
      subtitle: "4 payments",
      options: [
        { label: "Charges", options: [{ icon: "percent", label: "Fees", value: "25.45" }] },
        { label: "Net", value: "469.55", prominent: true },
      ],
    });
  });

  it("writes a nested list as JSON the strict schema accepts", () => {
    const list = new List({
      id: "payout",
      options: [new List({ label: "Charges", options: [new ListItem({ label: "Fees" })] })],
    });

    expect(validateForm([JSON.parse(JSON.stringify(list))])).toEqual([]);
  });

  it("validates as JSON and is left as written by normalizeForm", () => {
    const form = [
      {
        component: "list",
        id: "payout",
        subtitle: "4 payments",
        options: [{ options: [{ icon: "coins", label: "Gross", value: "495.00" }] }, { label: "Net", prominent: true }],
      },
    ];

    expect(validateForm(form)).toEqual([]);
    expect((normalizeForm(form) as unknown as List[])[0]!.options).toEqual(form[0]!.options);
  });
});
