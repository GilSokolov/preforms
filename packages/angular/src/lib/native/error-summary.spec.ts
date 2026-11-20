// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { ErrorSummary, FormElement, ResetButton, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A11Y-5: the opt-in error summary and its focus handling.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    [errorSummary]="summary"
    [errorSummaryTitle]="title"
    (submittedData)="submissions.push($event)"
  />`,
})
class HostComponent {
  fields: FormElement[] = [];
  summary = true;
  title = "There is a problem";
  submissions: unknown[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

const fields = () => [
  new TextField({ key: "name", label: "Name", required: true }),
  new TextField({ key: "email", label: "Email", required: true }),
  new SubmitButton({ label: "Send" }),
  new ResetButton({ label: "Reset" }),
];

async function render(
  opts: { summary?: boolean; title?: string; fields?: FormElement[] } = {},
) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  const host = fixture.componentInstance;
  host.fields = opts.fields ?? fields();
  if (opts.summary !== undefined) host.summary = opts.summary;
  if (opts.title) host.title = opts.title;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const click = async (selector: string) => {
    el.querySelector<HTMLElement>(selector)!.click();
    await settle(fixture);
  };
  return {
    el,
    host,
    box: () => el.querySelector<HTMLElement>(".preforms-error-summary"),
    links: () =>
      Array.from(el.querySelectorAll<HTMLAnchorElement>(".preforms-error-summary a")),
    input: (id: string) => el.querySelector<HTMLInputElement>(`input[name="${id}"]`)!,
    submit: () => click('button[type="submit"]'),
    reset: () => click('button[type="reset"]'),
    type: async (id: string, text: string) => {
      const input = el.querySelector<HTMLInputElement>(`input[name="${id}"]`)!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

describe("<preforms> error summary (native)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("is off unless asked for", async () => {
    const { box, submit } = await render({ summary: false });
    await submit();
    expect(box()).toBeNull();
  });

  it("does not show before a submit, or after a valid one", async () => {
    const { box, type, submit, host } = await render();
    expect(box()).toBeNull();
    await type("name", "Ann");
    await type("email", "a@b.co");
    await submit();
    expect(box()).toBeNull();
    expect(host.submissions).toHaveLength(1);
  });

  it("lists every error as a link and takes focus after a failed submit", async () => {
    const { box, links, submit, el } = await render();
    await submit();

    expect(box()!.getAttribute("role")).toBe("alert");
    expect(box()!.querySelector("h2")!.textContent!.trim()).toBe("There is a problem");
    expect(links().map((a) => a.textContent!.trim())).toEqual([
      "Name is required",
      "Email is required",
    ]);
    expect(links().map((a) => a.getAttribute("href"))).toEqual(["#name", "#email"]);
    expect(el.ownerDocument.activeElement).toBe(box());
  });

  it("puts the box first in the form, as an ErrorSummary field the input added", async () => {
    const { box, submit, el } = await render();
    await submit();
    expect(el.querySelector("form")!.firstElementChild!.contains(box())).toBe(true);
  });

  it("uses the given title", async () => {
    const { box, submit } = await render({ title: "Fix these first" });
    await submit();
    expect(box()!.querySelector("h2")!.textContent!.trim()).toBe("Fix these first");
  });

  it("moves focus to the field behind a link, without navigating", async () => {
    const { links, submit, input, el } = await render();
    await submit();

    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    links()[1].dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(el.ownerDocument.activeElement).toBe(input("email"));
  });

  it("drops an error once it is fixed, and hides when none are left", async () => {
    const { box, links, type, submit } = await render();
    await submit();

    await type("name", "Ann");
    expect(links().map((a) => a.textContent!.trim())).toEqual(["Email is required"]);

    await type("email", "a@b.co");
    expect(box()).toBeNull();
  });

  it("is cleared by a reset", async () => {
    const { box, submit, reset } = await render();
    await submit();
    expect(box()).not.toBeNull();
    await reset();
    expect(box()).toBeNull();
  });
});

// An ErrorSummary field lets the form definition (a server) switch the summary on.
describe("ErrorSummary field (native)", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  const withField = (field = new ErrorSummary()) => [field, ...fields()];

  it("turns the summary on without the input", async () => {
    const { box, links, submit, el } = await render({
      summary: false,
      fields: withField(),
    });
    expect(box()).toBeNull();
    await submit();
    expect(links().map((a) => a.textContent!.trim())).toEqual([
      "Name is required",
      "Email is required",
    ]);
    expect(el.ownerDocument.activeElement).toBe(box());
  });

  it("sits where the definition puts it and uses its title", async () => {
    const { box, submit, el } = await render({
      summary: false,
      fields: [...fields(), new ErrorSummary({ title: "Fix these" })],
    });
    await submit();
    expect(box()!.querySelector("h2")!.textContent!.trim()).toBe("Fix these");
    // after the buttons, not above the form
    const form = el.querySelector("form")!;
    expect(form.lastElementChild!.contains(box())).toBe(true);
  });

  it("is drawn once when the input is on as well", async () => {
    const { el, submit } = await render({ summary: true, fields: withField() });
    await submit();
    expect(el.querySelectorAll(".preforms-error-summary")).toHaveLength(1);
  });

  it("stays hidden until a submit fails, drops fixed errors, clears on reset", async () => {
    const { box, links, type, submit, reset } = await render({
      summary: false,
      fields: withField(),
    });
    expect(box()).toBeNull();
    await submit();
    await type("name", "Ann");
    expect(links().map((a) => a.textContent!.trim())).toEqual(["Email is required"]);
    await reset();
    expect(box()).toBeNull();
  });

  it("refocuses a summary already on screen after another failed submit", async () => {
    const { box, input, submit, el } = await render({
      summary: false,
      fields: withField(),
    });
    await submit();
    input("name").focus();
    expect(el.ownerDocument.activeElement).toBe(input("name"));
    await submit();
    expect(el.ownerDocument.activeElement).toBe(box());
  });
});
