import { HttpBackend, HttpResponse, provideHttpClient } from "@angular/common/http";
import { Component, provideZonelessChangeDetection, type ApplicationConfig, type Type } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { renderApplication } from "@angular/platform-server";
import { Preforms, providePreformsHttpFetcher } from "@preforms/angular/core";
import { FieldEventType, SelectField, TextField, TriggerAction } from "@preforms/ts";
import { of } from "rxjs";
import { describe, expect, it } from "vitest";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// INTEROP-6: render a form whose field FETCHes on INIT on the server.
@Component({
  selector: "app-root",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class AppComponent {
  fields = [
    new TextField({ key: "name", label: "Name", value: "Ada" }),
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
          projection: { target: "options", select: { value: "id", label: "name" }, source: "results" },
        },
      ],
    }),
  ];
}

async function renderOnServer(root: Type<unknown>) {
  const requests: string[] = [];
  const backend: HttpBackend = {
    handle(req) {
      requests.push(req.url);
      return of(new HttpResponse({ body: { results: [{ id: "1", name: "fire" }] } }));
    },
  };
  const config: ApplicationConfig = {
    providers: [
      provideZonelessChangeDetection(),
      provideHttpClient(),
      { provide: HttpBackend, useValue: backend },
      providePreformsHttpFetcher(),
    ],
  };
  const html = await renderApplication((context) => bootstrapApplication(root, config, context), {
    document: "<html><body><app-root></app-root></body></html>",
  });
  return { html, requests };
}

@Component({
  selector: "app-root",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<form><preforms embedded [fields]="fields" /></form>`,
})
class EmbeddedComponent {
  fields = [new TextField({ key: "name", label: "Name" })];
}

describe("server rendering", () => {
  it("renders the form with its values", async () => {
    const { html } = await renderOnServer(AppComponent);
    expect(html).toContain('value="Ada"');
  });

  it("does not run an INIT fetch on the server, so the browser's single request is the only one", async () => {
    const { requests } = await renderOnServer(AppComponent);
    expect(requests).toEqual([]);
  });

  it("leaves a fetched select empty in the server HTML: its options arrive after hydration", async () => {
    const { html } = await renderOnServer(AppComponent);
    const select = html.match(/<select[\s\S]*?<\/select>/)![0];
    expect(select).not.toContain("<option");
  });

  it("embedded mode produces one form element, not a nested pair", async () => {
    const { html } = await renderOnServer(EmbeddedComponent);
    expect(html.match(/<form[\s>]/g)).toHaveLength(1);
    expect(html).toContain('role="group"');
  });
});
