// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { Preforms } from "@preforms/angular/core";
import { FormFieldEventType, TextField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// `focused` on a field: mirrors real focus, and setting it moves focus.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [fields]="fields" />`,
})
class HostComponent {
  @ViewChild(Preforms) preforms!: Preforms;
  fields = [
    new TextField({ key: "a", label: "A" }),
    new TextField({ key: "b", label: "B" }),
    new TextField({
      key: "c",
      label: "C",
      triggers: [
        {
          on: FormFieldEventType.CHANGE,
          do: TriggerAction.UPDATE,
          target: "a",
          state: { focused: true },
        },
      ],
    }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(mutate?: (host: HostComponent) => void) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  mutate?.(fixture.componentInstance);
  document.body.appendChild(fixture.nativeElement);
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const host = fixture.componentInstance;
  const service = () => (host.preforms as any).formService;
  const input = (name: string) => el.querySelector<HTMLInputElement>(`input[name="${name}"]`)!;
  return {
    host,
    input,
    active: () => (document.activeElement as HTMLElement | null)?.getAttribute("name"),
    update: async (id: string, state: { focused: boolean }) => {
      service().update(id, state);
      await settle(fixture);
    },
    settle: () => settle(fixture),
    // The form renders its own copies of the fields, so read them from its registry.
    field: (key: string) => service().stateService.get(key).field as { focused?: boolean },
  };
}

describe("field `focused`", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.innerHTML = "";
  });

  it("is true while the field has focus and false when it loses it", async () => {
    const f = await render();
    f.input("a").focus();
    expect(f.field("a").focused).toBe(true);
    f.input("b").focus();
    expect(f.field("a").focused).toBe(false);
    expect(f.field("b").focused).toBe(true);
  });

  it("update({ focused: true }) moves focus to that field", async () => {
    const f = await render();
    await f.update("b", { focused: true });
    expect(f.active()).toBe("b");
  });

  it("update({ focused: false }) takes focus away", async () => {
    const f = await render();
    f.input("a").focus();
    await f.update("a", { focused: false });
    expect(f.active()).not.toBe("a");
  });

  it("focused: true in the config focuses the field when the form renders", async () => {
    const f = await render((h) => (h.fields[1] = new TextField({ key: "b", label: "B", focused: true })));
    expect(f.active()).toBe("b");
  });

  it("an update trigger can move focus, so a server-built form can do it from data", async () => {
    const f = await render();
    f.input("c").value = "x";
    f.input("c").dispatchEvent(new Event("change", { bubbles: true }));
    await f.settle();
    expect(f.active()).toBe("a");
  });

  it("a field that never mentions `focused` is left alone", async () => {
    const f = await render();
    f.input("a").focus();
    await f.settle();
    expect(f.active()).toBe("a");
  });
});
