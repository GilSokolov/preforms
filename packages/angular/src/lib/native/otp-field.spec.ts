// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, Otp, Submit } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-12: a one-time code as one box per character; the form sees one string.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(config: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new Otp({ key: "code", label: "Code", ...config } as any),
    new Submit(),
  ];
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const boxes = () => Array.from(el.querySelectorAll<HTMLInputElement>("input.preforms-otp-box"));
  const form = () => fixture.componentInstance.preforms.form;
  const type = async (i: number, text: string) => {
    const box = boxes()[i];
    box.focus();
    box.value = text;
    box.dispatchEvent(new Event("input", { bubbles: true }));
    await settle(fixture);
  };
  return {
    el,
    host: fixture.componentInstance,
    form,
    boxes,
    type,
    shown: () => boxes().map((b) => b.value).join("|"),
    value: () => form().getRawValue()["code"] as string,
    active: () => boxes().indexOf(document.activeElement as HTMLInputElement),
    key: async (i: number, key: string) => {
      boxes()[i].focus();
      boxes()[i].dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
      await settle(fixture);
    },
    paste: async (i: number, text: string) => {
      const event = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
      boxes()[i].dispatchEvent(event);
      await settle(fixture);
      return event;
    },
    set: async (value: string) => {
      form().get("code")!.setValue(value);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("native otp field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders one box per character in a labelled group, the label pointing at the first", async () => {
    const r = await render();
    expect(r.boxes()).toHaveLength(6);
    expect(r.el.querySelector('[role="group"]')?.getAttribute("aria-label")).toBe("Code");
    expect(r.el.querySelector("label")?.getAttribute("for")).toBe(r.boxes()[0].id);
    expect(r.boxes()[2].getAttribute("aria-label")).toBe("Code, digit 3 of 6");
  });

  it("asks the browser for a one-time code on the first box only", async () => {
    const r = await render();
    expect(r.boxes()[0].getAttribute("autocomplete")).toBe("one-time-code");
    expect(r.boxes()[1].getAttribute("autocomplete")).toBe("off");
  });

  it("uses the numeric keypad for digits and plain text for characters", async () => {
    expect((await render()).boxes()[0].getAttribute("inputmode")).toBe("numeric");
    TestBed.resetTestingModule();
    expect((await render({ numeric: false })).boxes()[0].getAttribute("inputmode")).toBe("text");
  });

  it("honours length", async () => {
    expect((await render({ length: 4 })).boxes()).toHaveLength(4);
  });

  it("starts empty", async () => {
    const r = await render();
    expect(r.value()).toBe("");
    expect(r.shown()).toBe("|||||");
  });

  it("builds the value as digits are typed, moving to the next box", async () => {
    const r = await render();
    await r.type(0, "4");
    expect(r.active()).toBe(1);
    await r.type(1, "8");
    await r.type(2, "2");
    expect(r.value()).toBe("482");
    expect(r.shown()).toBe("4|8|2|||");
  });

  it("ignores a letter in a numeric code, and accepts it when numeric is off", async () => {
    const r = await render();
    await r.type(0, "x");
    expect(r.value()).toBe("");
    expect(r.boxes()[0].value).toBe("");
    TestBed.resetTestingModule();
    const t = await render({ numeric: false });
    await t.type(0, "x");
    expect(t.value()).toBe("x");
  });

  it("spreads several characters typed or auto-filled into one box across the boxes", async () => {
    const r = await render();
    await r.type(0, "482913");
    expect(r.value()).toBe("482913");
    expect(r.shown()).toBe("4|8|2|9|1|3");
  });

  it("fills the boxes from a pasted code, and stops the paste going into one box", async () => {
    const r = await render();
    const event = await r.paste(0, "482 913");
    expect(event.defaultPrevented).toBe(true);
    expect(r.value()).toBe("482913");
  });

  it("pastes a partial code from the box it was pasted into", async () => {
    const r = await render();
    await r.type(0, "4");
    await r.paste(1, "82");
    expect(r.value()).toBe("482");
    expect(r.active()).toBe(3);
  });

  it("drops what does not fit when the paste is longer than the code", async () => {
    const r = await render({ length: 4 });
    await r.paste(0, "123456");
    expect(r.value()).toBe("1234");
  });

  it("goes back and clears the previous box on Backspace in an empty one", async () => {
    const r = await render();
    await r.type(0, "4");
    await r.type(1, "8");
    await r.key(2, "Backspace");
    expect(r.value()).toBe("4");
    expect(r.active()).toBe(1);
  });

  it("clears the box when its character is deleted, without moving", async () => {
    const r = await render();
    await r.type(0, "4");
    await r.type(1, "");
    expect(r.value()).toBe("4");
    expect(r.shown()).toBe("4|||||");
  });

  it("moves between boxes with the arrow keys", async () => {
    const r = await render();
    await r.key(2, "ArrowLeft");
    expect(r.active()).toBe(1);
    await r.key(1, "ArrowRight");
    expect(r.active()).toBe(2);
    await r.key(0, "ArrowLeft");
    expect(r.active()).toBe(0);
  });

  it("is invalid until the code is complete, with a message", async () => {
    const r = await render({ required: true });
    expect(r.form().valid).toBe(false);
    await r.type(0, "4829");
    expect(r.form().get("code")!.errors?.["otp"]?.message).toBe("must be 6 digits");
    await r.type(4, "1");
    await r.type(5, "3");
    expect(r.form().valid).toBe(true);
  });

  it("follows a value set from outside, and empties on reset", async () => {
    const r = await render({ value: "123456" });
    expect(r.shown()).toBe("1|2|3|4|5|6");
    await r.set("");
    expect(r.shown()).toBe("|||||");
    await r.set("98");
    expect(r.shown()).toBe("9|8||||");
  });

  it("hides the characters when masked", async () => {
    const r = await render({ masked: true });
    expect(r.boxes().every((b) => b.type === "password")).toBe(true);
    TestBed.resetTestingModule();
    expect((await render()).boxes().every((b) => b.type === "text")).toBe(true);
  });

  it("marks the field dirty when the user types", async () => {
    const r = await render();
    expect(r.form().get("code")!.dirty).toBe(false);
    await r.type(0, "4");
    expect(r.form().get("code")!.dirty).toBe(true);
  });

  it("submits the code as a string", async () => {
    const r = await render();
    await r.type(0, "482913");
    await r.submit();
    expect(r.host.submissions.at(-1)?.["code"]).toBe("482913");
  });

  it("is read-only and disabled with the field", async () => {
    const ro = await render({ readonly: true, value: "1234" });
    expect(ro.boxes().every((b) => b.readOnly)).toBe(true);
    TestBed.resetTestingModule();
    const off = await render({ disabled: true });
    expect(off.boxes().every((b) => b.disabled)).toBe(true);
  });
});
