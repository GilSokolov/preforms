// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FileField, FormElement, ResetButton, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// FIELD-3: the Material file field, the same scenarios as native/file-field.spec.ts.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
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

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = () => el.querySelector<HTMLInputElement>('input[type="file"]')!;
  const click = async (selector: string) => {
    el.querySelector<HTMLButtonElement>(selector)!.click();
    await settle(fixture);
  };
  return {
    el,
    host: fixture.componentInstance,
    get preforms() {
      return fixture.componentInstance.preforms;
    },
    input,
    click,
    value: () => fixture.componentInstance.preforms.form.getRawValue() as Record<string, unknown>,
    shown: () => el.querySelector<HTMLInputElement>("input[readonly]")!.value,
    choose: async (...files: File[]) => {
      Object.defineProperty(input(), "files", { value: files, configurable: true });
      input().dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
  };
}

const pdf = (name = "cv.pdf") => new File(["x"], name, { type: "application/pdf" });

describe("material file field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders the label, a hidden file input with accept, and a Browse button", async () => {
    const r = await render([new FileField({ key: "cv", label: "CV", accept: ".pdf" })]);
    expect(r.el.querySelector("mat-label")?.textContent?.trim()).toBe("CV");
    expect(r.input().hidden).toBe(true);
    expect(r.input().getAttribute("accept")).toBe(".pdf");
    expect(r.input().hasAttribute("multiple")).toBe(false);
    expect(r.el.querySelector(".preforms-file-browse")).toBeTruthy();
  });

  it("starts as null (single) or an empty array (multiple)", async () => {
    const single = await render([new FileField({ key: "cv" })]);
    expect(single.value()["cv"]).toBeNull();
    TestBed.resetTestingModule();
    const many = await render([new FileField({ key: "cv", multiple: true })]);
    expect(many.value()["cv"]).toEqual([]);
    expect(many.input().hasAttribute("multiple")).toBe(true);
  });

  it("sets the control to the chosen File and shows its name", async () => {
    const file = pdf();
    const r = await render([new FileField({ key: "cv" })]);
    await r.choose(file);
    expect(r.value()["cv"]).toBe(file);
    expect(r.shown()).toBe("cv.pdf");
  });

  it("sets an array of File objects when multiple", async () => {
    const a = pdf("a.pdf");
    const b = pdf("b.pdf");
    const r = await render([new FileField({ key: "cv", multiple: true })]);
    await r.choose(a, b);
    expect(r.value()["cv"]).toEqual([a, b]);
    expect(r.shown()).toBe("a.pdf, b.pdf");
  });

  it("fails required when empty, and an accept mismatch makes it invalid", async () => {
    const r = await render([new FileField({ key: "cv", required: true, accept: ".pdf" })]);
    expect(r.preforms.form.valid).toBe(false);
    await r.choose(new File(["x"], "notes.txt", { type: "text/plain" }));
    expect(r.preforms.form.valid).toBe(false);
    await r.choose(pdf());
    expect(r.preforms.form.valid).toBe(true);
  });

  it("shows the size error after a bad choice", async () => {
    const r = await render([new FileField({ key: "cv", label: "CV", minSize: 100 })]);
    await r.choose(pdf());
    expect(r.preforms.form.valid).toBe(false);
    expect(r.el.querySelector("mat-error")?.textContent).toContain("at least 100 B per file");
  });

  it("clear empties the control and the display", async () => {
    const r = await render([new FileField({ key: "cv" })]);
    await r.choose(pdf());
    await r.click(".preforms-file-clear");
    expect(r.value()["cv"]).toBeNull();
    expect(r.shown()).toBe("");
  });

  it("reset clears the value and the display", async () => {
    const r = await render([new FileField({ key: "cv" }), new ResetButton({ id: "reset" })]);
    await r.choose(pdf());
    await r.click('button[type="reset"]');
    expect(r.value()["cv"]).toBeNull();
    expect(r.shown()).toBe("");
  });

  it("submits File objects in the form value", async () => {
    const file = pdf();
    const r = await render([new FileField({ key: "cv" }), new SubmitButton({ id: "go" })]);
    await r.choose(file);
    await r.click('button[type="submit"]');
    expect(r.host.submissions[0]["cv"]).toBe(file);
  });

  it("offers no Browse or Clear when disabled", async () => {
    const r = await render([new FileField({ key: "cv", disabled: true })]);
    expect(r.el.querySelector(".preforms-file-browse")).toBeNull();
    expect(r.input().disabled).toBe(true);
  });
});
