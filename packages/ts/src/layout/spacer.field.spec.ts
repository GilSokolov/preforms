import { describe, expect, it } from "vitest";
import { Spacer } from "./spacer.field";

describe("Spacer", () => {
  it("sets component to 'spacer'", () => {
    const field = new Spacer();
    expect(field.component).toBe("spacer");
  });

  it("accepts a custom className via config", () => {
    const field = new Spacer({ className: "my-spacer" });
    expect(field.className).toBe("my-spacer");
  });
});
