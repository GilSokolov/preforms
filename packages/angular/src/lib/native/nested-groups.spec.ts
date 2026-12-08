// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { PREFORMS_FETCHER, Preforms } from "@preforms/angular/core";
import { fieldControls, fieldError, fillField, submit } from "@preforms/angular/testing";
import { FieldGroup, FormElement, NumberField, OutputField, Submit, TextField } from "@preforms/ts";
import { of } from "rxjs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FLOW-7: groups (object values), nested in each other, reached by dotted paths in values,
// conditions, URL placeholders, `for`, cross-field checks and server errors.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="value" (submittedData)="sent = $event" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  fields: FormElement[] = [];
  value: unknown;
  sent: any;
}

const fetcher = vi.fn<(url: string) => unknown>(() => of({}));

async function render(fields: FormElement[], value?: unknown) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), { provide: PREFORMS_FETCHER, useValue: fetcher }],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.componentInstance.value = value;
  fixture.detectChanges();
  await new Promise((r) => setTimeout(r, 0));
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture;
}

const nested = () => [
  new TextField({ key: "name", id: "name" }),
  new FieldGroup({
    key: "address",
    id: "address",
    fields: [
      new TextField({ key: "city", id: "city" }),
      new TextField({ key: "zip", id: "zip" }),
      new FieldGroup({
        key: "geo",
        id: "geo",
        fields: [new NumberField({ key: "lat", id: "lat" }), new NumberField({ key: "lng", id: "lng" })],
      }),
    ],
  }),
  new Submit({ label: "Send" }),
];

describe("nested groups", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    fetcher.mockClear();
  });

  it("fills a group inside a group from `[value]` and submits the same shape", async () => {
    const f = await render(nested(), { name: "A", address: { city: "Oslo", zip: "0150", geo: { lat: 59.9, lng: 10.7 } } });
    expect((fieldControls(f, "city")[0] as HTMLInputElement).value).toBe("Oslo");
    expect((fieldControls(f, "lat")[0] as HTMLInputElement).value).toBe("59.9");
    await submit(f);
    expect(f.componentInstance.sent).toEqual({ name: "A", address: { city: "Oslo", zip: "0150", geo: { lat: 59.9, lng: 10.7 } } });
  });

  it("submits what the user typed into nested fields", async () => {
    const f = await render(nested());
    await fillField(f, "city", "Bergen");
    await fillField(f, "lng", 5.3);
    await submit(f);
    expect(f.componentInstance.sent.address.city).toBe("Bergen");
    expect(f.componentInstance.sent.address.geo.lng).toBe(5.3);
  });

  it("tests a nested value with a dotted `condition.field` and a dotted `source` key", async () => {
    const fields = [
      new TextField({
        key: "company",
        id: "company",
        hidden: true,
      }),
      new FieldGroup({
        key: "profile",
        id: "profile",
        fields: [
          new TextField({
            key: "kind",
            id: "kind",
            triggers: [
              {
                on: "change",
                do: "toggle",
                target: "company",
                toggle: ["hidden"],
                condition: { field: "profile.kind", operator: "eq", value: "business" },
              },
            ],
          }),
        ],
      }),
    ] as FormElement[];
    const f = await render(fields);
    const company = () => (f.nativeElement as HTMLElement).querySelector('[data-field-id="company"]')!;
    const hiddenBefore = company().closest("[hidden]") !== null || (company().querySelector("input") as HTMLInputElement)?.hidden;
    await fillField(f, "kind", "business");
    const hiddenAfter = company().closest("[hidden]") !== null || (company().querySelector("input") as HTMLInputElement)?.hidden;
    expect({ hiddenBefore, hiddenAfter }).toEqual({ hiddenBefore: true, hiddenAfter: false });
  });

  it("puts a nested value into a URL with {address.city}", async () => {
    const fields = [
      new TextField({
        key: "q",
        id: "q",
        triggers: [{ on: "input", do: "fetch", fetchUrl: "/api/weather/{address.city}", mode: "patch" }],
      }),
      new FieldGroup({ key: "address", id: "address", fields: [new TextField({ key: "city", id: "city" })] }),
    ] as FormElement[];
    const f = await render(fields, { address: { city: "Oslo & Co" } });
    await fillField(f, "q", "x");
    expect(fetcher).toHaveBeenCalledWith("/api/weather/Oslo%20%26%20Co");
  });

  it("recalculates an output from a nested key in `for`", async () => {
    const fields = [
      new FieldGroup({
        key: "order",
        id: "order",
        fields: [new NumberField({ key: "price", id: "price" }), new NumberField({ key: "qty", id: "qty" })],
      }),
      new OutputField({ key: "total", id: "total", for: ["order.price", "order.qty"], calculation: "Number(order.price) * Number(order.qty)" }),
    ] as FormElement[];
    const f = await render(fields, { order: { price: 2, qty: 3 } });
    await fillField(f, "qty", 5);
    expect((f.nativeElement as HTMLElement).querySelector('[data-field-id="total"]')!.textContent).toContain("10");
  });

  it("shows a server error under a nested field, by its dotted path", async () => {
    const f = await render(nested());
    const missing = f.componentInstance.form.setErrors({ "address.city": "No such city", zip: "Bad zip" });
    await new Promise((r) => setTimeout(r, 0));
    f.detectChanges();
    expect(missing).toEqual([]);
    expect(fieldError(f, "city")).toContain("No such city");
    expect(fieldError(f, "zip")).toContain("Bad zip");
  });

  it("compares with a field in another group by a dotted `compareTo`", async () => {
    const fields = [
      new FieldGroup({ key: "a", id: "ga", fields: [new TextField({ key: "pw", id: "pw" })] }),
      new FieldGroup({
        key: "b",
        id: "gb",
        fields: [
          new TextField({
            key: "confirm",
            id: "confirm",
            triggers: [{ on: "input", do: "validate", validation: { operator: "eq", compareTo: "a.pw", message: "must match" } }],
          }),
        ],
      }),
    ] as FormElement[];
    const f = await render(fields);
    await fillField(f, "pw", "secret");
    await fillField(f, "confirm", "other");
    f.componentInstance.form.touchAll();
    f.detectChanges();
    expect(fieldError(f, "confirm")).toContain("must match");
    await fillField(f, "confirm", "secret");
    expect(fieldError(f, "confirm")).toBeNull();
  });
});
