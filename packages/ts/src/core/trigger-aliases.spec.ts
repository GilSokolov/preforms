import { describe, expect, it, vi } from "vitest";
import { canonicalAction, canonicalEvent } from "./trigger-aliases";
import { TriggerEngine } from "./trigger-engine";
import { TriggerAction } from "./interfaces/triggers";
import { FormEventType } from "./events/form-event-type";
import { FieldEventType } from "./events/field-event-data";

describe("trigger aliases", () => {
  it("maps the old snake_case strings and leaves current ones alone", () => {
    expect(canonicalAction("validate_async")).toBe("validateAsync");
    expect(canonicalAction("open_dialog")).toBe("openDialog");
    expect(canonicalAction("fetch")).toBe("fetch");
    expect(canonicalEvent("become_dirty")).toBe("becomeDirty");
    expect(canonicalEvent("close_dialog")).toBe("closeDialog");
    expect(canonicalEvent("change")).toBe("change");
  });

  it("agrees with the enums", () => {
    expect(canonicalAction("validate_async")).toBe(TriggerAction.VALIDATE_ASYNC);
    expect(canonicalAction("open_dialog")).toBe(TriggerAction.OPEN_DIALOG);
    expect(canonicalAction("close_dialog")).toBe(TriggerAction.CLOSE_DIALOG);
    expect(canonicalEvent("become_dirty")).toBe(FormEventType.BECOME_DIRTY);
    expect(canonicalEvent("become_pristine")).toBe(FormEventType.BECOME_PRISTINE);
    expect(canonicalEvent("open_dialog")).toBe(FormEventType.OPEN_DIALOG);
  });

  it("the engine still runs a trigger written with an old action name", () => {
    const open = vi.fn();
    const engine = new TriggerEngine({ open, getValue: () => undefined } as never);
    engine.runFieldTriggers(
      [{ on: FieldEventType.CLICK, do: "open_dialog" as never, target: "dlg" } as never],
      { type: FieldEventType.CLICK, id: "a", name: "a", value: "" },
    );
    expect(open).toHaveBeenCalledWith("dlg");
  });
});
