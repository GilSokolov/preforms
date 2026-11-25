import { describe, expect, it } from "vitest";
import { Reset } from "./reset-button.field";
import { Submit } from "./submit-button.field";
import { Confirm } from "./confirm-button.field";
import { CloseDialog } from "./close-dialog-button.field";
import { TriggerAction } from "../core";

describe("Reset", () => {
  it("defaults to label 'Reset' and type 'reset'", () => {
    const field = new Reset();
    expect(field.label).toBe("Reset");
    expect(field.type).toBe("reset");
  });

  it("accepts a custom label via the shorthand constructor", () => {
    const field = new Reset("Clear");
    expect(field.label).toBe("Clear");
    expect(field.type).toBe("reset");
  });

  it("always forces type to 'reset' even via full config", () => {
    const field = new Reset({ key: "resetBtn", type: "submit" });
    expect(field.type).toBe("reset");
  });
});

describe("Submit", () => {
  it("defaults to label 'Submit' and type 'submit'", () => {
    const field = new Submit();
    expect(field.label).toBe("Submit");
    expect(field.type).toBe("submit");
  });

  it("accepts a custom label via the shorthand constructor", () => {
    const field = new Submit("Save");
    expect(field.label).toBe("Save");
  });
});

describe("Confirm", () => {
  it("defaults to label 'Confirm' and type 'submit'", () => {
    const field = new Confirm();
    expect(field.label).toBe("Confirm");
    expect(field.type).toBe("submit");
  });

  it("allows overriding the type via config", () => {
    const field = new Confirm({ key: "confirmBtn", type: "button" });
    expect(field.type).toBe("button");
  });
});

describe("CloseDialog", () => {
  it("defaults the label to 'Close' and type to 'button'", () => {
    const field = new CloseDialog("settingsDialog");
    expect(field.label).toBe("Close");
    expect(field.type).toBe("button");
  });

  it("stores the target dialog id and wires a close trigger", () => {
    const field = new CloseDialog("settingsDialog", "Cancel");

    expect(field.target).toBe("settingsDialog");
    expect(field.label).toBe("Cancel");
    expect(field.triggers).toEqual([
      {
        on: "click",
        do: TriggerAction.CLOSE_DIALOG,
        target: "settingsDialog",
      },
    ]);
  });

  it("sets the command and commandfor attributes to target the dialog", () => {
    const field = new CloseDialog("settingsDialog");
    expect(field.command).toBe("close");
    expect(field.commandfor).toBe("settingsDialog");
  });
});

// Types only: every button builds its own `type`, so config must not require it.
describe("button constructors accept a config without `type`", () => {
  it("compiles and keeps each button's own type", () => {
    expect(new Reset({ label: "Reset" }).type).toBe("reset");
    expect(new Confirm({ label: "OK" }).type).toBe("submit");
    expect(new CloseDialog("dlg", { className: "danger" }).type).toBe("button");
  });
});
