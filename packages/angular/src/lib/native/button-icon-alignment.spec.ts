// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { IconView, Preforms, providePreformsIconView } from "@preforms/angular/core";
import { Submit } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// jsdom does no layout, so this only checks that the alignment styles reach the icon. The
// midpoints themselves have to be measured in a real browser.

@Component({ selector: "app-icon-view", template: `<i>{{ name }}</i>` })
class AppIconView extends IconView {}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS, providePreformsIconView(AppIconView)],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [new Submit({ label: "Save", icons: [{ name: "save", side: "left" }] })];
}

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
});
afterEach(() => TestBed.resetTestingModule());

describe("button icon alignment", () => {
  it("centres a button icon on the line of its text", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    for (let i = 0; i < 3; i++) {
      fixture.detectChanges();
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
    }

    const icon = (fixture.nativeElement as HTMLElement).querySelector("button .preforms-icon-host")!;
    expect(icon.getAttribute("data-strut")).toBe("\u200b");
    // Not getComputedStyle: jsdom ignores specificity, so the icons' own `display: contents` wins.
    const rules = Array.from(document.styleSheets).flatMap((s) => Array.from(s.cssRules) as CSSStyleRule[]);
    const matching = rules.filter((r) => !r.selectorText.includes("::") && icon.matches(r.selectorText));
    expect(matching.map((r) => r.style.display)).toContain("inline-flex");
  });
});
