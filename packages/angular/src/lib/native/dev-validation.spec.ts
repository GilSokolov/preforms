// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  CloseDialogButton,
  DialogField,
  FieldButton,
  FormElement,
  SelectField,
  SubmitButton,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// AIVAL-4: `<preforms>` runs validateForm in development and logs what it finds.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [validate]="validate" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  validate = true;
}

const brokenTrigger = {
  on: "change",
  do: "update",
  target: "ghost",
  state: { hidden: true },
} as const;

async function render(fields: FormElement[], validate = true) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.validate = validate;
  fixture.componentInstance.fields = fields;
  await settle(fixture);
  return fixture;
}

// Fields resolve their components asynchronously, and a dialog renders its content a step later.
async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    fixture.detectChanges();
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
  }
}

describe("<preforms> development check", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.restoreAllMocks();
  });

  const spy = () => vi.spyOn(console, "error").mockImplementation(() => {});

  it("logs a trigger that targets a field nobody has", async () => {
    const error = spy();
    await render([new TextField({ key: "name", triggers: [brokenTrigger] })]);
    expect(error).toHaveBeenCalledTimes(1);
    expect(String(error.mock.calls[0]![0])).toContain("unknown-trigger-target");
  });

  it("stays quiet for a clean form", async () => {
    const error = spy();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await render([new TextField({ key: "name" }), new SubmitButton("Go")]);
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  it("is silenced by [validate]=false", async () => {
    const error = spy();
    await render([new TextField({ key: "name", triggers: [brokenTrigger] })], false);
    expect(error).not.toHaveBeenCalled();
  });

  it("checks again when the fields change, reporting only what is new", async () => {
    const error = spy();
    const fixture = await render([new TextField({ key: "name", triggers: [brokenTrigger] })]);
    expect(error).toHaveBeenCalledTimes(1);

    fixture.componentInstance.fields = [
      new TextField({ key: "name", triggers: [brokenTrigger] }),
      new TextField({ key: "other", triggers: [{ ...brokenTrigger, target: "ghost2" }] }),
    ];
    fixture.changeDetectorRef.markForCheck();
    await settle(fixture);

    expect(error).toHaveBeenCalledTimes(2);
    const second = String(error.mock.calls[1]![0]);
    expect(second).toContain("ghost2");
    expect(second).toContain("1 problem in this form");
  });

  it("warns, not errors, about a choice field with no options", async () => {
    const error = spy();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await render([new SelectField({ key: "city", options: [] })]);
    expect(error).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]![0])).toContain("empty-options");
  });

  it("does not call a dialog's close button unknown: the form around the dialog resolves it", async () => {
    const error = spy();
    await render([
      new FieldButton({
        id: "open",
        key: "open",
        type: "button",
        label: "Open",
        triggers: [{ on: "click", do: TriggerAction.OPEN_DIALOG, target: "dlg" }],
      }),
      new DialogField({ key: "dlg", id: "dlg", fields: [new CloseDialogButton("dlg")] }),
    ]);
    expect(error).not.toHaveBeenCalled();
  });
});
