// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, PreformsSubmitEvent } from "@preforms/angular/core";
import { FormSchema, Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// AIJSON-6: the `<form>` settings of a FormSchema take effect.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema" (submitted)="events.push($event)" />`,
})
class HostComponent {
  schema!: FormSchema;
  events: PreformsSubmitEvent[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(schema: unknown) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.schema = schema as FormSchema;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const form = el.querySelector("form")!;
  return {
    form,
    events: fixture.componentInstance.events,
    submit: async (button?: HTMLElement) => {
      const event = new SubmitEvent("submit", { cancelable: true, bubbles: true, submitter: button });
      form.dispatchEvent(event);
      await settle(fixture);
      return event;
    },
    button: (name: string) => el.querySelector<HTMLButtonElement>(`button[name="${name}"]`)!,
  };
}

const schema = (settings: object, fields: unknown[] = []) => ({
  fields: [...fields, new Submit({ label: "Go" })],
  ...settings,
});

describe("form attributes from the schema", () => {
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

  it("puts them on the form element, and names the form with the title", async () => {
    const { form } = await render(
      schema({
        title: "Sign up",
        action: "/signup",
        method: "post",
        target: "_blank",
        enctype: "multipart/form-data",
        autocomplete: "off",
        name: "signup",
        rel: "noopener",
      }),
    );
    expect(form.getAttribute("aria-label")).toBe("Sign up");
    expect(form.getAttribute("action")).toBe("/signup");
    expect(form.getAttribute("method")).toBe("post");
    expect(form.getAttribute("target")).toBe("_blank");
    expect(form.getAttribute("enctype")).toBe("multipart/form-data");
    expect(form.getAttribute("autocomplete")).toBe("off");
    expect(form.getAttribute("name")).toBe("signup");
    expect(form.getAttribute("rel")).toBe("noopener");
  });

  it("adds none of them when the schema sets none", async () => {
    const { form } = await render(schema({}));
    for (const name of ["aria-label", "action", "method", "target", "enctype", "autocomplete", "name", "rel"]) {
      expect(form.hasAttribute(name), name).toBe(false);
    }
  });

  it("does not navigate: the native submit is cancelled", async () => {
    const { submit, events } = await render(schema({ action: "/signup", method: "post" }));
    const event = await submit();
    expect(event.defaultPrevented).toBe(true);
    expect(events).toHaveLength(1);
  });

  it("reports them in the submit event", async () => {
    const { submit, events } = await render(
      schema({ action: "/a", method: "patch", enctype: "text/plain", target: "_self" }),
    );
    await submit();
    expect(events[0]).toMatchObject({ action: "/a", method: "patch", enctype: "text/plain", target: "_self" });
  });

  it("leaves patch and delete off the element, which HTML does not take", async () => {
    const { form } = await render(schema({ method: "delete" }));
    expect(form.hasAttribute("method")).toBe(false);
  });

  it("lets a button override them", async () => {
    const override = new Submit({ label: "Other", name: "other" } as never);
    Object.assign(override, { formaction: "/other", formmethod: "get" });
    const { submit, events, button } = await render({
      action: "/a",
      method: "post",
      enctype: "text/plain",
      fields: [override],
    });
    await submit(button("other"));
    expect(events[0]).toMatchObject({ action: "/other", method: "get", enctype: "text/plain" });
  });

  it("does not let a javascript: action through", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const { form } = await render(schema({ action: "javascript:alert(1)" }));
    expect(form.getAttribute("action")).not.toMatch(/^javascript:/);
  });

  it("keeps a dialog form open while it is invalid, and lets a valid one close it", async () => {
    const required = new TextField({ key: "a", required: true });
    const invalid = await render(schema({ method: "dialog" }, [required]));
    expect(invalid.form.getAttribute("method")).toBe("dialog");
    expect((await invalid.submit()).defaultPrevented).toBe(true);
    expect(invalid.events).toHaveLength(0);
    TestBed.resetTestingModule();

    const valid = await render(schema({ method: "dialog" }));
    expect((await valid.submit()).defaultPrevented).toBe(false);
    expect(valid.events).toHaveLength(1);
  });
});
