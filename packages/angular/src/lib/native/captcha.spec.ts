// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { type CaptchaProvider, type CaptchaRenderOptions, providePreformsCaptcha } from "../captcha";
import { Captcha, FormElement, Reset, Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    (submittedData)="submissions.push($event)"
  />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

/** A provider that records what it was asked and lets the test play the widget. */
function fakeProvider() {
  const calls = { render: [] as CaptchaRenderOptions[], reset: 0, destroy: 0 };
  const provider: CaptchaProvider = {
    async render(_el, options) {
      calls.render.push(options);
      return { reset: () => calls.reset++, destroy: () => calls.destroy++ };
    },
  };
  return { provider, calls };
}

const fields = () => [
  new TextField({ key: "name", label: "Name" }),
  new Captcha({ provider: "fake", siteKey: "site", theme: "dark", action: "signup" }),
  new Submit({ label: "Send" }),
];

async function render(
  providers: Record<string, CaptchaProvider>,
  formFields: FormElement[] = fields(),
) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      providePreformsCaptcha(providers),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = formFields;
  fixture.detectChanges();
  await settle(fixture);
  const el: HTMLElement = fixture.nativeElement;
  return {
    fixture,
    host: fixture.componentInstance,
    el,
    submit: async () => {
      el.querySelector("form")!.dispatchEvent(new Event("submit", { cancelable: true }));
      await settle(fixture);
    },
  };
}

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

describe("captcha field (native)", () => {
  it("renders the provider's widget with the field's settings", async () => {
    const { provider, calls } = fakeProvider();
    await render({ fake: provider });

    expect(calls.render).toHaveLength(1);
    expect(calls.render[0]).toMatchObject({ siteKey: "site", theme: "dark", action: "signup" });
  });

  it("holds submit back until a token arrives, then submits it under the field key", async () => {
    const { provider, calls } = fakeProvider();
    const { host, submit } = await render({ fake: provider });

    await submit();
    expect(host.submissions).toHaveLength(0);

    calls.render[0].onToken("tok-1");
    await submit();
    expect(host.submissions).toHaveLength(1);
    expect(host.submissions[0]["captcha"]).toBe("tok-1");
  });

  it("clears the required error once the token arrives", async () => {
    const { provider, calls } = fakeProvider();
    const { el, submit, fixture } = await render({ fake: provider });
    const error = () => el.querySelector("preforms-captcha .preforms-captcha-error");

    await submit();
    expect(error()?.textContent).toContain("required");

    calls.render[0].onToken("tok-1");
    await settle(fixture);

    expect(error()).toBeNull();
  });

  it("drops the token when it expires, so submit is held back again", async () => {
    const { provider, calls } = fakeProvider();
    const { host, submit } = await render({ fake: provider });

    calls.render[0].onToken("tok-1");
    calls.render[0].onExpire();
    await submit();

    expect(host.submissions).toHaveLength(0);
    expect(calls.reset).toBe(0); // expiry is the provider's own reset to handle
  });

  it("resets the widget after a submit, because a token is single-use", async () => {
    const { provider, calls } = fakeProvider();
    const { submit } = await render({ fake: provider });

    calls.render[0].onToken("tok-1");
    await submit();

    expect(calls.reset).toBe(1);
  });

  it("resets the widget and drops the token when the form is reset", async () => {
    const { provider, calls } = fakeProvider();
    const { el, host, submit, fixture } = await render({ fake: provider }, [
      new Captcha({ provider: "fake", siteKey: "site" }),
      new Reset({ label: "Reset" }),
      new Submit({ label: "Send" }),
    ]);

    calls.render[0].onToken("tok-1");
    el.querySelector("form")!.dispatchEvent(new Event("reset", { cancelable: true }));
    await settle(fixture);
    await submit();

    expect(calls.reset).toBe(1);
    expect(host.submissions).toHaveLength(0);
  });

  it("does not reset the widget when submit was refused by validation", async () => {
    const { provider, calls } = fakeProvider();
    const { host, submit } = await render({ fake: provider }, [
      new TextField({ key: "name", label: "Name", required: true }),
      new Captcha({ provider: "fake", siteKey: "site" }),
      new Submit({ label: "Send" }),
    ]);

    calls.render[0].onToken("tok-1");
    await submit();

    expect(host.submissions).toHaveLength(0);
    expect(calls.reset).toBe(0);
  });

  it("reports a provider that is not registered instead of rendering nothing", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { el } = await render({});

    expect(error).toHaveBeenCalled();
    expect(el.querySelector(".preforms-captcha-error")?.textContent).toContain("could not be loaded");
  });

  it("shows a failure when the provider cannot render, for example a blocked script", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { el } = await render({
      fake: { render: () => Promise.reject(new Error("blocked")) },
    });

    expect(el.querySelector(".preforms-captcha-error")?.textContent).toContain("could not be loaded");
  });

  it("destroys the widget when the form goes away", async () => {
    const { provider, calls } = fakeProvider();
    const { fixture } = await render({ fake: provider });

    fixture.destroy();

    expect(calls.destroy).toBe(1);
  });
});
