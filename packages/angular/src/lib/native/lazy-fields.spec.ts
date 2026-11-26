// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, Type, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { ReactiveFormsModule, Validators } from "@angular/forms";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import {
  BaseFieldComponent,
  PreformsField,
  Preforms,
  providePreformsLazyFields,
} from "@preforms/angular/core";
import { FormElement, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { PreformsLoaderService } from "../core/services/preforms-loader.service";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-10: a lazy field's loader runs on demand, not at registration. The registry is
// process-wide, so every test registers its own type name.
@Component({
  selector: "lazy-test-field",
  imports: [ReactiveFormsModule],
  template: `<input class="lazy-input" [formControl]="control" />`,
})
class LazyTestFieldComponent extends BaseFieldComponent<any, any> {}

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

let counter = 0;
const uniqueType = () => `lazy-test-${++counter}`;

const lazyField = (type: string, key: string) =>
  Object.assign(new TextField({ key }), { component: type });

function configure(...lazy: PreformsField[]) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), providePreformsLazyFields(lazy)],
  });
  stripExternalStyles();
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    host: fixture.componentInstance,
    inputs: () => el.querySelectorAll(".lazy-input").length,
  };
}

const loaderFor = (component: Type<unknown> = LazyTestFieldComponent) =>
  vi.fn(() => Promise.resolve(component));

describe("lazy fields", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("does not run the loader until a form renders that type", async () => {
    const type = uniqueType();
    const loader = loaderFor();
    configure({ type, loader });

    await render([new TextField({ key: "plain" })]);

    expect(loader).not.toHaveBeenCalled();
  });

  it("loads the component when a form uses the type", async () => {
    const type = uniqueType();
    const loader = loaderFor();
    configure({ type, loader });

    const { inputs } = await render([lazyField(type, "custom")]);

    expect(loader).toHaveBeenCalledTimes(1);
    expect(inputs()).toBe(1);
  });

  it("loads once however many fields use the type", async () => {
    const type = uniqueType();
    const loader = loaderFor();
    configure({ type, loader });

    const { inputs } = await render([lazyField(type, "one"), lazyField(type, "two")]);

    expect(loader).toHaveBeenCalledTimes(1);
    expect(inputs()).toBe(2);
  });

  it("binds the lazy component to the form control", async () => {
    const type = uniqueType();
    configure({ type, loader: loaderFor() });

    const { host } = await render([lazyField(type, "custom")]);
    host.preforms.form.get("custom")!.setValue("typed");

    expect(host.preforms.form.value["custom"]).toBe("typed");
  });

  it("applies the validators registered with the lazy field", async () => {
    const type = uniqueType();
    configure({ type, loader: loaderFor(), validators: [Validators.required] });

    const { host } = await render([lazyField(type, "custom")]);
    const control = host.preforms.form.get("custom")!;

    expect(control.valid).toBe(false);
    control.setValue("ok");
    expect(control.valid).toBe(true);
  });

  it("resolves to no component, with a warning, when the loader fails", async () => {
    const type = uniqueType();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    configure({ type, loader: () => Promise.reject(new Error("chunk failed")) });

    const resolved = await TestBed.inject(PreformsLoaderService).resolve(type);

    expect(resolved.component).toBeNull();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining(`Failed to load lazy field: ${type}`),
      expect.any(Error),
    );
    warn.mockRestore();
  });
});
