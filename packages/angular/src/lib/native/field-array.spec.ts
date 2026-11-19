// @vitest-environment jsdom
import {
  ChangeDetectorRef,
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
import { FieldArray, FormElement, TextField } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { FieldArrayComponent } from "../core/fields/advanced/form-array/form-array.component";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-6: FieldArray add / remove / reorder through <preforms>, native renderer.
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

const items = (config: Partial<ConstructorParameters<typeof FieldArray>[0]> = {}) =>
  new FieldArray({
    key: "items",
    label: "Items",
    addButton: true,
    removeButton: true,
    fields: [new TextField({ key: "name", label: "Name" })],
    ...config,
  });

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(fields: FormElement[]) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const click = async (selector: string, nth = 0) => {
    el.querySelectorAll<HTMLButtonElement>(selector)[nth].click();
    await settle(fixture);
  };
  const arrayCmp = () =>
    fixture.debugElement
      .query((d) => d.componentInstance instanceof FieldArrayComponent)
      .componentInstance as FieldArrayComponent;

  return {
    el,
    form: () => fixture.componentInstance.preforms.form,
    rows: () => el.querySelectorAll(".preforms-array-item").length,
    names: () =>
      Array.from(el.querySelectorAll<HTMLInputElement>(".preforms-array-item input")).map(
        (i) => i.value,
      ),
    add: () => click(".preforms-array-add"),
    remove: (nth: number) => click(".preforms-array-remove", nth),
    addButton: () => el.querySelector<HTMLButtonElement>(".preforms-array-add"),
    removeButtons: () =>
      Array.from(el.querySelectorAll<HTMLButtonElement>(".preforms-array-remove")),
    type: async (nth: number, text: string) => {
      const input = el.querySelectorAll<HTMLInputElement>(".preforms-array-item input")[nth];
      input.value = text;
      input.dispatchEvent(new Event("input"));
      await settle(fixture);
    },
    drop: async (previousIndex: number, currentIndex: number) => {
      arrayCmp().drop({ previousIndex, currentIndex } as never);
      // In the app cdk fires this from a template event, which marks the view dirty.
      fixture.debugElement
        .query((d) => d.componentInstance instanceof FieldArrayComponent)
        .injector.get(ChangeDetectorRef)
        .markForCheck();
      await settle(fixture);
    },
  };
}

describe("FieldArray (native)", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });

  afterEach(() => TestBed.resetTestingModule());

  it("renders the seeded rows", async () => {
    const { rows, names } = await render([
      items({ value: [{ name: "a" }, { name: "b" }] }),
    ]);

    expect(rows()).toBe(2);
    expect(names()).toEqual(["a", "b"]);
  });

  describe("add", () => {
    it("appends an empty row and extends the form value", async () => {
      const { rows, add, form } = await render([items()]);

      await add();
      await add();

      expect(rows()).toBe(2);
      expect(form().value["items"]).toHaveLength(2);
    });

    it("keeps typed values per row", async () => {
      const { add, type, form } = await render([items()]);

      await add();
      await add();
      await type(0, "a");
      await type(1, "b");

      expect(form().value["items"]).toEqual([{ name: "a" }, { name: "b" }]);
    });

    it("stops at maxItems", async () => {
      const { add, addButton, rows } = await render([items({ maxItems: 2 })]);

      await add();
      expect(addButton()!.disabled).toBe(false);
      await add();

      expect(rows()).toBe(2);
      expect(addButton()!.disabled).toBe(true);
    });
  });

  describe("remove", () => {
    const seeded = () =>
      items({ value: [{ name: "a" }, { name: "b" }, { name: "c" }] });

    it("removes the chosen row and keeps the others in order", async () => {
      const { remove, names, form } = await render([seeded()]);

      await remove(1);

      expect(names()).toEqual(["a", "c"]);
      expect(form().value["items"]).toEqual([{ name: "a" }, { name: "c" }]);
    });

    it("keeps the rows consistent after removing the first row", async () => {
      const { remove, type, form } = await render([seeded()]);

      await remove(0);
      await type(0, "B");

      expect(form().value["items"]).toEqual([{ name: "B" }, { name: "c" }]);
    });

    it("stops at minItems", async () => {
      const { removeButtons } = await render([
        items({ minItems: 1, value: [{ name: "a" }] }),
      ]);

      expect(removeButtons().every((b) => b.disabled)).toBe(true);
    });

    it("can add again after removing", async () => {
      const { remove, add, rows, form } = await render([seeded()]);

      await remove(2);
      await add();

      expect(rows()).toBe(3);
      expect(form().value["items"]).toHaveLength(3);
    });
  });

  describe("reorder", () => {
    const seeded = () =>
      items({ value: [{ name: "a" }, { name: "b" }, { name: "c" }] });

    it("moves a row and the form value follows", async () => {
      const { drop, names, form } = await render([seeded()]);

      await drop(0, 2);

      expect(names()).toEqual(["b", "c", "a"]);
      expect(form().getRawValue()["items"]).toEqual([
        { name: "b" },
        { name: "c" },
        { name: "a" },
      ]);
    });

    it("keeps editing the right row after a move", async () => {
      const { drop, type, form } = await render([seeded()]);

      await drop(0, 2);
      await type(0, "B");

      expect(form().getRawValue()["items"]).toEqual([
        { name: "B" },
        { name: "c" },
        { name: "a" },
      ]);
    });
  });
});
