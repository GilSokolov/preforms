import { describe, expect, it } from "vitest";
import { FormActions } from "./form-actions.field";
import { FieldButton } from "../core/models/field-button";

describe("FormActions", () => {
  const buttons = () => [
    new FieldButton({ type: "submit", label: "Save" }),
    new FieldButton({ type: "button", label: "Cancel" }),
  ];

  it("is a keyless wrapper of kind 'form-actions'", () => {
    const field = new FormActions(buttons());
    expect(field.component).toBe("form-actions");
    expect(field.kind).toBe("wrapper");
    expect(field.key).toBeUndefined();
  });

  it("keeps children in the order given", () => {
    const fields = buttons();
    expect(new FormActions(fields).fields.map((f) => f.label)).toEqual(["Save", "Cancel"]);
    expect(new FormActions({ fields }).fields).toBe(fields);
  });

  it("accepts gap and position but does not keep them", () => {
    const field = new FormActions(buttons(), { gap: "1px", position: "start" }) as any;
    expect(field.gap).toBeUndefined();
    expect(field.position).toBeUndefined();
  });

  it("keeps className, label and style", () => {
    const field = new FormActions(buttons(), {
      className: "x",
      label: "Actions",
      style: { color: "red" },
    });
    expect(field.className).toBe("x");
    expect(field.label).toBe("Actions");
    expect(field.style).toEqual({ color: "red" });
  });
});
