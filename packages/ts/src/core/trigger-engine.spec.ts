import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TriggerEngine } from "./trigger-engine";
import { TriggerContext } from "./interfaces/trigger-context";
import { FormFieldEventType, FieldEventData } from "./events/field-event-data";
import { FormFieldTrigger, TriggerAction } from "./interfaces/triggers";

function createContext(values: object = {}): TriggerContext {
  return {
    values: vi.fn(() => values),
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

function createEvent(overrides: Partial<FieldEventData> = {}): FieldEventData {
  return {
    type: FormFieldEventType.CHANGE,
    id: "field-1",
    name: "field-1",
    value: "hello",
    ...overrides,
  };
}

describe("TriggerEngine", () => {
  it("constructs without errors", () => {
    const engine = new TriggerEngine(createContext());
    expect(engine).toBeInstanceOf(TriggerEngine);
  });

  describe("event type filtering", () => {
    it("only runs triggers matching the event type", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.BLUR, do: TriggerAction.SUBMIT },
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT },
      ];

      engine.runFieldTriggers(triggers, createEvent({ type: FormFieldEventType.CHANGE }));

      expect(context.submit).toHaveBeenCalledTimes(1);
    });
  });

  describe("source filtering", () => {
    it("runs the trigger when no source is specified", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT },
      ];

      engine.runFieldTriggers(triggers, createEvent(), "some-source");

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("runs the trigger when the event source matches a single source string", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          source: "field-a",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent(), "field-a");

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("runs the trigger when the event source matches one of an array of sources", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          source: ["field-a", "field-b"],
        },
      ];

      engine.runFieldTriggers(triggers, createEvent(), "field-b");

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("skips the trigger when the source does not match", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          source: "field-a",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent(), "field-b");

      expect(context.submit).not.toHaveBeenCalled();
    });

    it("skips the trigger when a source is required but none was given", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          source: "field-a",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).not.toHaveBeenCalled();
    });
  });

  describe("condition gating", () => {
    it("does not run the trigger when the condition evaluates to false", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          condition: "not-the-value",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent({ value: "hello" }));

      expect(context.submit).not.toHaveBeenCalled();
    });

    it("runs the trigger when the condition evaluates to true", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          condition: "hello",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent({ value: "hello" }));

      expect(context.submit).toHaveBeenCalledTimes(1);
    });
  });

  describe("once", () => {
    it("only fires a trigger marked once a single time per id/type", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT, once: true },
      ];

      engine.runFieldTriggers(triggers, createEvent());
      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("fires repeatedly when once is not set", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT },
      ];

      engine.runFieldTriggers(triggers, createEvent());
      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).toHaveBeenCalledTimes(2);
    });
  });

  describe("debounce", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("delays execution by the debounce duration", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          debounce: 200,
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).not.toHaveBeenCalled();

      vi.advanceTimersByTime(200);

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("resets the timer when triggered again before it fires", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          debounce: 200,
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());
      vi.advanceTimersByTime(100);
      engine.runFieldTriggers(triggers, createEvent());
      vi.advanceTimersByTime(100);

      expect(context.submit).not.toHaveBeenCalled();

      vi.advanceTimersByTime(100);

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("runs immediately when debounce is 0 or unset", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT, debounce: 0 },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).toHaveBeenCalledTimes(1);
    });
  });

  describe("destroy", () => {
    it("clears pending debounce timers so they never fire", () => {
      vi.useFakeTimers();
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.SUBMIT,
          debounce: 200,
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());
      engine.destroy();
      vi.advanceTimersByTime(200);

      expect(context.submit).not.toHaveBeenCalled();
      vi.useRealTimers();
    });
  });

  describe("action handling", () => {
    it("UPDATE calls update with the target ids and patch", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.UPDATE,
          target: "field-2",
          state: { disabled: true },
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.update).toHaveBeenCalledWith(["field-2"], {
        disabled: true,
      });
    });

    it("UPDATE defaults target to the event id when no target is given", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.UPDATE,
          state: { disabled: true },
        },
      ];

      engine.runFieldTriggers(triggers, createEvent({ id: "field-1" }));

      expect(context.update).toHaveBeenCalledWith(["field-1"], {
        disabled: true,
      });
    });

    it("TOGGLE calls toggle with the target ids and props", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.TOGGLE,
          target: ["field-2", "field-3"],
          toggle: ["hidden"],
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.toggle).toHaveBeenCalledWith(
        ["field-2", "field-3"],
        ["hidden"],
      );
    });

    it("FETCH calls fetch with the normalized url and default replace mode", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: "/api/items/$value",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent({ value: "42" }));

      expect(context.fetch).toHaveBeenCalledWith(
        "/api/items/42",
        "replace",
        undefined,
        "field-1",
        false,
        expect.any(String),
      );
    });

    it("FETCH passes through the configured mode and projection", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);
      const projection = { target: "out", select: "name" };

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: "/api/items",
          mode: "merge",
          projection,
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.fetch).toHaveBeenCalledWith(
        "/api/items",
        "merge",
        projection,
        "field-1",
        false,
        expect.any(String),
      );
    });

    it("VALIDATE_ASYNC calls fetch in patch mode", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.VALIDATE_ASYNC,
          fetchUrl: "/api/validate/$value",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent({ value: "abc" }));

      expect(context.fetch).toHaveBeenCalledWith(
        "/api/validate/abc",
        "patch",
        undefined,
        undefined,
        true,
        expect.any(String),
        "field-1",
      );
    });

    it("names a request by its trigger, not by the value, so a newer one can replace it", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);
      const a: FormFieldTrigger = { on: FormFieldEventType.CHANGE, do: TriggerAction.FETCH, fetchUrl: "/api/a/$value" };
      const b: FormFieldTrigger = { on: FormFieldEventType.CHANGE, do: TriggerAction.FETCH, fetchUrl: "/api/b/$value" };

      engine.runFieldTriggers([a, b], createEvent({ value: "1" }));
      engine.runFieldTriggers([a, b], createEvent({ value: "2" }));

      const keys = (context.fetch as ReturnType<typeof vi.fn>).mock.calls.map((c) => c[5]);
      expect(keys[0]).toBe(keys[2]);
      expect(keys[1]).toBe(keys[3]);
      expect(keys[0]).not.toBe(keys[1]);
    });

    it("VALIDATE calls validate with the first target id and the rule", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);
      const validation = { rule: "required" } as any;

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.VALIDATE,
          target: "field-2",
          validation,
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.validate).toHaveBeenCalledWith("field-2", validation);
    });

    it("SUBMIT calls submit", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.SUBMIT },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.submit).toHaveBeenCalledTimes(1);
    });

    it("RESET calls reset", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        { on: FormFieldEventType.CHANGE, do: TriggerAction.RESET },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.reset).toHaveBeenCalledTimes(1);
    });

    it("OPEN_DIALOG calls open with the target", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.OPEN_DIALOG,
          target: "my-dialog",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.open).toHaveBeenCalledWith("my-dialog");
    });

    it("CLOSE_DIALOG calls close with the target", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.CLOSE_DIALOG,
          target: "my-dialog",
        },
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.close).toHaveBeenCalledWith("my-dialog");
    });

    it("LOAD normalizes the url and calls load with the event id", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.LOAD,
          protocol: "http",
          url: "/api/load/$value",
        } as any,
      ];

      engine.runFieldTriggers(triggers, createEvent({ value: "99" }));

      expect(context.load).toHaveBeenCalledWith(
        expect.objectContaining({ url: "/api/load/99" }),
        "field-1",
      );
    });

    it("LOAD calls load without normalizing for local protocols without a url", () => {
      const context = createContext();
      const engine = new TriggerEngine(context);

      const triggers: FormFieldTrigger[] = [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.LOAD,
          protocol: "storage",
          key: "my-key",
        } as any,
      ];

      engine.runFieldTriggers(triggers, createEvent());

      expect(context.load).toHaveBeenCalledWith(
        expect.objectContaining({ key: "my-key" }),
        "field-1",
      );
    });
  });
});
