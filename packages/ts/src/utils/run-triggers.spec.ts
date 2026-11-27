import { describe, expect, it } from "vitest";
import type { ConditionContext, FieldTrigger } from "../core/interfaces/triggers";
import { shouldTrigger } from "./run-triggers";

const ctx = (values: object): ConditionContext => ({ values: () => values });
const trigger = (condition: unknown) => ({ on: "change", do: "validate", condition }) as FieldTrigger<unknown>;

describe("shouldTrigger", () => {
  it("fires with no condition", () => {
    expect(shouldTrigger(trigger(undefined), "x", ctx({}))).toBe(true);
  });

  it("tests the value that fired it when there is no `field`", () => {
    const t = trigger({ operator: "eq", value: "a" });
    expect(shouldTrigger(t, "a", ctx({ other: "b" }))).toBe(true);
    expect(shouldTrigger(t, "b", ctx({ other: "a" }))).toBe(false);
  });

  it("tests another field when `field` names one", () => {
    const t = trigger({ field: "country", operator: "eq", value: "NL" });
    expect(shouldTrigger(t, "ignored", ctx({ country: "NL" }))).toBe(true);
    expect(shouldTrigger(t, "NL", ctx({ country: "DE" }))).toBe(false);
  });

  it("reads a dotted path into a group", () => {
    const t = trigger({ field: "address.country", operator: "eq", value: "NL" });
    expect(shouldTrigger(t, "", ctx({ address: { country: "NL" } }))).toBe(true);
    expect(shouldTrigger(t, "", ctx({ address: {} }))).toBe(false);
  });

  it("takes operators that need no value", () => {
    const t = trigger({ field: "note", operator: "notEmpty" });
    expect(shouldTrigger(t, "", ctx({ note: "hi" }))).toBe(true);
    expect(shouldTrigger(t, "", ctx({ note: "" }))).toBe(false);
  });

  it("matches what a function condition does with ctx.values()", () => {
    const asJson = trigger({ field: "age", operator: "gte", value: 18 });
    const asFn = trigger((c: ConditionContext) => (c.values() as { age: number }).age >= 18);
    for (const age of [10, 18, 40]) {
      expect(shouldTrigger(asJson, "", ctx({ age }))).toBe(shouldTrigger(asFn, "", ctx({ age })));
    }
  });
});
