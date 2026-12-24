// @vitest-environment jsdom
import { HttpBackend, HttpResponse, provideHttpClient } from "@angular/common/http";
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import { FieldEventType, FormElement, Select, TriggerAction } from "@preforms/ts";
import { of } from "rxjs";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A single select whose value matches no option shows nothing selected.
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

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(config: Record<string, unknown>) {
  const backend: HttpBackend = {
    handle: () => of(new HttpResponse({ body: [{ id: 1, name: "Ann" }] })),
  };
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideHttpClient(),
      { provide: HttpBackend, useValue: backend },
      providePreformsHttpFetcher(),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [
    new Select({ key: "owner", label: "Owner", options: both, ...config } as any),
  ];
  fixture.detectChanges();
  await settle(fixture);
  const select = () => (fixture.nativeElement as HTMLElement).querySelector("select")!;
  const control = () => fixture.componentInstance.preforms.form.get("owner")!;
  return {
    control,
    index: () => select().selectedIndex,
    shown: () => select().selectedOptions[0]?.textContent?.trim(),
    blank: () => select().querySelector<HTMLOptionElement>("option[data-preforms-blank]"),
    async pick(label: string) {
      const option = Array.from(select().options).find((o) => o.textContent?.trim() === label)!;
      option.selected = true;
      select().dispatchEvent(new Event("change"));
      await settle(fixture);
    },
    settle: () => settle(fixture),
  };
}

const both = [
  { value: 1, label: "Ann" },
  { value: 2, label: "Bo" },
];

describe("native single select without a matching value", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it.each([undefined, null, "", 9])("shows nothing selected for %j", async (value) => {
    const f = await render({ value });
    const before = f.control().value;
    expect(f.index()).toBe(-1);
    expect(f.control().value).toBe(before);
    await f.pick("Ann");
    expect(f.shown()).toBe("Ann");
    expect(f.control().value).toBe(1);
  });

  it("lets the only option be picked", async () => {
    const f = await render({ options: [both[0]], required: true });
    expect(f.index()).toBe(-1);
    expect(f.control().valid).toBe(false);
    await f.pick("Ann");
    expect(f.control().value).toBe(1);
    expect(f.control().valid).toBe(true);
  });

  it("shows the placeholder as a disabled, hidden option", async () => {
    const f = await render({ placeholder: "Choose one" });
    expect(f.shown()).toBe("Choose one");
    expect(f.blank()!.disabled).toBe(true);
    expect(f.blank()!.hidden).toBe(true);
    expect(f.control().value).toBeFalsy();
    await f.pick("Bo");
    expect(f.blank()).toBeNull();
    expect(f.shown()).toBe("Bo");
    expect(f.control().value).toBe(2);
  });

  it("selects nothing when options arrive through a fetch", async () => {
    const f = await render({
      options: [],
      triggers: [
        {
          on: FieldEventType.INIT,
          do: TriggerAction.FETCH,
          fetchUrl: "/api/owners",
          mode: "patch",
          projection: { target: "options", select: { value: "id", label: "name" } },
        },
      ],
    });
    expect(f.index()).toBe(-1);
    expect(f.control().value).toBeFalsy();
    await f.pick("Ann");
    expect(f.control().value).toBe(1);
  });

  it("selects nothing in option groups", async () => {
    const f = await render({ options: [{ label: "Team", options: both }] });
    expect(f.index()).toBe(-1);
    await f.pick("Bo");
    expect(f.shown()).toBe("Bo");
    expect(f.control().value).toBe(2);
  });

  it.each([null, ""])("follows a value that is set, then cleared to %j", async (empty) => {
    const f = await render({});
    f.control().setValue(2);
    await f.settle();
    expect(f.shown()).toBe("Bo");
    f.control().setValue(empty);
    await f.settle();
    expect(f.index()).toBe(-1);
    expect(f.control().value).toBe(empty);
  });

  it("follows a reset after a pick", async () => {
    const f = await render({});
    await f.pick("Bo");
    f.control().reset();
    await f.settle();
    expect(f.index()).toBe(-1);
    expect(f.control().value).toBeFalsy();
    await f.pick("Bo");
    expect(f.control().value).toBe(2);
  });

  it("selects a value that matches only as a string, without rewriting it", async () => {
    const f = await render({ value: "2" });
    expect(f.shown()).toBe("Bo");
    expect(f.control().value).toBe("2");
  });
});
