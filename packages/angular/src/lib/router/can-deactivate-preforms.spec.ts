// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { provideRouter, Router, RouterOutlet } from "@angular/router";
import { Preforms } from "@preforms/angular/core";
import { canDeactivatePreforms, PREFORMS_LEAVE_CONFIRM } from "@preforms/angular/router";
import { TextField } from "@preforms/ts";
import { of } from "rxjs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "../native/fields";

// UX-8b: a dirty form holds navigation, a clean one lets it go.
@Component({
  selector: "app-edit",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class EditPage {
  @ViewChild(Preforms, { static: true }) preforms!: Preforms;
  fields = [new TextField({ key: "name", label: "Name" })];
}

@Component({ selector: "app-other", template: `other` })
class OtherPage {}

@Component({ selector: "app-root", imports: [RouterOutlet], template: `<router-outlet />` })
class Root {}

async function setup(extra: unknown[] = []) {
  TestBed.configureTestingModule({
    providers: [
      ...(extra as never[]),
      provideZonelessChangeDetection(),
      provideRouter([
        { path: "edit", component: EditPage, canDeactivate: [canDeactivatePreforms] },
        { path: "other", component: OtherPage },
      ]),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(Root);
  const router = TestBed.inject(Router);
  await router.navigateByUrl("/edit");
  fixture.detectChanges();
  const page = fixture.debugElement.query(By.directive(EditPage)).componentInstance as EditPage;
  return { router, page };
}

describe("canDeactivatePreforms", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });

  it("lets a clean form navigate away", async () => {
    const { router } = await setup();
    expect(await router.navigateByUrl("/other")).toBe(true);
    expect(router.url).toBe("/other");
  });

  it("does not ask when the form is clean", async () => {
    const confirm = vi.fn(() => false);
    const { router } = await setup([{ provide: PREFORMS_LEAVE_CONFIRM, useValue: confirm }]);
    await router.navigateByUrl("/other");
    expect(confirm).not.toHaveBeenCalled();
  });

  it("default: asks window.confirm; cancel stays, OK leaves", async () => {
    const confirm = vi.fn(() => false);
    vi.stubGlobal("confirm", confirm);
    const { router, page } = await setup();
    page.preforms.form.get("name")!.markAsDirty();
    expect(await router.navigateByUrl("/other")).toBe(false);
    expect(router.url).toBe("/edit");
    expect(confirm).toHaveBeenCalledWith("Discard your changes?");
    confirm.mockReturnValue(true);
    expect(await router.navigateByUrl("/other")).toBe(true);
    expect(router.url).toBe("/other");
  });

  it("custom token: a Promise answer decides", async () => {
    const { router, page } = await setup([
      { provide: PREFORMS_LEAVE_CONFIRM, useValue: () => Promise.resolve(false) },
    ]);
    page.preforms.form.get("name")!.markAsDirty();
    expect(await router.navigateByUrl("/other")).toBe(false);
    expect(router.url).toBe("/edit");
  });

  it("custom token: an Observable answer decides", async () => {
    const { router, page } = await setup([
      { provide: PREFORMS_LEAVE_CONFIRM, useValue: () => of(true) },
    ]);
    page.preforms.form.get("name")!.markAsDirty();
    expect(await router.navigateByUrl("/other")).toBe(true);
    expect(router.url).toBe("/other");
  });
});
