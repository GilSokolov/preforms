// @vitest-environment jsdom
import { Component, Input, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { IconView, Preforms, providePreformsIconView } from "@preforms/angular/core";
import { FormElement, List, ListItem } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { translateFields } from "../core/utils/translate-fields";
import { NATIVE_FORM_ELEMENTS } from "./fields";

@Component({ selector: "app-icon", template: `<i>[{{ name }}]</i>` })
class TestIcon extends IconView {
  @Input() override name!: string;
}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

async function render(list: List, icons = true) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), ...(icons ? [providePreformsIconView(TestIcon)] : [])],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [list];
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

const summary = () =>
  new List({
    subtitle: "4 payments",
    options: [
      new List({
        label: "Charges",
        options: [new ListItem({ icon: "coins", label: "Gross", value: "495.00" }), "Note"],
      }),
      new ListItem({ icon: "wallet", label: "Net", value: "469.55", prominent: true }),
    ],
  });

const texts = (el: HTMLElement, selector: string) =>
  Array.from(el.querySelectorAll(selector), (node) => node.textContent!.trim());

describe("native list", () => {
  beforeAll(() => {
    try {
      TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    } catch {
      // already initialised by another spec in this worker
    }
  });
  afterEach(() => TestBed.resetTestingModule());

  it("keeps a list of strings a bulleted list", async () => {
    const el = await render(new List(["One", "Two"]));
    expect(texts(el, "ul.preforms-form-list > li")).toEqual(["One", "Two"]);
    expect(el.querySelector(".preforms-list-card")).toBeNull();
  });

  it("draws the subtitle, groups, values, icons and the prominent row", async () => {
    const el = await render(summary());
    expect(texts(el, ".preforms-list-subtitle")).toEqual(["4 payments"]);
    expect(el.querySelectorAll(".preforms-list-section")).toHaveLength(2);
    expect(el.querySelector("ul")!.getAttribute("aria-label")).toBe("Charges");
    expect(texts(el, ".preforms-list-label")).toEqual(["Gross", "Net"]);
    expect(texts(el, ".preforms-list-value")).toEqual(["495.00", "469.55"]);
    expect(texts(el, ".preforms-list-icon")).toEqual(["[coins]", "[wallet]"]);
    expect(texts(el, ".preforms-list-prominent .preforms-list-label")).toEqual(["Net"]);
    expect(texts(el, ".preforms-list-row")).toContain("Note");
  });

  it("draws no icon without an icon view", async () => {
    const el = await render(summary(), false);
    expect(el.querySelector(".preforms-list-icon")).toBeNull();
  });

  it("translates labels and the subtitle but not values, leaving the original alone", () => {
    const list = summary();
    const [copy] = translateFields([list], (_key, fallback) => `no:${fallback}`) as List[];
    expect(copy!.subtitle).toBe("no:4 payments");
    expect(copy!.options).toMatchObject([
      { label: "no:Charges", options: [{ label: "no:Gross", value: "495.00" }, "no:Note"] },
      { label: "no:Net", value: "469.55" },
    ]);
    expect(list.options).toMatchObject([{ label: "Charges", options: [{ label: "Gross" }, "Note"] }, { label: "Net" }]);
  });
});
