// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import {
  Autocomplete,
  ComparisonOperator,
  FormElement,
  FieldEventType,
  TriggerAction,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-6: an autocomplete whose suggestions come from the server as the user types. No new
// field option: an INPUT trigger with a debounce, a FETCH and a projection into `options`.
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

const DEBOUNCE = 200;

const fields = () => [
  new Autocomplete("country", [], {
    label: "Country",
    triggers: [
      {
        on: FieldEventType.INPUT,
        do: TriggerAction.FETCH,
        fetchUrl: "/api/countries?q=$value",
        debounce: DEBOUNCE,
        mode: "patch",
        // An empty box is not worth a request.
        condition: { operator: ComparisonOperator.NOT_EMPTY, value: "" }, // `value` is required by the type, unused here
        projection: {
          target: "options",
          select: { value: "code", label: "name" },
          source: "results",
        },
      },
    ],
  }),
];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await wait(0);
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
      providePreformsHttpFetcher(),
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
    http,
    // The datalist offers labels; the control gets the matching option's value.
    options: () =>
      Array.from(el.querySelectorAll<HTMLOptionElement>("datalist option")).map((o) => o.value),
    box: () => el.querySelector<HTMLInputElement>("input[name]")!.value,
    value: () => fixture.componentInstance.preforms.form.get("country")!.value,
    type: async (text: string) => {
      const input = el.querySelector<HTMLInputElement>("input[name]")!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    pause: async () => {
      await wait(DEBOUNCE + 60);
      await settle(fixture);
    },
    settle: () => settle(fixture),
  };
}

describe("autocomplete with server search", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("requests suggestions once the user pauses, not on every keystroke", async () => {
    const { http, type, pause } = await render();

    await type("cy");
    await type("cyp");
    http.expectNone((r) => r.url.startsWith("/api/countries"));

    await pause();
    const req = http.expectOne("/api/countries?q=cyp");
    expect(req.request.method).toBe("GET");
  });

  it("fills the datalist from the projected response", async () => {
    const { http, type, pause, options, settle } = await render();

    await type("cy");
    await pause();
    http.expectOne("/api/countries?q=cy").flush({
      results: [
        { code: "CY", name: "Cyprus" },
        { code: "CZ", name: "Czechia" },
      ],
    });
    await settle();

    expect(options()).toEqual(["Cyprus", "Czechia"]);
  });

  it("stores the picked suggestion's value and keeps its label when the next search finds nothing", async () => {
    const { http, type, pause, settle, box, value } = await render();

    await type("cy");
    await pause();
    http.expectOne("/api/countries?q=cy").flush({ results: [{ code: "CY", name: "Cyprus" }] });
    await settle();

    await type("Cyprus");
    expect(value()).toBe("CY");

    // The INPUT trigger searches again with the new value; an empty answer must not undo the pick.
    await pause();
    http.expectOne("/api/countries?q=CY").flush({ results: [] });
    await settle();
    expect(box()).toBe("Cyprus");
    expect(value()).toBe("CY");
  });

  it("encodes what was typed, so it cannot add to the query", async () => {
    const { http, type, pause } = await render();

    await type("a&b=c");
    await pause();

    http.expectOne("/api/countries?q=a%26b%3Dc");
  });

  it("sends nothing when the box is cleared", async () => {
    const { http, type, pause } = await render();

    await type("");
    await pause();

    http.expectNone((r) => r.url.startsWith("/api/countries"));
  });

  it("drops a slow answer to an older query when a newer one has been sent", async () => {
    const { http, type, pause, options, settle } = await render();

    await type("cy");
    await pause();
    const old = http.expectOne("/api/countries?q=cy");

    await type("fra");
    await pause();
    const fresh = http.expectOne("/api/countries?q=fra");

    fresh.flush({ results: [{ code: "FR", name: "France" }] });
    await settle();
    expect(old.cancelled).toBe(true);

    expect(options()).toEqual(["France"]);
  });
});
