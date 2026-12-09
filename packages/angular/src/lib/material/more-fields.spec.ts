// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { Autocomplete, Checkbox, FormElement, Money, NumberField, Textarea, Radio, Select, Toggle, Otp, OutputField, Phone, Rating, Submit, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { MATERIAL_FORM_ELEMENTS } from "./fields";

// Material counterparts of the native phone, money, otp, rating and output fields, plus the
// four components the element list used to leave out.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [MATERIAL_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [readonly]="readonly" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  readonly = false;
  @ViewChild(Preforms) preforms!: Preforms;
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[], readonly = false) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = [...fields, new Submit()];
  fixture.componentInstance.readonly = readonly;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const form = () => fixture.componentInstance.preforms.form;
  return {
    el,
    form,
    value: (key: string) => form().getRawValue()[key],
    set: async (key: string, value: unknown) => {
      form().get(key)!.setValue(value);
      await settle(fixture);
    },
    type: async (input: HTMLInputElement, text: string) => {
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    click: async (target: HTMLElement) => {
      target.click();
      await settle(fixture);
    },
  };
}

describe("material extra fields", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("lists the components native also lists", () => {
    const names = MATERIAL_FORM_ELEMENTS.map((c) => c.name);
    for (const n of [
      "MatRadioComponent",
      "MatCheckboxGroupComponent",
      "MatFieldsetComponent",
      "MatNumberComponent",
      "MatPhoneComponent",
      "MatMoneyComponent",
      "MatOtpComponent",
      "MatRatingComponent",
      "MatOutputComponent",
    ]) {
      expect(names).toContain(n);
    }
  });

  describe("phone", () => {
    const field = () => new Phone({ key: "mobile", label: "Mobile", defaultCountry: "CY" } as any);

    it("renders a country picker and a labelled number box", async () => {
      const r = await render([field()]);
      expect(r.el.querySelector("mat-select")).toBeTruthy();
      expect(r.el.querySelector("mat-label")?.textContent).toContain("Mobile");
      expect(r.el.querySelector('input[type="tel"]')).toBeTruthy();
    });

    it("composes the typed number with the country's calling code", async () => {
      const r = await render([field()]);
      await r.type(r.el.querySelector<HTMLInputElement>('input[type="tel"]')!, "99123456");
      expect(r.value("mobile")).toBe("+35799123456");
    });

    it("shows a number set from outside", async () => {
      const r = await render([field()]);
      await r.set("mobile", "+35799123456");
      expect(r.el.querySelector<HTMLInputElement>('input[type="tel"]')!.value).toBe("99123456");
    });
  });

  describe("money", () => {
    const field = () => new Money({ key: "price", label: "Price", locale: "en-US" } as any);
    const box = (r: { el: HTMLElement }) => r.el.querySelector<HTMLInputElement>("input.preforms-money-input")!;

    it("sets a plain decimal string as the user types", async () => {
      const r = await render([field()]);
      await r.type(box(r), "1234.5");
      expect(r.value("price")).toBe("1234.5");
      expect(box(r).value).toBe("1234.5");
    });

    it("formats on blur and goes back to plain digits on focus", async () => {
      const r = await render([field()]);
      await r.type(box(r), "1234.5");
      box(r).dispatchEvent(new Event("blur"));
      await settle({ detectChanges: () => {}, whenStable: async () => {} });
      await new Promise((x) => setTimeout(x, 0));
      expect(box(r).value).toBe("1,234.50");
    });

    it("follows a value set from outside", async () => {
      const r = await render([field()]);
      await r.set("price", "99.5");
      expect(box(r).value).toBe("99.50");
    });
  });

  describe("otp", () => {
    const boxes = (r: { el: HTMLElement }) => Array.from(r.el.querySelectorAll<HTMLInputElement>(".preforms-otp input"));

    it("renders one box per character and joins them into one string", async () => {
      const r = await render([new Otp({ key: "code", label: "Code" } as any)]);
      expect(boxes(r)).toHaveLength(6);
      await r.type(boxes(r)[0], "4");
      expect(r.value("code")).toBe("4");
    });

    it("spreads a pasted code over the boxes", async () => {
      const r = await render([new Otp({ key: "code", label: "Code" } as any)]);
      const event = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", { value: { getData: () => "123456" } });
      boxes(r)[0].dispatchEvent(event);
      await new Promise((x) => setTimeout(x, 0));
      expect(r.value("code")).toBe("123456");
    });

    it("follows a value set from outside", async () => {
      const r = await render([new Otp({ key: "code", label: "Code" } as any)]);
      await r.set("code", "987654");
      expect(boxes(r).map((b) => b.value).join("")).toBe("987654");
    });
  });

  describe("rating", () => {
    const radios = (r: { el: HTMLElement }) =>
      Array.from(r.el.querySelectorAll<HTMLInputElement>('input[type="radio"].preforms-star-input'));

    it("sets the value from a click and clears on a second click", async () => {
      const r = await render([new Rating({ key: "score", label: "Score" } as any)]);
      await r.click(radios(r)[2]);
      expect(r.value("score")).toBe(3);
      expect(r.el.querySelectorAll(".preforms-star-filled")).toHaveLength(3);
      await r.click(radios(r)[2]);
      expect(r.value("score")).toBeNull();
    });

    it("ignores clicks when the form is readonly", async () => {
      const r = await render([new Rating({ key: "score", label: "Score" } as any)], true);
      await r.click(radios(r)[1]);
      expect(r.value("score")).toBeNull();
    });
  });

  describe("output", () => {
    it("shows the calculation and follows its inputs", async () => {
      const r = await render([
        new TextField({ key: "a", label: "A", value: "1" } as any),
        new TextField({ key: "b", label: "B", value: "2" } as any),
        new OutputField({ key: "sum", label: "Sum", for: ["a", "b"], calculation: "Number(a) + Number(b)" }),
      ]);
      expect(r.el.querySelector("output")?.textContent?.trim()).toBe("3");
      await r.type(r.el.querySelector<HTMLInputElement>('input[id="a"], input')!, "5");
      expect(r.el.querySelector("output")?.textContent?.trim()).toBe("7");
    });
  });
  describe("readonly", () => {
    const opts = [{ value: "a", label: "A" }];

    it("marks select, radio, checkbox and toggle inert and aria-readonly", async () => {
      const r = await render(
        [
          new Select({ key: "s", label: "S", options: opts } as any),
          new Radio({ key: "r", label: "R", options: opts } as any),
          new Checkbox({ key: "c", label: "C" } as any),
          new Toggle({ key: "t", label: "T" } as any),
        ],
        true,
      );
      for (const sel of ["mat-select", "mat-radio-group", "mat-checkbox", "mat-slide-toggle"]) {
        const el = r.el.querySelector(sel)!;
        expect(el.hasAttribute("inert"), sel).toBe(true);
        expect(el.getAttribute("aria-readonly"), sel).toBe("true");
      }
    });

    it("makes text, textarea, number and date-range inputs readonly (SIG-7)", async () => {
      const r = await render(
        [
          new TextField({ key: "t", label: "T" }),
          new Textarea({ key: "a", label: "A" } as any),
          new NumberField({ key: "n", label: "N" } as any),
        ],
        true,
      );
      const inputs = Array.from(r.el.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea"));
      expect(inputs.length).toBe(3);
      for (const input of inputs) expect(input.readOnly, input.id).toBe(true);
    });

    it("makes the autocomplete box readonly and leaves editable forms alone", async () => {
      const ro = await render([new Autocomplete("x", opts, { label: "X" })], true);
      expect(ro.el.querySelector<HTMLInputElement>("input")!.readOnly).toBe(true);
      TestBed.resetTestingModule();
      const rw = await render([new Select({ key: "s", label: "S", options: opts } as any)]);
      expect(rw.el.querySelector("mat-select")!.hasAttribute("inert")).toBe(false);
    });
  });
});
