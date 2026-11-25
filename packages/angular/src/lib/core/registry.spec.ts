import { afterEach, describe, expect, it } from "vitest";
import { PreformsRegistry } from "./registry";

describe("PreformsRegistry", () => {
  afterEach(() => PreformsRegistry.clear());

  it("resolves a component registered under its new name by the old name too", () => {
    PreformsRegistry.register("caption", async () => class {} as never);
    expect(PreformsRegistry.resolve("caption")?.type).toBe("caption");
    expect(PreformsRegistry.resolve("form-description")?.type).toBe("caption");
  });

  it("returns nothing for a name that was never registered", () => {
    expect(PreformsRegistry.resolve("form-description")).toBeUndefined();
  });
});
