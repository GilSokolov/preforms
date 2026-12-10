// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormElement, TextField } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// Several triggers on one field may listen to the same `source`: each runs once per event.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  fields: FormElement[] = [
    new TextField({ key: "a" }),
    new TextField({
      key: "b",
      triggers: [
        { on: "input", source: "a", do: "toggle", toggle: ["disabled"] },
        { on: "input", source: ["a"], do: "toggle", toggle: ["hidden"] },
      ],
    }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

describe("triggers sharing a source", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("run once each per event", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    const input = (name: string) => el.querySelector(`input[name="${name}"]`) as HTMLInputElement;

    input("a").value = "x";
    input("a").dispatchEvent(new Event("input", { bubbles: true }));
    await settle(fixture);

    expect([input("b").disabled, input("b").closest("[hidden]") !== null]).toEqual([true, true]);
  });
});
