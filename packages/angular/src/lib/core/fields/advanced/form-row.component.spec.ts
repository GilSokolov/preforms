// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, FormGroup } from "@angular/forms";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { FieldButton, FormRow, TextField, Select } from "@preforms/ts";
import { InputComponent } from "../../../native/fields/input.component";
import { SelectComponent } from "../../../native/fields/select.component";
import { ButtonComponent } from "../../../native/fields/button.component";
import { MatInputComponent } from "../../../material/fields/input.component";
import { MatSelectComponent as MatSelect } from "../../../material/fields/select.component";
import { PreformsEventService } from "../../services/preforms-event.service";
import { PreformsLoaderService } from "../../services/preforms-loader.service";
import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FormRowComponent } from "./form-row.component";

const rowStyles = readFileSync(
  resolve(__dirname, "../base/preforms-field-group.component.css"),
  "utf8",
);

async function render(field: FormRow, material = false, row = true) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      PreformsEventService,
      {
        provide: PreformsLoaderService,
        useValue: {
          resolve: async (type: string) => ({
            component: {
              input: material ? MatInputComponent : InputComponent,
              select: material ? MatSelect : SelectComponent,
              button: ButtonComponent,
            }[type],
          }),
        },
      },
    ],
  });
  // Vitest does not load Angular external component resources.
  TestBed.overrideComponent(PreformsFieldGroupComponent, {
    set: { styleUrl: undefined, styles: [rowStyles] },
  });
  const control = new FormGroup(
    Object.fromEntries(
      field.fields.filter((f) => f.key).map((f) => [f.key!, new FormControl("")]),
    ),
  );
  if (row) {
    const fixture = TestBed.createComponent(FormRowComponent);
    fixture.componentInstance.field = field;
    fixture.componentInstance.control = control;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }
  const fixture = TestBed.createComponent(PreformsFieldGroupComponent);
  fixture.componentInstance.fields = field.fields;
  fixture.componentInstance.control = control;
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe("FormRow layout", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  for (const material of [false, true]) {
    it(`${material ? "Material" : "native"}: sizes the actual wrappers around loaded controls`, async () => {
      const { el } = await render(
        new FormRow([
          new Select({ key: "method", options: [] }),
          new TextField({ key: "url", className: "url-field" }),
          new FieldButton({ type: "button", label: "Reset" }),
        ]),
        material,
      );
      const items = el.querySelectorAll(".preforms-row-layout > div");
      expect(Array.from(items, (item) => item.getAttribute("data-preforms-row-size")))
        .toEqual(["select", "grow", "compact"]);
      expect(items[0].querySelector(material ? "mat-select" : "select")).not.toBeNull();
      expect(items[1].querySelector("input")).not.toBeNull();
      expect(items[1].classList.contains("url-field")).toBe(false); // the class styles the field, not the cell
      expect(items[1].querySelector(".url-field")).not.toBeNull();
      expect(items[1].getAttribute("data-preforms-field")).toBe("url"); // the cell has its own hook
      expect(items[2].querySelector("button")?.textContent).toContain("Reset");
    });
  }

  it("preserves alignment, gap, and configurable select sizing", async () => {
    const { el } = await render(new FormRow([new TextField({ key: "name" })], {
      position: "end",
      gap: "12px",
      style: { "--preforms-row-select-flex": "0 1 9rem" },
    }));
    const group = el.querySelector<HTMLElement>("preforms-field-group")!;
    expect(group.style.justifyContent).toBe("end");
    expect(group.style.gap).toBe("12px");
    expect(group.style.getPropertyValue("--preforms-row-select-flex")).toBe("0 1 9rem");
  });

  it("keeps hidden fields out of layout when visibility changes", async () => {
    const input = new TextField({ key: "name", hidden: true });
    const { fixture, el } = await render(new FormRow([input]));
    const item = el.querySelector<HTMLElement>(".preforms-row-item")!;
    expect(item.hidden).toBe(true);
    input.hidden = false;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(item.hidden).toBe(false);
  });

  for (const row of [true, false]) {
    it(`${row ? "row" : "ordinary"} group: hidden cell stays display:none when the app sets display`, async () => {
      const appStyle = document.createElement("style");
      appStyle.textContent = "preforms-field-group > div { display: flex; }";
      document.head.appendChild(appStyle);
      try {
        const { el } = await render(
          new FormRow([new TextField({ key: "name", hidden: true })]),
          false,
          row,
        );
        const item = el.querySelector<HTMLElement>("div[hidden]")!;
        expect(item.hidden).toBe(true);
        expect(getComputedStyle(item).display).toBe("none");
      } finally {
        appStyle.remove();
      }
    });
  }

  it("leaves ordinary groups without row sizing", async () => {
    const { el } = await render(new FormRow([new TextField({ key: "name" })]), false, false);
    expect(el.querySelector(".preforms-row-item")).toBeNull();
    expect(el.hasAttribute("data-preforms-row-size")).toBe(false);
    expect(el.querySelector("input")).not.toBeNull();
  });
});
