// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// INTEROP-2: `FormService.fieldState(id)` reads one field's state without handing out its
// control, so an app can look without being able to rewire the form.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) form!: Preforms;
  fields = [
    new TextField({ id: "name-id", key: "name", label: "Name", required: true }),
    new TextField({ key: "email", label: "Email", disabled: true }),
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
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const service = (fixture.componentInstance.form as any).formService;
  return {
    state: (id: string) => service.fieldState(id),
    touchAll: () => service.touchAll(),
    type: async (name: string, text: string) => {
      const input = el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
  };
}

describe("FormService.fieldState", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("describes a fresh field", async () => {
    const f = await render();
    expect(f.state("name-id")).toMatchObject({
      id: "name-id",
      name: "name",
      touched: false,
      dirty: false,
      disabled: false,
      valid: false,
      errors: { required: true },
    });
  });

  it("follows the value, dirty and valid after an edit", async () => {
    const f = await render();
    await f.type("name", "Ada");
    expect(f.state("name-id")).toMatchObject({
      value: "Ada",
      dirty: true,
      valid: true,
      errors: null,
    });
  });

  it("follows touched and disabled", async () => {
    const f = await render();
    f.touchAll();
    expect(f.state("name-id").touched).toBe(true);
    expect(f.state("email").disabled).toBe(true);
  });

  it("finds a field by name when no id matches", async () => {
    const f = await render();
    expect(f.state("name")?.id).toBe("name-id");
  });

  it("is undefined for an unknown field", async () => {
    expect((await render()).state("nope")).toBeUndefined();
  });

  it("is a copy: changing it leaves the form alone", async () => {
    const f = await render();
    const snap = f.state("name-id");
    snap.errors.extra = true;
    snap.value = "hacked";
    expect(f.state("name-id").errors).toEqual({ required: true });
    expect(f.state("name-id").value).not.toBe("hacked");
  });
});
