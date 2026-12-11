// @vitest-environment jsdom
import { InjectionToken, inject } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { of } from "rxjs";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { providePreformsLeaveConfirm, PREFORMS_LEAVE_CONFIRM } from "../../router/leave-confirm";
import { PREFORMS_DEBUG } from "../tokens/debug.token";
import { PREFORMS_FIELD_ACTIONS } from "../tokens/field-icon-action.token";
import { PREFORMS_FETCHER } from "../tokens/preforms-fetcher.token";
import { providePreformsDebug } from "./debug.provider";
import { providePreformsFetcher } from "./fetcher.provider";
import { providePreformsFieldActions } from "./field-actions.provider";

const NAME = new InjectionToken<string>("NAME", { providedIn: "root", factory: () => "app" });

describe("token providers", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("providePreformsFieldActions takes a record or a factory that can inject", () => {
    const clear = () => {};
    TestBed.configureTestingModule({ providers: [providePreformsFieldActions({ clear })] });
    expect(TestBed.inject(PREFORMS_FIELD_ACTIONS)).toEqual({ clear });

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [providePreformsFieldActions(() => ({ [inject(NAME)]: clear }))],
    });
    expect(TestBed.inject(PREFORMS_FIELD_ACTIONS)).toEqual({ app: clear });
  });

  it("providePreformsFetcher runs the fetcher in an injection context", () => {
    TestBed.configureTestingModule({
      providers: [providePreformsFetcher((url) => of({ key: `${inject(NAME)}:${url}` }))],
    });
    let result: unknown;
    TestBed.inject(PREFORMS_FETCHER)("/a").subscribe((value) => (result = value));
    expect(result).toEqual({ key: "app:/a" });
  });

  it("providePreformsLeaveConfirm runs the confirm in an injection context", () => {
    TestBed.configureTestingModule({
      providers: [providePreformsLeaveConfirm(() => inject(NAME) === "app")],
    });
    const confirm = TestBed.inject(PREFORMS_LEAVE_CONFIRM);
    expect(confirm()).toBe(true);
  });

  it("providePreformsDebug turns tracing on unless told not to", () => {
    TestBed.configureTestingModule({ providers: [providePreformsDebug()] });
    expect(TestBed.inject(PREFORMS_DEBUG)).toBe(true);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [providePreformsDebug(false)] });
    expect(TestBed.inject(PREFORMS_DEBUG)).toBe(false);
  });
});
