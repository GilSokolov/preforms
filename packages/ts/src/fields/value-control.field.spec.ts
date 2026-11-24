import { describe, expect, it } from "vitest";
import { ValueControlField } from "./value-control.field";

describe("ValueControlField", () => {
  it("uses the 'value-control' component and keeps the control name", () => {
    const field = new ValueControlField({ key: "stars", control: "star-rating", value: 3 });
    expect(field.component).toBe("value-control");
    expect(field.control).toBe("star-rating");
    expect(field.value).toBe(3);
  });

  it("cannot be pointed at another component", () => {
    const field = new ValueControlField({ key: "a", control: "x", component: "text" } as never);
    expect(field.component).toBe("value-control");
  });
});
