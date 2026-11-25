// @vitest-environment jsdom
import {
  Component,
  provideZonelessChangeDetection,
  ViewChild,
} from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FileField, FormElement, ResetButton, SubmitButton } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FIELD-2: the native file field puts `File` objects in the form value, not the fake path.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: Record<string, unknown>[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  await new Promise((r) => setTimeout(r, 0));
  await fixture.whenStable();
  fixture.detectChanges();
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
  return {
    fixture,
    el,
    host: fixture.componentInstance,
    get preforms() {
      return fixture.componentInstance.preforms;
    },
    input,
    value: () => fixture.componentInstance.preforms.form.getRawValue() as Record<string, unknown>,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    names: () =>
      Array.from(el.querySelectorAll(".preforms-file-name")).map((e) => e.textContent?.trim()),
    choose: async (...files: File[]) => {
      Object.defineProperty(input(), "files", { value: files, configurable: true });
      input().dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
    clear: async () => {
      el.querySelector<HTMLButtonElement>(".preforms-file-clear")!.click();
      await settle(fixture);
    },
    click: async (selector: string) => {
      el.querySelector<HTMLButtonElement>(selector)!.click();
      await settle(fixture);
    },
  };
}

const pdf = (name = "cv.pdf") => new File(["x"], name, { type: "application/pdf" });
const png = (name = "me.png") => new File(["x"], name, { type: "image/png" });

describe("native file field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("renders a file input with accept and no multiple by default", async () => {
    const r = await render([new FileField({ key: "cv", label: "CV", accept: ".pdf" })]);
    expect(r.input().type).toBe("file");
    expect(r.input().getAttribute("accept")).toBe(".pdf");
    expect(r.input().hasAttribute("multiple")).toBe(false);
  });

  it("starts as null (single) or an empty array (multiple)", async () => {
    const single = await render([new FileField({ key: "cv" })]);
    expect(single.value()["cv"]).toBeNull();
    TestBed.resetTestingModule();
    const many = await render([new FileField({ key: "cv", multiple: true })]);
    expect(many.value()["cv"]).toEqual([]);
    expect(many.input().hasAttribute("multiple")).toBe(true);
  });

  it("sets the control to the chosen File, not a path string", async () => {
    const file = pdf();
    const r = await render([new FileField({ key: "cv" })]);
    await r.choose(file);
    expect(r.value()["cv"]).toBe(file);
    expect(r.names()).toEqual(["cv.pdf"]);
  });

  it("sets an array of File objects when multiple", async () => {
    const a = pdf("a.pdf");
    const b = pdf("b.pdf");
    const r = await render([new FileField({ key: "cv", multiple: true })]);
    await r.choose(a, b);
    expect(r.value()["cv"]).toEqual([a, b]);
    expect(r.names()).toEqual(["a.pdf", "b.pdf"]);
  });

  it("fails required when nothing is chosen, passes once a file is", async () => {
    const r = await render([new FileField({ key: "cv", required: true })]);
    expect(r.preforms.form.valid).toBe(false);
    await r.choose(pdf());
    expect(r.preforms.form.valid).toBe(true);
  });

  it("fails required for multiple when the array is empty", async () => {
    const r = await render([new FileField({ key: "cv", multiple: true, required: true })]);
    expect(r.preforms.form.valid).toBe(false);
    await r.choose(pdf());
    expect(r.preforms.form.valid).toBe(true);
  });

  it("rejects a file that does not match accept", async () => {
    const r = await render([new FileField({ key: "cv", accept: ".pdf,image/*" })]);
    await r.choose(png());
    expect(r.preforms.form.valid).toBe(true);
    await r.choose(new File(["x"], "notes.txt", { type: "text/plain" }));
    expect(r.preforms.form.valid).toBe(false);
    await r.choose(pdf());
    expect(r.preforms.form.valid).toBe(true);
  });

  it("shows the size and count errors after a bad choice", async () => {
    const r = await render([
      new FileField({ key: "cv", label: "CV", multiple: true, maxSize: 1024, maxFiles: 2 }),
    ]);
    await r.choose(new File(["x".repeat(2048)], "big.pdf"));
    expect(r.preforms.form.valid).toBe(false);
    expect(r.errors().join(" ")).toContain("at most 1 KB per file");
    await r.choose(pdf("a.pdf"), pdf("b.pdf"), pdf("c.pdf"));
    expect(r.errors().join(" ")).toContain("at most 2 files");
    await r.choose(pdf("a.pdf"), pdf("b.pdf"));
    expect(r.preforms.form.valid).toBe(true);
    expect(r.errors()).toEqual([]);
  });

  it("clear empties the control and the list", async () => {
    const r = await render([new FileField({ key: "cv" })]);
    await r.choose(pdf());
    await r.clear();
    expect(r.value()["cv"]).toBeNull();
    expect(r.names()).toEqual([]);
  });

  it("reset clears the native input and the value", async () => {
    const r = await render([new FileField({ key: "cv" }), new ResetButton({ id: "reset" })]);
    await r.choose(pdf());
    await r.click('button[type="reset"]');
    expect(r.value()["cv"]).toBeNull();
    expect(r.names()).toEqual([]);
  });

  it("submits File objects in the form value", async () => {
    const file = pdf();
    const r = await render([new FileField({ key: "cv" }), new SubmitButton({ id: "go" })]);
    await r.choose(file);
    await r.click('button[type="submit"]');
    expect(r.host.submissions).toHaveLength(1);
    expect(r.host.submissions[0]["cv"]).toBe(file);
  });
});
