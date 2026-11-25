// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import { FieldEventType, SelectField, TextField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// UX-5: a field a FETCH is filling carries aria-busy until the request settles.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [
    new SelectField({
      key: "type",
      label: "Type",
      options: [],
      triggers: [
        {
          on: FieldEventType.INIT,
          do: TriggerAction.FETCH,
          fetchUrl: "/api/types",
          mode: "patch",
          projection: { target: "options", select: { value: "url", label: "name" }, source: "results" },
        },
      ],
    }),
    new TextField({ key: "other", label: "Other" }),
  ];
}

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
      providePreformsHttpFetcher(),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const http = TestBed.inject(HttpTestingController);
  return {
    http,
    busy: (name: string) =>
      el.querySelector(`[name="${name}"]`)?.getAttribute("aria-busy") ?? null,
    settle: () => settle(fixture),
  };
}

describe("busy fields (FETCH)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("marks only the field being filled, until the response arrives", async () => {
    const f = await render();
    expect(f.busy("type")).toBe("true");
    expect(f.busy("other")).toBeNull();

    f.http.expectOne("/api/types").flush({ results: [{ url: "/a", name: "A" }] });
    await f.settle();
    expect(f.busy("type")).toBeNull();
  });

  it("clears the mark when the request fails", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const f = await render();
    expect(f.busy("type")).toBe("true");

    f.http.expectOne("/api/types").error(new ProgressEvent("error"));
    await f.settle();
    expect(f.busy("type")).toBeNull();
    log.mockRestore();
  });
});
