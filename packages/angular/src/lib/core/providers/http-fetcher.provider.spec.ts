// @vitest-environment jsdom
import { provideZonelessChangeDetection } from "@angular/core";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PREFORMS_FETCHER } from "../tokens";
import { providePreformsHttpFetcher } from "./http-fetcher.provider";

// SAFE-7: form requests go through HttpClient, so interceptors apply.
describe("providePreformsHttpFetcher", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("sends form requests through HttpClient, so interceptors see them", () => {
    const seen: string[] = [];

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(), // the default from Angular 21; 20 needs it said
        provideHttpClient(
          withInterceptors([
            (req, next) => {
              seen.push(req.url);
              return next(req.clone({ setHeaders: { Authorization: "Bearer t" } }));
            },
          ]),
        ),
        provideHttpClientTesting(),
        providePreformsHttpFetcher(),
      ],
    });

    const fetcher = TestBed.inject(PREFORMS_FETCHER);
    const results: unknown[] = [];
    fetcher("/api/forms/42").subscribe((r) => results.push(r));

    const req = TestBed.inject(HttpTestingController).expectOne("/api/forms/42");
    expect(req.request.method).toBe("GET");
    expect(req.request.headers.get("Authorization")).toBe("Bearer t");
    req.flush([{ key: "name" }]);

    expect(seen).toEqual(["/api/forms/42"]);
    expect(results).toEqual([[{ key: "name" }]]);
  });

  it("surfaces HTTP errors on the observable", () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        providePreformsHttpFetcher(),
      ],
    });

    let status = 0;
    TestBed.inject(PREFORMS_FETCHER)("/api/x").subscribe({
      error: (e) => (status = e.status),
    });
    TestBed.inject(HttpTestingController)
      .expectOne("/api/x")
      .flush("nope", { status: 500, statusText: "Server Error" });

    expect(status).toBe(500);
  });
});
