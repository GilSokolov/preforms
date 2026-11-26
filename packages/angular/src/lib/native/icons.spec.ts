// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { IconView, Preforms, providePreformsIconView, providePreformsSvgIcons } from "@preforms/angular/core";
import { CheckboxGroup, DateRange, FieldArray, FieldOption, Fieldset, FormElement, Radio, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { provideNativeForms } from "./fields";

// A field's `icons` are drawn beside its control by <preforms-control-icons>, and a host app
// chooses how they look by providing an icon view.

// A host app's own view: draws the name its own way, and sees nothing but its inputs.
@Component({
  selector: "app-icon-view",
  template: `<i class="app-icon" [attr.data-name]="name" [attr.data-interactive]="interactive">{{ name }}</i>`,
})
class AppIconView extends IconView {}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  fields: FormElement[] = [];
}

@Component({
  selector: "app-custom-host",
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsIconView(AppIconView)],
  template: `<preforms [fields]="fields" />`,
})
class CustomHostComponent {
  fields: FormElement[] = [];
}

@Component({
  selector: "app-svg-host",
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsSvgIcons({ star: ["M1 1L2 2", "M3 3L4 4"] })],
  template: `<preforms [fields]="fields" />`,
})
class SvgHostComponent {
  fields: FormElement[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(
  fields: FormElement[],
  host: typeof HostComponent | typeof CustomHostComponent | typeof SvgHostComponent = HostComponent,
) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();
  const fixture = TestBed.createComponent(host);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  return {
    el,
    click: async (selector: string, nth = 0) => {
      el.querySelectorAll<HTMLElement>(selector)[nth].click();
      await settle(fixture);
    },
  };
}

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
});

afterEach(() => TestBed.resetTestingModule());

describe("icons beside the control", () => {
  it("draws the left and right icons on either side of the input", async () => {
    const { el } = await render([
      new TextField({
        key: "q",
        label: "Q",
        icons: [
          { side: "left", name: "A" },
          { side: "right", name: "B" },
        ],
      }),
    ]);

    const input = el.querySelector("input")!;
    expect(input.previousElementSibling?.textContent?.trim()).toBe("A");
    expect(input.nextElementSibling?.textContent?.trim()).toBe("B");
  });

  it("draws an icon without an action as plain text, not a button", async () => {
    const { el } = await render([
      new TextField({ key: "q", label: "Q", icons: [{ side: "left", name: "i" }] }),
    ]);

    expect(el.querySelector(".preforms-form-field-row button")).toBeNull();
    expect(el.querySelector(".preforms-form-field-row span.preforms-icon")).not.toBeNull();
  });

  it("hides an icon whose `visible` expression is false", async () => {
    const { el } = await render([
      new TextField({
        key: "q",
        label: "Q",
        icons: [{ side: "left", name: "X", visible: "field.value" }],
      }),
    ]);

    expect(el.querySelector(".preforms-form-field-row .preforms-icon")).toBeNull();
  });

  it("runs an interactive icon's expression on click", async () => {
    const { el, click } = await render([
      new TextField({
        key: "q",
        label: "Q",
        value: "abc",
        icons: [{ side: "right", name: "clear", expressions: ["field.value = null"] }],
      }),
    ]);
    const input = el.querySelector<HTMLInputElement>("input")!;
    expect(input.value).toBe("abc");

    await click("button.preforms-icon");

    expect(input.value).toBe("");
  });
});

describe("field array remove button", () => {
  it("has an accessible name", async () => {
    const { el, click } = await render([
      new FieldArray({
        key: "members",
        label: "Team members",
        addButton: true,
        removeButton: true,
        fields: [new TextField({ key: "name", label: "Name" })],
      }),
    ]);

    await click(".preforms-array-add");

    expect(el.querySelector(".preforms-array-remove")!.getAttribute("aria-label")).toBe("Remove item 1");
  });
});

describe("a host-provided icon view", () => {
  it("draws the icons beside the control", async () => {
    const { el } = await render(
      [
        new TextField({
          key: "n",
          label: "Name",
          icons: [
            { side: "left", name: "user" },
            { side: "right", name: "x", action: "clear" },
          ],
        }),
      ],
      CustomHostComponent,
    );

    const icons = Array.from(el.querySelectorAll<HTMLElement>("i.app-icon"));
    expect(icons.map((i) => i.dataset["name"])).toEqual(["user", "x"]);
    expect(icons.map((i) => i.dataset["interactive"])).toEqual(["false", "true"]);
    expect(el.querySelector(".preforms-icon")).toBeNull(); // the native view is not used
  });

  it("is given only name, title, interactive and command: no field, control or callback", () => {
    const view = new AppIconView();

    expect(Object.keys(view).sort()).toEqual(["command", "commandFor", "interactive", "name", "title"]);
  });

  it("draws plain slot icons beside the label, hint and description, not beside the control", async () => {
    const { el } = await render([
      new TextField({
        key: "q",
        label: "Q",
        hint: "H",
        description: "D",
        icons: [
          { side: "left", name: "info", slot: "label" },
          { side: "right", name: "help", slot: "hint" },
          { side: "left", name: "note", slot: "description" },
        ],
      }),
    ]);

    expect(el.querySelector("label")?.textContent?.replace(/\s+/g, "")).toBe("infoQ");
    expect(el.querySelector(".preforms-field-hint")?.textContent?.replace(/\s+/g, "")).toBe("Hhelp");
    expect(el.querySelector(".preforms-field-description")?.textContent?.replace(/\s+/g, "")).toBe("noteD");
    expect(el.querySelector(".preforms-form-field-row")?.textContent).not.toContain("info");
  });
});

describe("icons beside a legend", () => {
  it("draws a fieldset's label icons in its legend and puts its className on the fieldset", async () => {
    const { el } = await render([
      new Fieldset({
        label: "Sides",
        className: "order-card",
        icons: [{ side: "left", name: "🥗", slot: "label" }],
        fields: [new TextField({ key: "a", label: "A" })],
      }),
    ]);

    const fieldset = el.querySelector("fieldset");
    expect(fieldset?.classList.contains("order-card")).toBe(true);
    expect(fieldset?.querySelector("legend")?.textContent?.replace(/\s+/g, "")).toBe("🥗Sides");
  });

  it("draws label icons in the legends of a radio group and a checkbox group", async () => {
    const options = [new FieldOption({ value: "a", label: "A" })];
    const { el } = await render([
      new Radio({ key: "r", label: "R", options, icons: [{ side: "left", name: "ri", slot: "label" }] }),
      new CheckboxGroup({ key: "c", label: "C", options, icons: [{ side: "left", name: "ci", slot: "label" }] }),
    ]);

    const legends = Array.from(el.querySelectorAll("legend")).map((l) => l.textContent?.replace(/\s+/g, ""));
    expect(legends).toEqual(["riR", "ciC"]);
  });

  it("draws label icons in a date range's legend", async () => {
    const { el } = await render([
      new DateRange({ key: "stay", label: "Stay", icons: [{ side: "left", name: "cal", slot: "label" }] }),
    ]);

    expect(el.querySelector("legend")?.textContent?.replace(/\s+/g, "")).toBe("calStay");
  });
});

describe("the SVG icon view", () => {
  it("draws a named icon as inline SVG and any other name as text", async () => {
    const { el } = await render(
      [
        new TextField({
          key: "n",
          label: "Name",
          icons: [
            { side: "left", name: "star", slot: "label" },
            { side: "right", name: "🥗", slot: "hint" },
          ],
          hint: "H",
        }),
      ],
      SvgHostComponent,
    );

    const svg = el.querySelector("label svg.preforms-svg-icon");
    expect(svg?.querySelectorAll("path").length).toBe(2);
    expect(svg?.querySelector("path")?.getAttribute("d")).toBe("M1 1L2 2");
    expect(el.querySelector(".preforms-field-hint svg")).toBeNull();
    expect(el.querySelector(".preforms-field-hint")?.textContent).toContain("🥗");
  });

  it("does not treat inherited object keys as icons", async () => {
    const { el } = await render(
      [new TextField({ key: "n", label: "N", icons: [{ side: "left", name: "constructor", slot: "label" }] })],
      SvgHostComponent,
    );

    expect(el.querySelector("label svg")).toBeNull();
    expect(el.querySelector("label")?.textContent).toContain("constructor");
  });
});

describe("a fieldset used as a card", () => {
  it("keeps the className on the fieldset, where the card styles find it", async () => {
    const { el } = await render([
      new Fieldset({ label: "L", className: "preforms-card", fields: [new TextField({ key: "a", label: "A" })] }),
      new Fieldset({ label: "M", fields: [new TextField({ key: "b", label: "B" })] }),
    ]);

    const [inside, normal] = Array.from(el.querySelectorAll("fieldset"));
    expect(inside.classList.contains("preforms-card")).toBe(true);
    expect(normal.classList.contains("preforms-card")).toBe(false);
  });

  it("gives a radio group's fieldset a class of its own", async () => {
    const { el } = await render([new Radio({ key: "r", label: "R", options: ["a"] })]);

    expect(el.querySelector("fieldset.preforms-radio-group")).not.toBeNull();
  });

  it("marks each radio and checkbox option so a token can style the row", async () => {
    const { el } = await render([
      new Radio({ key: "r", label: "R", options: ["a", "b"] }),
      new CheckboxGroup({ key: "c", label: "C", options: ["x"] }),
    ]);

    expect(el.querySelectorAll("label.preforms-choice").length).toBe(3);
  });
});
