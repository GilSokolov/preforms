// @vitest-environment jsdom
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { FieldButton, SubmitButton, TextField } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { FormFactoryService } from "./form-factory.service";
import { FormStateService } from "./state.service";

// A button's key must never leak into the form value.
describe("FormFactoryService buttons", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), FormStateService],
    });
  });

  it("does not add a keyed button to the group controls or value", () => {
    const factory = TestBed.inject(FormFactoryService);

    const group = factory.build([
      new TextField({ key: "a" }),
      new FieldButton({ key: "save", type: "button" }),
      new SubmitButton({ key: "go" }),
    ]);

    expect(Object.keys(group.controls)).toEqual(["a"]);
    expect(Object.keys(group.value)).toEqual(["a"]);
  });
});
