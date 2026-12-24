// @vitest-environment jsdom
import { Component, Input, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { IconSlotComponent, IconView, providePreformsIconView } from "@preforms/angular/core";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

// jsdom does no layout, so this only checks the structure the alignment styles rely on. The
// midpoints themselves have to be measured in a real browser.

@Component({ selector: "app-icon-view", template: `<i>{{ name }}</i>` })
class AppIconView extends IconView {}

@Component({
  selector: "app-host",
  imports: [IconSlotComponent],
  providers: [providePreformsIconView(AppIconView)],
  template: `<small preformsIconSlot="hint" [field]="field">Hint</small>`,
})
class HostComponent {
  @Input() field = {
    icons: [
      { name: "L", side: "left" as const, slot: "hint" as const },
      { name: "R", side: "right" as const, slot: "hint" as const },
    ],
  };
}

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
});
afterEach(() => TestBed.resetTestingModule());

describe("icon slot alignment", () => {
  it("wraps each icon view in the element that carries the alignment styles", () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const views = el.querySelectorAll(".preforms-icon-slot-host > .preforms-icon-slot-view > app-icon-view");
    expect(views).toHaveLength(2);
  });
});
