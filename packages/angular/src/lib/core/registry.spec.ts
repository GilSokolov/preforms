import { afterEach, describe, expect, it } from "vitest";
import { DynamicFormRegistry } from "./registry";

describe("DynamicFormRegistry", () => {
  afterEach(() => DynamicFormRegistry.clear());

  it("resolves a component registered under its new name by the old name too", () => {
    DynamicFormRegistry.register("caption", async () => class {} as never);
    expect(DynamicFormRegistry.resolve("caption")?.type).toBe("caption");
    expect(DynamicFormRegistry.resolve("form-description")?.type).toBe("caption");
  });

  it("returns nothing for a name that was never registered", () => {
    expect(DynamicFormRegistry.resolve("form-description")).toBeUndefined();
  });
});
