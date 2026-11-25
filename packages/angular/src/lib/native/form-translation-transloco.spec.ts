// @vitest-environment jsdom
import { Component, inject, provideZonelessChangeDetection } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { provideTransloco, TRANSLOCO_LOADER, TranslocoService } from "@jsverse/transloco";
import { Preforms, provideFormTranslation } from "@preforms/angular/core";
import { SelectField, SubmitButton, TextField } from "@preforms/ts";
import { delay, of } from "rxjs";
import { map, switchMap } from "rxjs/operators";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// The translation files arrive late, like an HTTP load: 30 ms after they are asked for.
const files: Record<string, object> = {
  en: {},
  de: {
    form: {
      "name.label": "Name (de)",
      "country.option.fr": "Frankreich",
      "send.label": "Senden",
    },
  },
};

const fields = [
  new TextField({ key: "name", label: "Name" }),
  new SelectField({ key: "country", label: "Country", options: ["fr"] }),
  new SubmitButton({ key: "send", label: "Send" }),
];

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields = fields;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function settle(f: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await wait(0);
    await f.whenStable();
    f.detectChanges();
  }
}

/** `how` is what drives the form's `language` signal. */
async function render(how: "langChanges" | "loaded") {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideTransloco({
        config: { availableLangs: ["en", "de"], defaultLang: "en", reRenderOnLangChange: true },
      }),
      { provide: TRANSLOCO_LOADER, useValue: { getTranslation: (l: string) => of(files[l]).pipe(delay(30)) } },
      provideFormTranslation(() => {
        const t = inject(TranslocoService);
        return {
          translate: (key, fallback) => {
            const full = `form.${key}`;
            const text = t.translate(full);
            return text === full ? fallback : text;
          },
          language:
            how === "langChanges"
              ? toSignal(t.langChanges$)
              : toSignal(
                  // load the language, and say so once the file is there
                  t.langChanges$.pipe(switchMap((lang) => t.load(lang).pipe(map(() => lang)))),
                ),
        };
      }),
    ],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  await settle(fixture);
  const t = TestBed.inject(TranslocoService);
  return { fixture, t, text: () => (fixture.nativeElement as HTMLElement).textContent ?? "" };
}

describe("provideFormTranslation with Transloco", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("langChanges alone: translates only when the language is loaded first", async () => {
    const { fixture, t, text } = await render("langChanges");
    await new Promise<void>((r) => t.load("de").subscribe(() => r()));
    t.setActiveLang("de");
    await settle(fixture);
    await settle(fixture);
    expect(text()).toContain("Name (de)");
    expect(text()).toContain("Senden");
  });

  it("langChanges alone: switching before the file arrives stays English", async () => {
    const { fixture, t, text } = await render("langChanges");
    t.setActiveLang("de");
    await wait(80);
    await settle(fixture);
    expect(text()).not.toContain("Name (de)");
  });

  it("langChanges with load(): translates once the file has arrived", async () => {
    const { fixture, t, text } = await render("loaded");
    t.setActiveLang("de");
    await wait(80);
    await settle(fixture);
    expect(text()).toContain("Name (de)");
    expect(text()).toContain("Frankreich");
    expect(text()).toContain("Senden");
  });
});
