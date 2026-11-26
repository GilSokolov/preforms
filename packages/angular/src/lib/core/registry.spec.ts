import { afterEach, describe, expect, it, vi } from "vitest";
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

  it("stays quiet when the same loader registers again, and warns for a different one", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const loader = async () => class {} as never;

    PreformsRegistry.register("editor", loader);
    PreformsRegistry.register("editor", loader);
    expect(warn).not.toHaveBeenCalled();

    PreformsRegistry.register("editor", async () => class {} as never);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
