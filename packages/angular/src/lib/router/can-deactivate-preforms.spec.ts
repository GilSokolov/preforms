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
import { canDeactivatePreforms } from "@preforms/angular/router";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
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

async function setup() {
  TestBed.configureTestingModule({
    providers: [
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
  afterEach(() => TestBed.resetTestingModule());

  it("lets a clean form navigate away", async () => {
    const { router } = await setup();
    expect(await router.navigateByUrl("/other")).toBe(true);
    expect(router.url).toBe("/other");
  });

  it("holds a dirty form on the page", async () => {
    const { router, page } = await setup();
    // Mark the form dirty, as a user edit would.
    page.preforms.form.get("name")!.markAsDirty();
    expect(await router.navigateByUrl("/other")).toBe(false);
    expect(router.url).toBe("/edit");
  });
});
