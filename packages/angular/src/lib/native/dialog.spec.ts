// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  CloseDialogButton,
  DialogField,
  FieldButton,
  FormElement,
  SubmitButton,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-11: dialogs opened and closed by triggers. jsdom has no showModal()/close() on
// <dialog>, so install the part of the contract the component relies on: they toggle `open`.
function polyfillDialog() {
  const proto = HTMLDialogElement.prototype as any;
  proto.showModal = function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close = function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

const opener = (id: string, target: string) =>
  new FieldButton({
    id,
    key: id,
    type: "button",
    label: `Open ${target}`,
    triggers: [{ on: "click", do: TriggerAction.OPEN_DIALOG, target }],
  });

const dialog = (id: string, ...fields: FormElement[]) =>
  new DialogField({ key: id, id, fields });

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const click = async (selector: string) => {
    el.querySelector<HTMLButtonElement>(selector)!.click();
    await settle(fixture);
  };
  return {
    host: fixture.componentInstance,
    isOpen: (id: string) => el.querySelector<HTMLDialogElement>(`dialog#${id}`)!.open,
    clickOpener: (id: string) => click(`button[name="${id}"], button#${id}`),
    click,
    el,
    type: async (selector: string, text: string) => {
      const input = el.querySelector<HTMLInputElement>(selector)!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

describe("dialog triggers", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    polyfillDialog();
  });

  afterEach(() => TestBed.resetTestingModule());

  const fields = () => [
    opener("open-a", "dlg-a"),
    opener("open-b", "dlg-b"),
    dialog("dlg-a", new TextField({ key: "note", id: "note" }), new CloseDialogButton("dlg-a")),
    dialog("dlg-b", new CloseDialogButton("dlg-b")),
  ];

  it("renders dialogs closed", async () => {
    const { isOpen } = await render(fields());

    expect(isOpen("dlg-a")).toBe(false);
    expect(isOpen("dlg-b")).toBe(false);
  });

  it("opens the dialog an OPEN_DIALOG trigger targets", async () => {
    const { isOpen, clickOpener } = await render(fields());

    await clickOpener("open-a");

    expect(isOpen("dlg-a")).toBe(true);
  });

  it("leaves other dialogs alone", async () => {
    const { isOpen, clickOpener } = await render(fields());

    await clickOpener("open-a");

    expect(isOpen("dlg-b")).toBe(false);
  });

  it("closes through a CloseDialogButton inside the dialog", async () => {
    const { isOpen, clickOpener, click } = await render(fields());

    await clickOpener("open-a");
    await click("dialog#dlg-a button[type=button]:not(.preforms-dialog-close-btn)");

    expect(isOpen("dlg-a")).toBe(false);
  });

  it("closes through the built-in close button", async () => {
    const { isOpen, clickOpener, click } = await render(fields());

    await clickOpener("open-a");
    await click("dialog#dlg-a .preforms-dialog-close-btn");

    expect(isOpen("dlg-a")).toBe(false);
  });

  it("can be opened again after closing", async () => {
    const { isOpen, clickOpener, click } = await render(fields());

    await clickOpener("open-a");
    await click("dialog#dlg-a .preforms-dialog-close-btn");
    await clickOpener("open-a");

    expect(isOpen("dlg-a")).toBe(true);
  });

  it("opening one dialog does not close another that is open", async () => {
    const { isOpen, clickOpener } = await render(fields());

    await clickOpener("open-a");
    await clickOpener("open-b");

    expect(isOpen("dlg-a")).toBe(true);
    expect(isOpen("dlg-b")).toBe(true);
  });

  it("saves the dialog's values into the form and closes on submit", async () => {
    const { host, isOpen, clickOpener, click, type } = await render([
      opener("open-a", "dlg-a"),
      dialog("dlg-a", new TextField({ key: "note", id: "note" }), new SubmitButton("Save")),
    ]);

    await clickOpener("open-a");
    await type("dialog#dlg-a input[name=note]", "hello");
    await click("dialog#dlg-a button[type=submit]");

    expect(isOpen("dlg-a")).toBe(false);
    expect(host.preforms.form.value["dlg-a"]).toEqual({ note: "hello" });
  });
});
