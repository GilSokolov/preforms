// @vitest-environment jsdom
import { ApplicationRef, Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl } from "@angular/forms";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { PreformsFieldComponent } from "./preforms-field.component";
import { PreformsRegistry } from "./registry";

// A field whose component loads lazily. A prerender (SSR) used to destroy the app while the load
// was still in flight, and the late createComponent threw NG0205 as an unhandled rejection.
@Component({ selector: "app-lazy", template: `lazy field` })
class LazyComponent {
  field!: TextField;
  control!: FormControl;
}

function lazyField() {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => (release = resolve));
  PreformsRegistry.register("input", async () => {
    await gate;
    return LazyComponent;
  });
  return release;
}

function setup() {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection()],
  });
  const fixture = TestBed.createComponent(PreformsFieldComponent);
  fixture.componentRef.setInput("field", new TextField({ key: "q" }));
  fixture.componentRef.setInput("control", new FormControl(""));
  return fixture;
}

describe("PreformsFieldComponent with a lazily loaded field", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    PreformsRegistry.clear();
  });

  it("does not throw when the application is destroyed while the field is still loading", async () => {
    const release = lazyField();
    const fixture = setup();

    const rendering = fixture.componentInstance.ngOnInit();
    // A prerender destroys the whole application, not just the component.
    TestBed.resetTestingModule();
    release();

    await expect(rendering).resolves.toBeUndefined();
  });

  it("keeps the app unstable until the field has rendered, so a prerender waits for it", async () => {
    const release = lazyField();
    const fixture = setup();
    const app = TestBed.inject(ApplicationRef);

    const rendering = fixture.componentInstance.ngOnInit();
    let stable = false;
    void app.whenStable().then(() => (stable = true));
    await new Promise((r) => setTimeout(r, 0));
    expect(stable).toBe(false);

    release();
    await rendering;
    await app.whenStable();

    expect(stable).toBe(true);
    expect(fixture.nativeElement.parentElement.textContent).toContain("lazy field");
  });
});
