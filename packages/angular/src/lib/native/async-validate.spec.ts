// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, provideHttpFetcher } from "@preforms/angular/core";
import {
  FormElement,
  FormFieldEventType,
  SubmitButton,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-8: the VALIDATE_ASYNC trigger, with HttpClient mocked by HttpTestingController.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: unknown[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

const fields = () => [
  new TextField({
    key: "username",
    label: "Username",
    triggers: [
      {
        on: FormFieldEventType.CHANGE,
        do: TriggerAction.VALIDATE_ASYNC,
        fetchUrl: "/api/check-username/$value",
      },
    ],
  }),
  new SubmitButton("Save"),
];

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render() {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideHttpClient(),
      provideHttpClientTesting(),
      provideHttpFetcher(),
    ],
  });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields();
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const http = TestBed.inject(HttpTestingController);

  return {
    host: fixture.componentInstance,
    http,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    // A browser fires `input` while typing, then `change` and a blur when the user leaves the field.
    commit: async (text: string) => {
      const input = el.querySelector<HTMLInputElement>('input[name="username"]')!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.dispatchEvent(new Event("blur"));
      await settle(fixture);
    },
    reply: async (url: string, body: unknown) => {
      http.expectOne(url).flush(body);
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("async validation (VALIDATE_ASYNC)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("requests the URL with the typed value", async () => {
    const { commit, http } = await render();

    await commit("admin");

    const req = http.expectOne("/api/check-username/admin");
    expect(req.request.method).toBe("GET");
    req.flush([]);
  });

  it("encodes the value into the URL", async () => {
    const { commit, reply } = await render();

    await commit("a/b?c");

    await reply("/api/check-username/a%2Fb%3Fc", []);
  });

  it("shows the server's error and makes the form invalid", async () => {
    const { commit, reply, errors, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);

    expect(host.preforms.form.get("username")?.errors).toEqual({
      taken: { message: "already taken" },
    });
    expect(host.preforms.form.invalid).toBe(true);
    expect(errors().join(" ")).toContain("already taken");
  });

  it("blocks submit while the server says the value is taken", async () => {
    const { commit, reply, submit, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);
    await submit();

    expect(host.submissions).toEqual([]);
  });

  it("clears the error once a free value is checked", async () => {
    const { commit, reply, errors, host } = await render();

    await commit("admin");
    await reply("/api/check-username/admin", [
      { id: "username", errors: { taken: { message: "already taken" } } },
    ]);
    await commit("ann");
    await reply("/api/check-username/ann", [{ id: "username", errors: null }]);

    expect(host.preforms.form.get("username")?.errors).toBeNull();
    expect(errors().join(" ")).not.toContain("already taken");
  });
});
