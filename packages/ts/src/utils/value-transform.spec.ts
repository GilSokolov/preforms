import { afterEach, describe, expect, it, vi } from "vitest";
import { applyValueTransform } from "./value-transform";

describe("applyValueTransform", () => {
  afterEach(() => vi.restoreAllMocks());

  it("runs the built-ins", () => {
    expect(applyValueTransform("trim", "  a ")).toBe("a");
    expect(applyValueTransform("uppercase", "ab-1")).toBe("AB-1");
    expect(applyValueTransform("lowercase", "AB")).toBe("ab");
    expect(applyValueTransform("digits", "(555) 010-2030")).toBe("5550102030");
  });

  it("runs an array in order", () => {
    expect(applyValueTransform(["trim", "lowercase"], "  Jane@Example.COM ")).toBe("jane@example.com");
  });

  it("skips trim while typing", () => {
    expect(applyValueTransform(["trim", "uppercase"], "ab ", { typing: true })).toBe("AB ");
  });

  it("passes non-strings and a missing name through", () => {
    expect(applyValueTransform("uppercase", 5)).toBe(5);
    expect(applyValueTransform("uppercase", null)).toBeNull();
    expect(applyValueTransform(undefined, "a")).toBe("a");
  });

  it("uses a custom transform, which wins over a built-in of the same name", () => {
    const custom = { slug: (v: string) => v.replace(/\s+/g, "-"), trim: () => "custom" };
    expect(applyValueTransform("slug", "a b c", { custom })).toBe("a-b-c");
    expect(applyValueTransform("trim", " x ", { custom })).toBe("custom");
  });

  it("reports an unknown name and leaves the value alone", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(applyValueTransform("nope", "a")).toBe("a");
    expect(error).toHaveBeenCalled();
  });
});
