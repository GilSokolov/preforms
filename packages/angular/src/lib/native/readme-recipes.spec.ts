// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Email, Password, ResetButton, SubmitButton, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// The README's "Read the value" and "Set initial values" recipes, kept honest.
const fields = () => [
  new TextField({ key: "name", label: "Name", value: "Ann" }),
  new TextField({ key: "city", label: "City" }),
  new SubmitButton("Save"),
  new ResetButton({ label: "Reset" }),
];

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    [value]="initial"
    (submittedData)="saved = $event"
  />`,
})
class HostComponent {
  fields = fields();
  initial: Record<string, unknown> | undefined = { city: "Paris" };
  saved: unknown;
}

@Component({
  selector: "app-host-value-first",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [value]="initial" [fields]="fields" (submittedData)="saved = $event" />`,
})
class ValueFirstHostComponent {
  fields = fields();
  initial = { city: "Paris" };
  saved: unknown;
}

@Component({
  selector: "app-login",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="saved = $event" />`,
})
class LoginComponent {
  fields = [new Email("ann@example.com"), new Password(), new SubmitButton("Sign in")];
  saved: unknown;
}

async function setup<T extends { saved: unknown }>(host: new () => T) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  // <preforms-field> resolves its component in an async ngOnInit
  await new Promise((r) => setTimeout(r, 0));
  await fixture.whenStable();
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const input = (key: string) =>
    el.querySelector<HTMLInputElement>(`input[name="${key}"], input[id="${key}"]`)!;
  const click = (type: string) =>
    el.querySelector<HTMLButtonElement>(`button[type="${type}"]`)!.click();
  return { fixture, el, input, click };
}

describe("README recipes", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("renders the fields", async () => {
    const { input } = await setup(HostComponent);

    expect(input("name")).toBeTruthy();
    expect(input("city")).toBeTruthy();
  });

  it("a field's own `value` is its initial value", async () => {
    const { input } = await setup(HostComponent);

    expect(input("name").value).toBe("Ann");
  });

  it("[value] patches initial values over the field defaults", async () => {
    const { input } = await setup(HostComponent);

    expect(input("city").value).toBe("Paris");
  });

  it("(submittedData) emits the form value on submit", async () => {
    const { fixture, input, click } = await setup(HostComponent);

    input("name").value = "Bob";
    input("name").dispatchEvent(new Event("input"));
    click("submit");
    fixture.detectChanges();

    expect(fixture.componentInstance.saved).toEqual({ name: "Bob", city: "Paris" });
  });

  it("the Quick Start login form submits { email, password }", async () => {
    const { fixture, input, click } = await setup(LoginComponent);

    input("password").value = "hunter2";
    input("password").dispatchEvent(new Event("input"));
    click("submit");
    fixture.detectChanges();

    expect(fixture.componentInstance.saved).toEqual({
      email: "ann@example.com",
      password: "hunter2",
    });
  });

  it("reset goes back to the field's own `value`", async () => {
    const { fixture, input, click } = await setup(HostComponent);

    input("name").value = "Bob";
    input("name").dispatchEvent(new Event("input"));
    click("reset");
    fixture.detectChanges();

    expect(input("name").value).toBe("Ann");
  });

  // Known gap: the reset snapshot is taken at init, before [value] patches the form,
  // so reset drops values given through [value]. Remove `.fails` once it is fixed.
  it.fails("reset also restores values given through [value]", async () => {
    const { fixture, input, click } = await setup(HostComponent);

    click("reset");
    fixture.detectChanges();

    expect(input("city").value).toBe("Paris");
  });

  // Known gap: the [value] setter patches a form that does not exist yet when it runs
  // before [fields]. Remove `.fails` once it is fixed.
  it.fails("[value] works when it is bound before [fields]", async () => {
    const { input } = await setup(ValueFirstHostComponent);

    expect(input("city").value).toBe("Paris");
  });
});
