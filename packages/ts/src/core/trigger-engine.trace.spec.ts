import { afterEach, describe, expect, it, vi } from "vitest";
import { TriggerEngine, type TriggerTrace } from "./trigger-engine";
import { TriggerContext } from "./interfaces/trigger-context";
import { FieldEventType, FieldEventData } from "./events/field-event-data";
import { FieldTrigger, TriggerAction } from "./interfaces/triggers";

const context = (): TriggerContext => ({
  values: vi.fn(() => ({})),
  submit: vi.fn(),
  reset: vi.fn(),
  fetch: vi.fn(),
  update: vi.fn(),
  validate: vi.fn(),
  toggle: vi.fn(),
  open: vi.fn(),
  close: vi.fn(),
  load: vi.fn(),
});

const event = (overrides: Partial<FieldEventData> = {}): FieldEventData => ({
  type: FieldEventType.CHANGE,
  id: "country",
  name: "country",
  value: "hello",
  ...overrides,
});

function setup() {
  const entries: TriggerTrace[] = [];
  const engine = new TriggerEngine(context(), (e) => entries.push(e));
  return { engine, entries };
}

describe("TriggerEngine trace", () => {
  afterEach(() => vi.useRealTimers());

  it("reports a trigger that ran, with its id, action and the event", () => {
    const { engine, entries } = setup();
    engine.runFieldTriggers([{ id: "t1", on: "change", do: TriggerAction.RESET }], event());
    expect(entries).toEqual([
      { fieldId: "country", event: "change", value: "hello", trigger: "t1", action: "reset", target: undefined, outcome: "ran" },
    ]);
  });

  it("reports nothing for a trigger of another event type", () => {
    const { engine, entries } = setup();
    engine.runFieldTriggers([{ on: "blur", do: TriggerAction.RESET }], event());
    expect(entries).toEqual([]);
  });

  it("reports a source mismatch", () => {
    const { engine, entries } = setup();
    engine.runFieldTriggers([{ on: "change", do: TriggerAction.RESET, source: "other" }], event(), "country");
    expect(entries.map((e) => e.outcome)).toEqual(["skipped: source"]);
  });

  it("reports a failed condition", () => {
    const { engine, entries } = setup();
    engine.runFieldTriggers([{ on: "change", do: TriggerAction.RESET, condition: "nope" }], event());
    expect(entries.map((e) => e.outcome)).toEqual(["skipped: condition"]);
  });

  it("reports a once trigger the second time", () => {
    const { engine, entries } = setup();
    const triggers: FieldTrigger[] = [{ on: "change", do: TriggerAction.RESET, once: true }];
    engine.runFieldTriggers(triggers, event());
    engine.runFieldTriggers(triggers, event());
    expect(entries.map((e) => e.outcome)).toEqual(["ran", "skipped: once"]);
  });

  it("reports debounced, then ran when the timer fires", () => {
    vi.useFakeTimers();
    const { engine, entries } = setup();
    engine.runFieldTriggers([{ on: "change", do: TriggerAction.RESET, debounce: 100 }], event());
    expect(entries.map((e) => e.outcome)).toEqual(["debounced"]);
    vi.advanceTimersByTime(100);
    expect(entries.map((e) => e.outcome)).toEqual(["debounced", "ran"]);
  });

  it("does nothing extra without a trace callback", () => {
    const ctx = context();
    new TriggerEngine(ctx).runFieldTriggers([{ on: "change", do: TriggerAction.RESET }], event());
    expect(ctx.reset).toHaveBeenCalled();
  });
});

describe("TriggerEngine submit skipValidation", () => {
  it("asks the context to submit without validating", () => {
    const ctx = context();
    new TriggerEngine(ctx).runFieldTriggers(
      [{ on: "change", do: TriggerAction.SUBMIT, skipValidation: true }],
      event(),
    );
    expect(ctx.submit).toHaveBeenCalledWith("country", { skipValidation: true });
  });

  it("submits as before without it", () => {
    const ctx = context();
    new TriggerEngine(ctx).runFieldTriggers([{ on: "change", do: TriggerAction.SUBMIT }], event());
    expect(ctx.submit).toHaveBeenCalledWith("country");
  });
});
