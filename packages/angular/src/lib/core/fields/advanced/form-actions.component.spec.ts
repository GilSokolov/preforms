// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { FieldButton, FormActions, FormElement, TextField } from "@preforms/ts";
import { InputFieldComponent } from "../../../native/fields/input-field.component";
import { FieldButtonComponent } from "../../../native/fields/field-button.component";
import { PreformsRegistry } from "../../registry";
import { PreformsEventService } from "../../services/preforms-event.service";
import { FormFactoryService } from "../../services/form-factory.service";
import { FormStateService } from "../../services/state.service";
import { FormValidationService } from "../../services/validation.service";
import { PreformsLoaderService } from "../../services/preforms-loader.service";
import { PreformsFieldGroupComponent } from "../base/preforms-field-group.component";
import { FormActionsComponent } from "./form-actions.component";

const groupStyles = readFileSync(
  resolve(__dirname, "../base/preforms-field-group.component.css"),
  "utf8",
);

const buttons = () => [
  new FieldButton({ type: "submit", label: "Save" }),
  new FieldButton({ type: "submit", label: "Cancel" }),
];

async function render(field: FormActions) {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      PreformsEventService,
      FormStateService,
      FormValidationService,
      FormFactoryService,
      {
        provide: PreformsLoaderService,
        useValue: {
          resolve: async (type: string) => ({
            component: { input: InputFieldComponent, button: FieldButtonComponent }[type],
          }),
        },
      },
    ],
  });
  TestBed.overrideComponent(PreformsFieldGroupComponent, {
    set: { styleUrl: undefined, styles: [groupStyles] },
  });
  const control = TestBed.inject(FormFactoryService).build(field.fields);
  const fixture = TestBed.createComponent(FormActionsComponent);
  fixture.componentInstance.field = field;
  fixture.componentInstance.control = control;
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  return { fixture, el, group: el.querySelector<HTMLElement>("preforms-group.preforms-form-actions")! };
}

describe("FormActions", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("is registered for 'form-actions' and unknown components still fail", async () => {
    const loaded = await PreformsRegistry.resolve("form-actions")!.loader();
    expect(loaded).toBe(FormActionsComponent);
    expect(PreformsRegistry.resolve("no-such-component")).toBeUndefined();
  });

  it("lays out at the inline end, wrapping, with a 20px gap", async () => {
    const { group } = await render(new FormActions(buttons()));
    const css = getComputedStyle(group);
    expect(css.display).toBe("flex");
    expect(css.justifyContent).toBe("flex-end");
    expect(css.flexWrap).toBe("wrap");
    expect(group.classList.contains("form-actions")).toBe(true);
  });

  it("ignores gap and position from the config", async () => {
    const field = new FormActions(buttons(), { gap: "1px", position: "start" });
    const { group } = await render(field);
    expect(group.style.gap).toBe("");
    expect(group.style.justifyContent).toBe("");
    expect(getComputedStyle(group).justifyContent).toBe("flex-end");
  });

  it("styles through --preforms-form-actions-gap only", () => {
    const css = readFileSync(resolve(__dirname, "form-actions.component.ts"), "utf8");
    expect(css).toContain("gap: var(--preforms-form-actions-gap, 20px)");
  });

  it("renders children in order, Save first as the default button", async () => {
    const { el } = await render(new FormActions(buttons()));
    const labels = Array.from(el.querySelectorAll("button"), (b) => b.textContent!.trim());
    expect(labels).toEqual(["Save", "Cancel"]);
    expect(el.querySelector('button[type="submit"]')!.textContent).toContain("Save");
  });

  it("is a group, labelled only when it has a label", async () => {
    const labelled = await render(new FormActions(buttons(), { label: "Form actions" }));
    expect(labelled.group.getAttribute("role")).toBe("group");
    expect(labelled.group.getAttribute("aria-label")).toBe("Form actions");
    TestBed.resetTestingModule();
    const plain = await render(new FormActions(buttons()));
    expect(plain.group.getAttribute("role")).toBe("group");
    expect(plain.group.hasAttribute("aria-label")).toBe(false);
  });

  it("adds no keys for buttons and keeps sibling keys at the root", () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), FormStateService, FormValidationService],
    });
    const fields: FormElement[] = [
      new TextField({ key: "name" }),
      new FormActions([...buttons(), new FieldButton({ type: "reset", label: "Clear" })]),
    ];
    const group = TestBed.inject(FormFactoryService).build(fields);
    expect(Object.keys(group.controls)).toEqual(["name"]);
    expect(Object.keys(group.value)).toEqual(["name"]);
  });
});
