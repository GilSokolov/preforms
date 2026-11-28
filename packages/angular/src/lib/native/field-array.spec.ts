// @vitest-environment jsdom
import {
  ChangeDetectorRef,
  Component,
  provideZonelessChangeDetection,
  signal,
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
import { ArrayComponent } from "../core/fields/advanced/field-array/array.component";
import { inlineFieldArrayTemplate, stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// TEST-6: FieldArray add / remove / reorder through <preforms>, native renderer.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" [value]="value()" />`,
})
class HostComponent {
  fields: FormElement[] = [];
  value = signal<unknown>(undefined);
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

async function render(fields: FormElement[], value?: unknown) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  inlineFieldArrayTemplate();

  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.fields = fields;
  fixture.componentInstance.value.set(value);
  fixture.detectChanges();
  await settle(fixture);

  const el = fixture.nativeElement as HTMLElement;
  const click = async (selector: string, nth = 0) => {
    el.querySelectorAll<HTMLButtonElement>(selector)[nth].click();
    await settle(fixture);
  };
  const arrayCmp = () =>
    fixture.debugElement
      .query((d) => d.componentInstance instanceof ArrayComponent)
      .componentInstance as ArrayComponent;

  return {
    el,
    click,
    setValue: async (v: unknown) => {
      fixture.componentInstance.value.set(v);
      await settle(fixture);
    },
    reset: async () => {
      fixture.componentInstance.preforms.onReset();
      await settle(fixture);
    },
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
      arrayCmp().move(previousIndex, currentIndex);
      // A template event marks the view dirty; calling move() directly does not.
      fixture.debugElement
        .query((d) => d.componentInstance instanceof ArrayComponent)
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

  describe("disabled", () => {
    const disabledArray = () =>
      items({ disabled: true, value: [{ name: "a" }, { name: "b" }, { name: "c" }] });

    it("disables add, remove and every move button, and the row inputs", async () => {
      const { el, addButton, removeButtons } = await render([disabledArray()]);

      const buttons = Array.from(
        el.querySelectorAll<HTMLButtonElement>(
          ".preforms-array-add, .preforms-array-remove, .preforms-array-move-up, .preforms-array-move-down",
        ),
      );

      expect(addButton()!.disabled).toBe(true);
      expect(removeButtons()).toHaveLength(3);
      expect(buttons.length).toBe(1 + 3 * 3);
      expect(buttons.every((b) => b.disabled)).toBe(true);
      expect(
        Array.from(el.querySelectorAll<HTMLInputElement>(".preforms-array-item input")).every(
          (i) => i.disabled,
        ),
      ).toBe(true);
    });

    it("stays disabled when it starts empty", async () => {
      const { form, addButton } = await render([items({ disabled: true })]);

      expect(form().controls["items"].disabled).toBe(true);
      expect(addButton()!.disabled).toBe(true);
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

    describe("move buttons", () => {
      const up = (el: HTMLElement) =>
        Array.from(el.querySelectorAll<HTMLButtonElement>(".preforms-array-move-up"));
      const down = (el: HTMLElement) =>
        Array.from(el.querySelectorAll<HTMLButtonElement>(".preforms-array-move-down"));

      it("moves a row down and the form value follows", async () => {
        const { click, names, form } = await render([seeded()]);

        await click(".preforms-array-move-down", 0);

        expect(names()).toEqual(["b", "a", "c"]);
        expect(form().getRawValue()["items"]).toEqual([
          { name: "b" },
          { name: "a" },
          { name: "c" },
        ]);
      });

      it("moves a row up", async () => {
        const { click, names } = await render([seeded()]);

        await click(".preforms-array-move-up", 2);

        expect(names()).toEqual(["a", "c", "b"]);
      });

      it("disables up on the first row and down on the last", async () => {
        const { el } = await render([seeded()]);

        expect(up(el).map((b) => b.disabled)).toEqual([true, false, false]);
        expect(down(el).map((b) => b.disabled)).toEqual([false, false, true]);
      });

      it("labels each button with the row it moves", async () => {
        const { el } = await render([seeded()]);

        expect(down(el)[1].getAttribute("aria-label")).toBe("Move item 2 down");
        expect(up(el)[1].getAttribute("aria-label")).toBe("Move item 2 up");
      });

      it("keeps editing the right row after a button move", async () => {
        const { click, type, form } = await render([seeded()]);

        await click(".preforms-array-move-down", 0);
        await type(0, "B");

        expect(form().getRawValue()["items"]).toEqual([
          { name: "B" },
          { name: "a" },
          { name: "c" },
        ]);
      });
    });
  });

  // FLOW-9: the rows an array starts with.
  describe("default rows", () => {
    it("starts with defaultRows empty rows", async () => {
      const { rows, form } = await render([items({ defaultRows: 3 })]);
      expect(rows()).toBe(3);
      expect(form().getRawValue()["items"]).toHaveLength(3);
    });

    it("starts with minItems rows when defaultRows is not set", async () => {
      const { rows, form } = await render([items({ minItems: 2 })]);
      expect(rows()).toBe(2);
      expect(form().valid).toBe(true);
    });

    it("lets defaultRows override minItems", async () => {
      const { rows } = await render([items({ minItems: 1, defaultRows: 3 })]);
      expect(rows()).toBe(3);
    });

    it("caps the starting rows at maxItems", async () => {
      const { rows, addButton } = await render([items({ defaultRows: 5, maxItems: 2 })]);
      expect(rows()).toBe(2);
      expect(addButton()!.disabled).toBe(true);
    });

    it("only fills up to the count: an initial value with more rows is kept", async () => {
      const value = [{ name: "a" }, { name: "b" }, { name: "c" }];
      const { rows, names } = await render([items({ defaultRows: 2, value })]);
      expect(rows()).toBe(3);
      expect(names()).toEqual(["a", "b", "c"]);
    });

    it("fills the rest after an initial value with fewer rows", async () => {
      const { rows, names } = await render([items({ defaultRows: 3, value: [{ name: "a" }] })]);
      expect(rows()).toBe(3);
      expect(names()).toEqual(["a", "", ""]);
    });

    it("adds no rows by default", async () => {
      const { rows } = await render([items()]);
      expect(rows()).toBe(0);
    });
  });
  describe("restoring rows", () => {
    const abc = { items: [{ name: "a" }, { name: "b" }, { name: "c" }] };

    it("builds the rows of a [value] bound at start", async () => {
      const { rows, names, form } = await render([items()], abc);
      expect(rows()).toBe(3);
      expect(names()).toEqual(["a", "b", "c"]);
      expect(form().value).toEqual(abc);
    });

    it("builds the rows of a [value] that arrives later", async () => {
      const { rows, names, setValue } = await render([items()]);
      await setValue(abc);
      expect(rows()).toBe(3);
      expect(names()).toEqual(["a", "b", "c"]);
    });

    it("removes rows a smaller [value] does not have", async () => {
      const { rows, names, setValue } = await render([items()], abc);
      await setValue({ items: [{ name: "x" }] });
      expect(rows()).toBe(1);
      expect(names()).toEqual(["x"]);
    });

    it("clears the rows on an explicit empty array", async () => {
      const { rows, setValue } = await render([items()], abc);
      await setValue({ items: [] });
      expect(rows()).toBe(0);
    });

    it("leaves the rows alone when the key is missing", async () => {
      const { rows, setValue } = await render(
        [items(), new TextField({ key: "title", label: "Title" })],
        abc,
      );
      await setValue({ title: "t" });
      expect(rows()).toBe(3);
    });

    it("reset() removes added rows and restores removed ones", async () => {
      const { rows, names, add, remove, reset } = await render([items()], abc);
      await add();
      await reset();
      expect(rows()).toBe(3);
      await remove(0);
      await remove(0);
      await reset();
      expect(names()).toEqual(["a", "b", "c"]);
    });

    it("reset() returns to the seeded rows of the field", async () => {
      const { rows, names, add, reset } = await render([
        items({ value: [{ name: "s" }] }),
      ]);
      await add();
      await reset();
      expect(rows()).toBe(1);
      expect(names()).toEqual(["s"]);
    });

    it("rebuilds the rows of a nested array", async () => {
      const nested = new FieldArray({
        key: "groups",
        label: "Groups",
        addButton: true,
        fields: [
          new TextField({ key: "title", label: "Title" }),
          new FieldArray({
            key: "tags",
            label: "Tags",
            addButton: true,
            fields: [new TextField({ key: "tag", label: "Tag" })],
          }),
        ],
      });
      const value = {
        groups: [
          { title: "g1", tags: [{ tag: "x" }, { tag: "y" }] },
          { title: "g2", tags: [{ tag: "z" }] },
        ],
      };
      const { form, setValue } = await render([nested]);
      await setValue(value);
      expect(form().value).toEqual(value);
    });
  });
});
