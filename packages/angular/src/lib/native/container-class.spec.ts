// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FieldGroup, TextField } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = [
    new FieldGroup({ key: "address", className: "address-box", fields: [new TextField({ key: "city" })] }),
  ];
}

describe("a FieldGroup's className", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  it("is put on the group's element", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    for (let i = 0; i < 3; i++) {
      await new Promise((r) => setTimeout(r, 0));
      await fixture.whenStable();
      fixture.detectChanges();
    }

    const group = (fixture.nativeElement as HTMLElement).querySelector("preforms-group preforms-field-group");
    expect(group?.classList.contains("address-box")).toBe(true);
  });
});
