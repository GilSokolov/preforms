// @vitest-environment jsdom
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import { FormElement, FieldEventType, SelectField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-9: FETCH triggers whose projection patches a select's options, modelled on the
// example app's cascading Pokémon type / pokemon selects.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

const fields = () => [
  new SelectField({
    key: "type",
    label: "Type",
    options: [],
    triggers: [
      {
        on: FieldEventType.INIT,
        do: TriggerAction.FETCH,
        fetchUrl: "/api/types",
        mode: "patch",
        projection: {
          target: "options",
          select: { value: "url", label: "name" },
          source: "results",
        },
      },
    ],
  }),
  new SelectField({
    key: "pokemon",
    label: "Pokemon",
    options: [],
    triggers: [
      {
        on: FieldEventType.CHANGE,
        source: "type",
        do: TriggerAction.FETCH,
        fetchUrl: "$value",
        mode: "patch",
        projection: {
          target: "options",
          select: { value: "pokemon.url", label: "pokemon.name" },
          source: "pokemon",
        },
      },
    ],
  }),
];

const TYPES = {
  results: [
    { url: "/api/type/fire", name: "fire" },
    { url: "/api/type/water", name: "water" },
  ],
};

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render() {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideHttpClient(),
      provideHttpClientTesting(),
      providePreformsHttpFetcher(),
    ],
  });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields();
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const http = TestBed.inject(HttpTestingController);
  const options = (name: string) =>
    Array.from(el.querySelectorAll<HTMLOptionElement>(`select[name="${name}"] option`)).map(
      (o) => ({ value: o.value, label: o.textContent?.trim() }),
    );

  return {
    http,
    options,
    host: fixture.componentInstance,
    reply: async (url: string, body: unknown) => {
      http.expectOne(url).flush(body);
      await settle(fixture);
    },
    choose: async (name: string, value: string) => {
      const select = el.querySelector<HTMLSelectElement>(`select[name="${name}"]`)!;
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      await settle(fixture);
    },
  };
}

describe("FETCH with a projection patches options", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("starts with no options and fetches on init", async () => {
    const { options, http } = await render();

    expect(options("type")).toEqual([]);
    expect(http.expectOne("/api/types").request.method).toBe("GET");
  });

  it("fills the select's options from the projected response", async () => {
    const { options, reply } = await render();

    await reply("/api/types", TYPES);

    expect(options("type")).toEqual([
      { value: "/api/type/fire", label: "fire" },
      { value: "/api/type/water", label: "water" },
    ]);
  });

  it("leaves a dependent select empty until its source changes", async () => {
    const { options, reply, http } = await render();

    await reply("/api/types", TYPES);

    expect(options("pokemon")).toEqual([]);
    http.expectNone("/api/type/fire");
  });

  it("fetches the dependent list from the chosen value and fills its options", async () => {
    const { options, reply, choose } = await render();

    await reply("/api/types", TYPES);
    await choose("type", "/api/type/fire");
    await reply("/api/type/fire", {
      pokemon: [
        { pokemon: { url: "/api/p/charmander", name: "charmander" } },
        { pokemon: { url: "/api/p/vulpix", name: "vulpix" } },
      ],
    });

    expect(options("pokemon")).toEqual([
      { value: "/api/p/charmander", label: "charmander" },
      { value: "/api/p/vulpix", label: "vulpix" },
    ]);
  });

  it("replaces the dependent options when another source is chosen", async () => {
    const { options, reply, choose } = await render();

    await reply("/api/types", TYPES);
    await choose("type", "/api/type/fire");
    await reply("/api/type/fire", {
      pokemon: [{ pokemon: { url: "/api/p/vulpix", name: "vulpix" } }],
    });
    await choose("type", "/api/type/water");
    await reply("/api/type/water", {
      pokemon: [{ pokemon: { url: "/api/p/psyduck", name: "psyduck" } }],
    });

    expect(options("pokemon")).toEqual([{ value: "/api/p/psyduck", label: "psyduck" }]);
  });
});
