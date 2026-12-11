// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

/** The type TypeScript infers for `import fields from "./form.json"`: `component` is a plain string. */
const json: { component: string; key: string; type: string }[] = [
  { component: "input", key: "email", type: "email" },
];

/** Compile-time check: the `fields` input takes imported JSON without a cast. */
const bound: ReturnType<Preforms["inputFields"]> = json;

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = bound;
}

describe("fields from imported JSON", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("renders a field with no id, taking it from the key", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector("input")?.id).toBe("email");
  });
});
