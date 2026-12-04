// @vitest-environment jsdom
import {
  Component,
  provideZonelessChangeDetection,
  ViewChild,
} from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import {
  FormElement,
  OutputField,
  Reset,
  Submit,
  TextField,
} from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// <preforms> end to end with the native renderer: render, type, validate, submit.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" (submittedData)="submissions.push($event)" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  submissions: unknown[] = [];
  @ViewChild(Preforms) preforms!: Preforms;
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    el,
    host: fixture.componentInstance,
    input: (id: string) => el.querySelector<HTMLInputElement>(`input[name="${id}"]`)!,
    errors: () =>
      Array.from(el.querySelectorAll(".preforms-field-error")).map((e) =>
        e.textContent?.trim(),
      ),
    type: async (id: string, text: string) => {
      const input = el.querySelector<HTMLInputElement>(`input[name="${id}"]`)!;
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await settle(fixture);
    },
    blur: async (id: string) => {
      el.querySelector<HTMLInputElement>(`input[name="${id}"]`)!.dispatchEvent(
        new Event("blur"),
      );
      await settle(fixture);
    },
    output: () => el.querySelector("output")?.textContent?.trim(),
    submit: async () => {
      el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await settle(fixture);
    },
  };
}

// <preforms-field> resolves its component in an async ngOnInit.
async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  await new Promise((r) => setTimeout(r, 0));
  await fixture.whenStable();
  fixture.detectChanges();
}

describe("<preforms> (native)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  // TEST-1
  it("renders a TextField with its label", async () => {
    const { el, input } = await render([
      new TextField({ key: "name", label: "Full name" }),
    ]);

    expect(input("name")).toBeTruthy();
    expect(el.querySelector("label")?.textContent?.trim()).toBe("Full name");
    expect(el.querySelector("label")?.getAttribute("for")).toBe(input("name").id);
  });

  // TEST-2
  it("updates the form value as the user types", async () => {
    const { host, type } = await render([new TextField({ key: "name" })]);

    await type("name", "Ann");

    expect(host.preforms.form.value).toEqual({ name: "Ann" });
  });

  // TEST-3
  describe("required", () => {
    const fields = () => [
      new TextField({ key: "name", label: "Name", required: true }),
    ];

    it("shows no error until the field is touched", async () => {
      const { errors } = await render(fields());

      expect(errors()).toEqual([]);
    });

    it("shows an error after blur, and clears it once filled", async () => {
      const { errors, blur, type } = await render(fields());

      await blur("name");
      expect(errors()).toHaveLength(1);
      expect(errors()[0]).toMatch(/^Name/);

      await type("name", "Ann");
      expect(errors()).toEqual([]);
    });
  });

  // TEST-4
  describe("submit", () => {
    const fields = () => [
      new TextField({ key: "name", label: "Name", required: true }),
      new Submit("Save"),
    ];

    it("does not emit while the form is invalid, and reveals the errors", async () => {
      const { host, submit, errors } = await render(fields());

      await submit();

      expect(host.submissions).toEqual([]);
      expect(errors()).toHaveLength(1);
    });

    it("emits the value once the form is valid", async () => {
      const { host, submit, type } = await render(fields());

      await type("name", "Ann");
      await submit();

      expect(host.submissions).toEqual([{ name: "Ann" }]);
    });

    it("emits once per submit", async () => {
      const { host, submit, type } = await render(fields());

      await type("name", "Ann");
      await submit();
      await submit();

      expect(host.submissions).toHaveLength(2);
    });
  });

  // TEST-5
  describe("reset", () => {
    const fields = () => [
      new TextField({ key: "name", label: "Name", required: true, value: "Ann" }),
      new TextField({ key: "note" }),
      new Reset(),
    ];
    const reset = async (
      el: HTMLElement,
      fixture: { detectChanges(): void; whenStable(): Promise<unknown> },
    ) => {
      el.querySelector<HTMLButtonElement>('button[type="reset"]')!.click();
      await settle(fixture);
    };

    it("restores edited values to their initial values", async () => {
      const { el, fixture, host, input, type } = await render(fields());

      const initial = { ...host.preforms.form.value };
      expect(initial.name).toBe("Ann");

      await type("name", "Bob");
      await type("note", "hello");
      expect(host.preforms.form.value).toEqual({ name: "Bob", note: "hello" });

      await reset(el, fixture);

      expect(host.preforms.form.value.name).toBe("Ann");
      expect(host.preforms.form.value.note || "").toBe("");
      expect(input("name").value).toBe("Ann");
      expect(input("note").value).toBe("");
    });

    it("clears validation errors", async () => {
      const { el, fixture, errors, type, blur } = await render(fields());

      await type("name", "");
      await blur("name");
      expect(errors()).toHaveLength(1);

      await reset(el, fixture);

      expect(errors()).toEqual([]);
    });
  });
  // TEST-7
  describe("OutputField", () => {
    const fields = () => [
      new TextField({ key: "a", value: "2" }),
      new TextField({ key: "b", value: "3" }),
      new TextField({ key: "unrelated" }),
      new OutputField({ key: "sum", for: ["a", "b"], calculation: "Number(a) + Number(b)" }),
    ];

    it("calculates from the initial values", async () => {
      const { output } = await render(fields());

      expect(output()).toBe("5");
    });

    it("recalculates when a dependency changes", async () => {
      const { output, type } = await render(fields());

      await type("a", "10");
      expect(output()).toBe("13");

      await type("b", "1");
      expect(output()).toBe("11");
    });

    // API-5
    it("recalculates a function calculation when a dependency changes", async () => {
      const { output, type } = await render([
        new TextField({ key: "a", value: "2" }),
        new TextField({ key: "b", value: "3" }),
        new OutputField({ key: "sum", for: ["a", "b"], calculation: (v) => Number(v.a) + Number(v.b) }),
      ]);
      expect(output()).toBe("5");

      await type("a", "10");
      expect(output()).toBe("13");
    });

    it("does not recalculate for a field it does not depend on", async () => {
      const { output, type, host } = await render(fields());

      await type("unrelated", "x");

      expect(output()).toBe("5");
      expect(host.preforms.form.value["sum"]).toBe(5);
    });

    it("stores the result in the form value", async () => {
      const { host, type } = await render(fields());

      await type("a", "7");

      expect(host.preforms.form.value["sum"]).toBe(10);
    });
  });
});
