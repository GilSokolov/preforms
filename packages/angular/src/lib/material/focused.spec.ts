// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// `focused` on Material controls.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  fields = [new TextField({ key: "a", label: "A" }), new TextField({ key: "b", label: "B" })];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

describe("field `focused` (Material)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.innerHTML = "";
  });

  async function render() {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    const service = (fixture.componentInstance.preforms as any).formService;
    return {
      input: (id: string) => el.querySelector<HTMLInputElement>(`input[id="${id}"]`)!,
      field: (id: string) => service.stateService.get(id).field as { focused?: boolean },
      update: async (id: string, focused: boolean) => {
        service.update(id, { focused });
        await settle(fixture);
      },
    };
  }

  it("update({ focused: true }) focuses the Material input", async () => {
    const f = await render();
    await f.update("b", true);
    expect(document.activeElement).toBe(f.input("b"));
  });

  it("mirrors real focus", async () => {
    const f = await render();
    f.input("a").focus();
    expect(f.field("a").focused).toBe(true);
    f.input("b").focus();
    expect(f.field("a").focused).toBe(false);
  });
});
