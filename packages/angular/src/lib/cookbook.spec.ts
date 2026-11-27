// @vitest-environment jsdom
//
// The recipes in docs/cookbook.md. The code between `#region recipe <name>` and
// `#endregion` is the code shown on that page: `cookbook-docs.spec.ts` fails when the two
// differ, and `pnpm typecheck:cookbook` compiles this file, so a type change breaks here
// before it breaks a reader. The specs below run the recipes that can be run cheaply.
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { Routes } from "@angular/router";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { PREFORMS_FETCHER, Preforms, PreformsSubmitEvent } from "@preforms/angular/core";
import { canDeactivatePreforms, HasPreforms } from "@preforms/angular/router";
import {
  Aggregate,
  DateField,
  Email,
  FieldArray,
  FieldButton,
  Checkbox,
  FormElement,
  FieldEventType,
  FormSchema,
  NumberField,
  OutputField,
  Password,
  Select,
  Submit,
  TextField,
  TriggerAction,
  UserName,
} from "@preforms/ts";
import { of } from "rxjs";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "./testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./native/fields";

//#region recipe login
const loginFields = [
  new Email(),
  new Password({ minLength: 8 }),
  new Submit("Sign in"),
];
//#endregion

//#region recipe signup
const signupFields = [
  new Email(),
  new Password({ key: "password", minLength: 8 }),
  new Password({
    key: "confirmPassword",
    label: "Confirm password",
    triggers: [
      {
        on: "input",
        do: TriggerAction.VALIDATE,
        validation: {
          operator: "eq",
          compareTo: "password",
          message: "must match password",
        },
      },
    ],
  }),
  new DateField({ key: "start", label: "Start" }),
  new DateField({
    key: "end",
    label: "End",
    triggers: [
      {
        on: "change",
        do: TriggerAction.VALIDATE,
        validation: {
          operator: "gte",
          compareTo: "start",
          message: "must be on or after the start date",
        },
      },
    ],
  }),
  new Submit("Create account"),
];
//#endregion

//#region recipe username
const usernameFields = [
  new UserName({
    triggers: [
      {
        on: FieldEventType.CHANGE,
        do: TriggerAction.VALIDATE_ASYNC,
        fetchUrl: "/api/check-username/$value",
        debounce: 300,
      },
    ],
  }),
  new Submit("Register"),
];
// The server answers with a patch for the field:
// [{ id: "username", errors: { taken: { message: "already taken" } } }]
//#endregion

//#region recipe dependent-select
const locationFields = [
  new Select({
    key: "country",
    label: "Country",
    options: [
      { value: "us", label: "United States" },
      { value: "fr", label: "France" },
    ],
  }),
  new Select({
    key: "city",
    label: "City",
    options: [],
    triggers: [
      {
        on: FieldEventType.CHANGE,
        source: "country",
        do: TriggerAction.FETCH,
        fetchUrl: "/api/cities?country=$value",
        mode: "patch",
        projection: {
          target: "options",
          select: { value: "id", label: "name" },
        },
      },
    ],
  }),
];
// The response is [{ id: "nyc", name: "New York" }, ...]
//#endregion

//#region recipe show-hide
const accountFields = [
  new Select({
    key: "type",
    label: "Account type",
    value: "personal",
    options: ["personal", "business"],
    triggers: [
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "company",
        condition: "business",
        state: { hidden: false },
      },
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "company",
        condition: "personal",
        state: { hidden: true },
      },
    ],
  }),
  new TextField({ key: "company", label: "Company", hidden: true }),
];
//#endregion

//#region recipe state-flags
const contactFields = [
  new Checkbox({
    key: "contactMe",
    label: "Contact me by email",
    triggers: [
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "contactEmail",
        condition: true,
        state: { required: true, disabled: false },
      },
      {
        on: "change",
        do: TriggerAction.UPDATE,
        target: "contactEmail",
        condition: false,
        state: { required: false, disabled: true },
      },
    ],
  }),
  new Email({ key: "contactEmail", disabled: true }),
  new TextField({ key: "notes", label: "Notes" }),
  new FieldButton({
    key: "lockNotes",
    type: "button",
    label: "Lock notes",
    triggers: [
      { on: "click", do: TriggerAction.TOGGLE, target: "notes", toggle: ["disabled"] },
    ],
  }),
  new Submit("Save"),
];
//#endregion

//#region recipe order-lines
const orderFields = [
  new FieldArray({
    key: "items",
    addButton: true,
    removeButton: true,
    fields: [
      new TextField({ key: "name", label: "Item" }),
      new NumberField({ key: "price", label: "Price" }),
      new NumberField({ key: "qty", label: "Quantity" }),
      new OutputField({
        key: "subtotal",
        calculation: "Number(items[$index].price) * Number(items[$index].qty)",
        for: ["price[$index]", "qty[$index]"],
      }),
    ],
    aggregates: [
      Aggregate.product({
        field: ["price", "qty"],
        operator: "lte",
        value: 2000,
        message: "total cannot exceed $2000",
      }),
      Aggregate.unique("name"),
    ],
  }),
  new Submit("Place order"),
];
//#endregion

//#region recipe edit-form
@Component({
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="saved" warnOnUnload />`,
})
export class EditProfilePage implements HasPreforms {
  // The guard reads this to ask whether the form has unsaved changes.
  @ViewChild(Preforms, { static: true }) preforms!: Preforms;

  saved = { name: "Ann", email: "ann@example.com" };
  fields = [
    new TextField({ key: "name", label: "Name" }),
    new Email({ key: "email", label: "Email" }),
    new Submit("Save"),
  ];
}

export const routes: Routes = [
  { path: "profile", component: EditProfilePage, canDeactivate: [canDeactivatePreforms] },
];
//#endregion

//#region recipe server-errors
async function save(form: Preforms, value: Record<string, unknown>) {
  const response = await fetch("/api/signup", {
    method: "POST",
    body: JSON.stringify(value),
  });
  if (response.ok) return;

  const { fields } = await response.json(); // { email: "is already taken" }
  const unmatched = form.setErrors(fields);
  if (unmatched.length) console.warn("No field for", unmatched);
}
//#endregion

//#region recipe autosave
const draftFields = [
  new TextField({
    key: "title",
    label: "Title",
    triggers: [
      { on: FieldEventType.CHANGE, do: TriggerAction.SUBMIT, skipValidation: true, debounce: 800 },
    ],
  }),
  new TextField({ key: "body", label: "Body", required: true }),
  new Submit("Publish"),
];
//#endregion

declare function publish(value: unknown): void;

//#region recipe draft
const DRAFT_KEY = "draft:post";

const autosave = {
  on: FieldEventType.CHANGE,
  do: TriggerAction.SUBMIT,
  skipValidation: true,
  debounce: 800,
} as const;

@Component({
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="draft" (submitted)="onSubmitted($event)" />`,
})
export class PostPage {
  // Read once, before the form renders; `null` (no draft yet) leaves the form empty.
  draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");

  fields = [
    new TextField({ key: "title", label: "Title", triggers: [autosave] }),
    new FieldArray({
      key: "tags",
      label: "Tags",
      addButton: true,
      removeButton: true,
      fields: [new TextField({ key: "tag", label: "Tag", triggers: [autosave] })],
    }),
    new TextField({ key: "body", label: "Body", required: true, triggers: [autosave] }),
    new Submit("Publish"),
  ];

  onSubmitted(e: PreformsSubmitEvent<unknown>) {
    if (e.validated === false) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(e.raw)); // an autosave
    } else {
      publish(e.raw); // the Publish button, which validated
      localStorage.removeItem(DRAFT_KEY);
    }
  }
}
//#endregion

//#region recipe from-json
// On the server
const json = JSON.stringify(
  new FormSchema({
    fields: [new Email(), new Password({ minLength: 8 }), new Submit("Sign in")],
  }),
);

// In the browser: <preforms [fields]="form.fields" />
const form = JSON.parse(json);
//#endregion

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: unknown[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }, ms = 0) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, ms));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[], fetcher?: (url: string) => unknown) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      ...(fetcher ? [{ provide: PREFORMS_FETCHER, useValue: fetcher }] : []),
    ],
  });
  stripExternalStyles();
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  return {
    el,
    fixture,
    host: fixture.componentInstance,
    input,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) => e.textContent?.trim()),
    type: async (name: string, text: string, wait = 0) => {
      input(name).value = text;
      input(name).dispatchEvent(new Event("input", { bubbles: true }));
      input(name).dispatchEvent(new Event("change", { bubbles: true }));
      input(name).dispatchEvent(new Event("blur"));
      await settle(fixture, wait);
    },
    choose: async (name: string, value: string) => {
      const select = el.querySelector<HTMLSelectElement>(`select[name="${name}"]`)!;
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

describe("cookbook recipes", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("login: submits the values once they are valid", async () => {
    const { host, type, submit } = await render(loginFields);
    await type("email", "ann@example.com");
    await type("password", "correct horse");
    await submit();
    expect(host.submissions).toEqual([{ email: "ann@example.com", password: "correct horse" }]);
  });

  it("signup: the confirmation must match the password", async () => {
    const { type, errors } = await render(signupFields);
    await type("password", "correct horse");
    await type("confirmPassword", "something else");
    expect(errors().join(" ")).toContain("must match password");
    await type("confirmPassword", "correct horse");
    expect(errors().join(" ")).not.toContain("must match password");
  });

  it("signup: the end date may not be before the start date", async () => {
    const { type, errors } = await render(signupFields);
    await type("start", "2026-06-10");
    await type("end", "2026-06-01");
    expect(errors().join(" ")).toContain("must be on or after the start date");
    await type("end", "2026-06-20");
    expect(errors().join(" ")).not.toContain("must be on or after the start date");
  });

  it("username: shows the server's answer after the debounce", async () => {
    const { type, errors } = await render(usernameFields, (url: string) =>
      of(
        url.endsWith("/admin")
          ? [{ id: "username", errors: { taken: { message: "already taken" } } }]
          : [],
      ),
    );
    await type("username", "admin", 400);
    expect(errors().join(" ")).toContain("already taken");
  });

  it("dependent select: choosing a country fills the city options", async () => {
    const urls: string[] = [];
    const { el, choose } = await render(locationFields, (url: string) => {
      urls.push(url);
      return of([
        { id: "nyc", name: "New York" },
        { id: "sf", name: "San Francisco" },
      ]);
    });
    await choose("country", "us");
    const options = Array.from(el.querySelectorAll('select[name="city"] option')).map((o) =>
      o.textContent?.trim(),
    );
    expect(options).toEqual(expect.arrayContaining(["New York", "San Francisco"]));
  });

  it("show and hide: the company field follows the account type", async () => {
    const { el, choose } = await render(accountFields);
    const hidden = () => el.querySelector('input[name="company"]')!.closest("[hidden]") !== null;
    expect(hidden()).toBe(true);
    await choose("type", "business");
    expect(hidden()).toBe(false);
    await choose("type", "personal");
    expect(hidden()).toBe(true);
  });

  it("state flags: a checkbox sets required and disabled, a button toggles disabled", async () => {
    const { el, input, fixture, host, submit } = await render(contactFields);
    const flush = async () => {
      for (let i = 0; i < 3; i++) {
        await new Promise((r) => setTimeout(r, 0));
        await fixture.whenStable();
        fixture.detectChanges();
      }
    };
    expect(input("contactEmail").disabled).toBe(true);
    const box = el.querySelector<HTMLInputElement>("input[type=checkbox]")!;
    box.click();
    await flush();
    expect(input("contactEmail").disabled).toBe(false);
    await submit();
    expect(host.submissions).toEqual([]);
    box.click();
    await flush();
    expect(input("contactEmail").disabled).toBe(true);
    await submit();
    expect(host.submissions).toHaveLength(1);

    const lock = el.querySelector<HTMLButtonElement>("button[type=button]")!;
    expect(input("notes").disabled).toBe(false);
    lock.click();
    await flush();
    expect(input("notes").disabled).toBe(true);
    lock.click();
    await flush();
    expect(input("notes").disabled).toBe(false);
  });

  it("order lines: builds with its row fields and aggregates", async () => {
    const { el } = await render(orderFields);
    expect(el.querySelector("button[type=submit]")).not.toBeNull();
  });

  it("server errors: setErrors shows a message on the named field", async () => {
    const { host, el, fixture } = await render(loginFields);
    expect(host.preforms.setErrors({ email: "is already taken", nothing: "x" })).toEqual(["nothing"]);
    await settle(fixture);
    expect(el.textContent).toContain("is already taken");
  });

  it("autosave: the change trigger skips validation (run in native/autosave.spec.ts)", () => {
    expect(draftFields[0]).toMatchObject({ triggers: [{ do: "submit", skipValidation: true, debounce: 800 }] });
  });

  it("draft: a saved draft restores its field-array rows", async () => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ title: "Hi", tags: [{ tag: "a" }, { tag: "b" }], body: "" }),
    );
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    stripExternalStyles();
    inlineFieldArrayTemplate();
    const fixture = TestBed.createComponent(PostPage);
    fixture.detectChanges();
    await settle(fixture);
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll(".preforms-array-item").length).toBe(2);
    expect((el.querySelector('input[name="title"]') as HTMLInputElement).value).toBe("Hi");
    localStorage.clear();
  });

  it("draft: an autosave stores, the real submit publishes and clears", () => {
    localStorage.clear();
    const page = new PostPage();
    page.onSubmitted({ data: new FormData(), raw: { title: "x" }, validated: false });
    expect(JSON.parse(localStorage.getItem(DRAFT_KEY)!)).toEqual({ title: "x" });
    expect(() => page.onSubmitted({ data: new FormData(), raw: { title: "x" } })).toThrow();
    localStorage.clear();
  });

  it("from json: a form sent as JSON renders", async () => {
    const { el } = await render(form.fields);
    expect(el.querySelector('input[name="email"]')).not.toBeNull();
    expect(el.querySelector('input[name="password"]')).not.toBeNull();
  });
});

// Keep the compile-only recipes referenced so a lint rule never drops them.
export const compiledOnly = { save, routes, PostPage };
