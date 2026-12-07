import { describe, expect, it } from "vitest";
import { OutputField } from "./output.field";

describe("OutputField", () => {
  it("sets component to 'output'", () => {
    const field = new OutputField({
      key: "totalPrice",
      for: ["unitPrice", "quantity"],
      calculation: "unitPrice * quantity",
    });

    expect(field.component).toBe("output");
  });

  it("stores the dependent field keys and calculation expression", () => {
    const field = new OutputField({
      key: "totalPrice",
      for: ["unitPrice", "quantity"],
      calculation: "unitPrice * quantity",
    });

    expect(field.for).toEqual(["unitPrice", "quantity"]);
    expect(field.calculation).toBe("unitPrice * quantity");
  });

  // API-5
  it("takes a function as its calculation", () => {
    const calculation = (v: Record<string, any>) => v["unitPrice"] * v["quantity"];
    const field = new OutputField({ key: "total", for: ["unitPrice", "quantity"], calculation });

    expect(field.calculation).toBe(calculation);
  });

  it("compiles `(v) => v.a * v.b` without annotations", () => {
    const field = new OutputField({ key: "total", for: ["a", "b"], calculation: (v) => v.a * v.b });

    expect(typeof field.calculation).toBe("function");
  });
});
