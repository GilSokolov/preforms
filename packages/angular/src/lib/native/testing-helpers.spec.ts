// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { fieldControls, fieldError, fillField, submit } from "@preforms/angular/testing";
import { Checkbox, Email, FormElement, NumberField, Radio, Select, Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="sent = $event" />`,
})
class HostComponent {
  fields: FormElement[] = [
    new TextField({ key: "name", label: "Name", required: true }),
    new Email({ key: "email", label: "Email" }),
    new NumberField({ key: "age", label: "Age" }),
    new Select({ key: "country", label: "Country", options: ["Norway", "Peru"] }),
    new Radio({ key: "plan", label: "Plan", options: ["Free", "Pro"] }),
    new Checkbox({ key: "terms", label: "Terms" }),
    new Submit({ label: "Send" }),
  ];
  sent: unknown;
}

function render() {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  return fixture;
}

describe("@preforms/angular/testing", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("fills each kind of field and submits the values", async () => {
    const fixture = render();
    await fillField(fixture, "name", "Ada");
    await fillField(fixture, "email", "ada@example.com");
    await fillField(fixture, "age", 36);
    await fillField(fixture, "country", "Peru");
    await fillField(fixture, "plan", "Pro");
    await fillField(fixture, "terms", true);
    await submit(fixture);
    expect(fixture.componentInstance.sent).toMatchObject({
      name: "Ada",
      email: "ada@example.com",
      age: 36,
      country: "Peru",
      plan: "Pro",
      terms: true,
    });
  });

  it("does not submit an invalid form and shows the error", async () => {
    const fixture = render();
    await submit(fixture);
    expect(fixture.componentInstance.sent).toBeUndefined();
    expect(fieldError(fixture, "name")).toBeTruthy();
    await fillField(fixture, "name", "Ada");
    expect(fieldError(fixture, "name")).toBeNull();
  });

  it("unticks a box and says clearly what it cannot do", async () => {
    const fixture = render();
    await fillField(fixture, "terms", true);
    await fillField(fixture, "terms", false);
    expect((fieldControls(fixture, "terms")[0] as HTMLInputElement).checked).toBe(false);
    await expect(fillField(fixture, "nope", "x")).rejects.toThrow('No field with the key or id "nope"');
    await expect(fillField(fixture, "plan", "Gold")).rejects.toThrow('no radio with the value "Gold"');
    await expect(fillField(fixture, "country", "Mars")).rejects.toThrow('no option with the value "Mars"');
    await expect(fillField(fixture, "terms", "yes")).rejects.toThrow("pass true or false");
  });
});
