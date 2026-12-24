// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  Checkbox,
  FieldArray,
  Radio,
  Select,
  Submit,
  Textarea,
  TextField,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// SIG-7: `<preforms [disabled]>` and `<preforms [readonly]>` lock the whole form.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    [disabled]="disabled"
    [readonly]="readonly"
    (submittedData)="sent = $event"
  />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  disabled = false;
  readonly = false;
  sent: unknown;
  fields = [
    new TextField({ key: "name", label: "Name", value: "Ada" }),
    new TextField({ key: "locked", label: "Locked", value: "x", disabled: true }),
    new Textarea({ key: "bio", label: "Bio", value: "hi" }),
    new Checkbox({ key: "agree", label: "Agree", value: false }),
    new Radio({ key: "size", options: ["s", "m"], value: "s" }),
    new Select({ key: "color", options: ["red", "blue"], value: "red" }),
    new FieldArray({
      key: "phones",
      addButton: true,
      removeButton: true,
      fields: [new TextField({ key: "number" })],
      value: [{ number: "1" }, { number: "2" }],
    }),
    new Submit({ label: "Send" }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(opts: { disabled?: boolean; readonly?: boolean } = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  Object.assign(fixture.componentInstance, opts);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const q = <E extends Element>(sel: string) => el.querySelector<E>(sel)!;
  return {
    host: fixture.componentInstance,
    q,
    set: async (patch: { disabled?: boolean; readonly?: boolean }) => {
      Object.assign(fixture.componentInstance, patch);
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      await settle(fixture);
    },
    // Dispatch a cancelable event; true when something called preventDefault.
    blocked: (target: Element, type: string, init: EventInit & { key?: string } = {}) => {
      const e =
        type === "keydown"
          ? new KeyboardEvent(type, { bubbles: true, cancelable: true, ...init })
          : new MouseEvent(type, { bubbles: true, cancelable: true, ...init });
      target.dispatchEvent(e);
      return e.defaultPrevented;
    },
  };
}

describe("<preforms [disabled]>", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("disables every control, and the state signals follow", async () => {
    const f = await render({ disabled: true });
    expect(f.host.form.form.disabled).toBe(true);
    expect(f.q<HTMLInputElement>('input[name="name"]').disabled).toBe(true);
    expect(f.host.form.state.value()).toMatchObject({ name: "Ada" }); // all disabled: all reported
    expect(f.host.form.state.valid()).toBe(false); // a disabled form has status DISABLED
  });

  it("enables them again, but keeps a field disabled that is disabled in its config", async () => {
    const f = await render({ disabled: true });
    await f.set({ disabled: false });
    expect(f.q<HTMLInputElement>('input[name="name"]').disabled).toBe(false);
    expect(f.q<HTMLInputElement>('input[name="locked"]').disabled).toBe(true);
    expect(f.host.form.form.get("locked")!.disabled).toBe(true);
  });

  it("stays on when the form is rebuilt", async () => {
    const f = await render({ disabled: true });
    f.host.fields = [new TextField({ key: "city", label: "City" })];
    await f.set({});
    expect(f.host.form.form.disabled).toBe(true);
  });
});

describe("<preforms [readonly]>", () => {
  beforeAll(() => {
    // initTestEnvironment runs once per file in the first describe; a second call throws.
  });
  afterEach(() => TestBed.resetTestingModule());

  it("marks text fields read-only and keeps their values in the submit", async () => {
    const f = await render({ readonly: true });
    expect(f.q<HTMLInputElement>('input[name="name"]').readOnly).toBe(true);
    expect(f.q<HTMLTextAreaElement>("textarea").readOnly).toBe(true);
    expect(f.host.form.form.get("name")!.enabled).toBe(true);
    expect(f.host.form.state.value()).toMatchObject({ name: "Ada", bio: "hi" });
  });

  it("cancels the click on a checkbox and a radio, so they do not change", async () => {
    const f = await render({ readonly: true });
    const box = f.q<HTMLInputElement>('input[type="checkbox"]');
    expect(f.blocked(box, "click")).toBe(true);
    const radio = f.q<HTMLInputElement>('input[type="radio"]');
    expect(f.blocked(radio, "click")).toBe(true);
    expect(box.getAttribute("aria-readonly")).toBe("true");
  });

  it("stops a select from opening and from changing with keys, but lets Tab through", async () => {
    const f = await render({ readonly: true });
    const select = f.q<HTMLSelectElement>("select");
    expect(f.blocked(select, "mousedown")).toBe(true);
    expect(f.blocked(select, "keydown", { key: "ArrowDown" })).toBe(true);
    expect(f.blocked(select, "keydown", { key: "Tab" })).toBe(false);
    expect(select.getAttribute("aria-readonly")).toBe("true");
  });

  it("leaves them editable when the form is not readonly, and again after it turns off", async () => {
    const f = await render({ readonly: true });
    await f.set({ readonly: false });
    expect(f.q<HTMLInputElement>('input[name="name"]').readOnly).toBe(false);
    expect(f.blocked(f.q('input[type="checkbox"]'), "click")).toBe(false);
    expect(f.blocked(f.q("select"), "mousedown")).toBe(false);
  });

  it("locks the rows of a list: no add, remove or move, until it turns off", async () => {
    const f = await render({ readonly: true });
    const buttons = () => [
      f.q<HTMLButtonElement>(".preforms-array-add"),
      f.q<HTMLButtonElement>(".preforms-array-remove"),
      f.q<HTMLButtonElement>(".preforms-array-move-down"),
    ];
    expect(buttons().map((b) => b.disabled)).toEqual([true, true, true]);
    await f.set({ readonly: false });
    expect(buttons().map((b) => b.disabled)).toEqual([false, false, false]);
  });

  it("does not block a button", async () => {
    const f = await render({ readonly: true });
    expect(f.blocked(f.q('button[type="submit"]'), "click")).toBe(false);
  });
});

@Component({
  selector: "app-schema-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema" [readonly]="readonly" />`,
})
class SchemaHostComponent {
  readonly = false;
  schema = {
    readonly: true,
    fields: [{ component: "input", type: "text", key: "name", value: "Ada" }],
  };
}

describe("a form schema with readonly", () => {
  afterEach(() => TestBed.resetTestingModule());

  it("locks the form, also when [readonly] is off, and follows a new schema", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(SchemaHostComponent);
    fixture.detectChanges();
    await settle(fixture);
    const input = () => (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>("input")!;
    expect(input().readOnly).toBe(true);

    const host = fixture.componentInstance;
    host.schema = { ...host.schema, readonly: false };
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    await settle(fixture);
    expect(input().readOnly).toBe(false);
  });
});

@Component({
  selector: "app-disabled-schema-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema" [disabled]="disabled" />`,
})
class DisabledSchemaHostComponent {
  disabled = false;
  schema = {
    disabled: true,
    fields: [{ component: "input", type: "text", key: "name", value: "Ada" }],
  };
}

describe("a form schema with disabled", () => {
  afterEach(() => TestBed.resetTestingModule());

  it("disables the form, also when [disabled] turns off, and follows a new schema", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(DisabledSchemaHostComponent);
    const update = async () => {
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
      await settle(fixture);
    };
    await update();
    const input = () => (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>("input")!;
    const host = fixture.componentInstance;
    expect(input().disabled).toBe(true);

    host.disabled = true;
    await update();
    host.disabled = false;
    await update();
    expect(input().disabled).toBe(true);

    host.schema = { ...host.schema, disabled: false };
    await update();
    expect(input().disabled).toBe(false);
  });
});
