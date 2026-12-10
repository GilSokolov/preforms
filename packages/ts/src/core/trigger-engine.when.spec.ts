import { afterEach, describe, expect, it, vi } from "vitest";
import { TriggerEngine, TriggerTrace } from "./trigger-engine";
import { TriggerContext } from "./interfaces/trigger-context";
import { FieldEventData, FieldEventType } from "./events/field-event-data";
import { FieldTrigger } from "./interfaces/triggers";

function createContext(evaluate?: TriggerContext["evaluate"]): TriggerContext {
  return {
    values: vi.fn(() => ({})),
    ...(evaluate ? { evaluate } : {}),
    submit: vi.fn(),
    reset: vi.fn(),
    fetch: vi.fn(),
    update: vi.fn(),
    validate: vi.fn(),
    toggle: vi.fn(),
    open: vi.fn(),
    close: vi.fn(),
    load: vi.fn(),
  };
}

const event = (type: FieldEventType, id = "button"): FieldEventData => ({ type, id, name: id, value: "x" });

const hideWhen: FieldTrigger = {
  on: ["change", "click"],
  do: "update",
  condition: { when: "left === 0" },
  state: { hidden: true },
  else: { hidden: false },
};

describe("TriggerEngine: expression conditions, else and event lists", () => {
  afterEach(() => vi.restoreAllMocks());

  it("applies state when the expression is truthy and else when it is not", () => {
    const evaluate = vi.fn().mockReturnValueOnce(true).mockReturnValueOnce(0);
    const context = createContext(evaluate);
    const engine = new TriggerEngine(context);

    engine.runFieldTriggers([hideWhen], event(FieldEventType.CHANGE));
    engine.runFieldTriggers([hideWhen], event(FieldEventType.CHANGE));

    expect(evaluate).toHaveBeenCalledWith("left === 0", "button");
    expect(vi.mocked(context.update).mock.calls).toEqual([
      [["button"], { hidden: true }],
      [["button"], { hidden: false }],
    ]);
  });

  it("runs on every event in the list and no other", () => {
    const context = createContext(() => true);
    const engine = new TriggerEngine(context);

    for (const type of [FieldEventType.CHANGE, FieldEventType.CLICK, FieldEventType.BLUR]) {
      engine.runFieldTriggers([hideWhen], event(type));
    }

    expect(context.update).toHaveBeenCalledTimes(2);
  });

  it("applies else with the other condition forms too", () => {
    const context = createContext();
    new TriggerEngine(context).runFieldTriggers(
      [{ on: "change", do: "update", condition: "y", state: { label: "yes" }, else: { label: "no" } }],
      event(FieldEventType.CHANGE),
    );
    expect(context.update).toHaveBeenCalledWith(["button"], { label: "no" });
  });

  it.each([
    ["the expression throws", createContext(() => { throw new Error("Unknown name 'left'"); })],
    ["the context cannot evaluate", createContext()],
  ])("changes nothing and reports when %s", (_, context) => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const trace: TriggerTrace[] = [];

    new TriggerEngine(context, (t) => trace.push(t)).runFieldTriggers([hideWhen], event(FieldEventType.CHANGE));

    expect(context.update).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledOnce();
    expect(trace.map((t) => t.outcome)).toEqual(["skipped: condition"]);
  });

  it("debounces a list of events per event type, as separate triggers did", () => {
    vi.useFakeTimers();
    const context = createContext(() => true);
    const engine = new TriggerEngine(context);
    const trigger = { ...hideWhen, debounce: 10 };

    engine.runFieldTriggers([trigger], event(FieldEventType.CHANGE));
    engine.runFieldTriggers([trigger], event(FieldEventType.CHANGE));
    vi.advanceTimersByTime(20);

    expect(context.update).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

describe("TriggerEngine: an empty string in `state`", () => {
  it("is written as it is, not read as a path to the whole form value", () => {
    const context = { ...createContext(), values: () => ({ move: "tackle" }) };

    new TriggerEngine(context).runFieldTriggers(
      [{ on: "change", do: "update", state: { value: "" } }],
      event(FieldEventType.CHANGE),
    );

    expect(context.update).toHaveBeenCalledWith(["button"], { value: "" });
  });
});
