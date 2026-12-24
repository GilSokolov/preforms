// @vitest-environment jsdom
import {
  ApplicationRef,
  Component,
  provideZonelessChangeDetection,
  ɵresolveComponentResources as resolveComponentResources,
} from "@angular/core";
import { bootstrapApplication, provideClientHydration } from "@angular/platform-browser";
import { provideServerRendering, renderApplication } from "@angular/platform-server";
import { Preforms } from "@preforms/angular/core";
import { Select } from "@preforms/ts";
import { beforeAll, describe, expect, it } from "vitest";
import { NATIVE_FORM_ELEMENTS } from "./fields";

const options = [
  { value: 1, label: "Ann" },
  { value: 2, label: "Bo" },
];

@Component({
  selector: "app-root",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class AppComponent {
  fields = [
    new Select({ key: "none", label: "None", options }),
    new Select({ key: "hinted", label: "Hinted", options, placeholder: "Choose one" }),
    new Select({ key: "set", label: "Set", options, value: 2 }),
  ];
}

const config = () => ({
  providers: [provideZonelessChangeDetection(), provideClientHydration()],
});

const shown = (root: ParentNode) =>
  Array.from(root.querySelectorAll("select"), (s) => s.selectedOptions[0]?.textContent?.trim() ?? null);

beforeAll(() => resolveComponentResources(() => Promise.resolve("")));

describe("native single select, server rendering and hydration", () => {
  it("shows the same selection in the server HTML and after hydration", async () => {
    const html = await renderApplication(
      (context) => {
        const { providers } = config();
        return bootstrapApplication(
          AppComponent,
          { providers: [...providers, provideServerRendering()] },
          context,
        );
      },
      { document: "<html><body><app-root></app-root></body></html>" },
    );
    const page = new DOMParser().parseFromString(html, "text/html");
    // Before hydration nothing can set selectedIndex, so the blank option holds the place.
    expect(shown(page)).toEqual(["", "Choose one", "Bo"]);

    document.head.innerHTML = page.head.innerHTML;
    document.body.innerHTML = page.body.innerHTML;
    for (const attribute of Array.from(page.body.attributes)) {
      document.body.setAttribute(attribute.name, attribute.value);
    }
    const app = await bootstrapApplication(AppComponent, config());
    await app.injector.get(ApplicationRef).whenStable();

    expect(shown(document)).toEqual([null, "Choose one", "Bo"]);
    app.destroy();
  });
});
