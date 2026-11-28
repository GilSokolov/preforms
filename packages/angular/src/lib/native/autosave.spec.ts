// @vitest-environment jsdom
import { Component, provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { Preforms, type PreformsSubmitEvent } from "@preforms/angular/core";
import { FieldEventType, TextField, TriggerAction } from "@preforms/ts";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// FLOW-6: autosave is a change trigger that submits without validating.
@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms
    [fields]="fields"
    (submitted)="events.push($event)"
    (submittedData)="data.push($event)"
  />`,
})
class HostComponent {
  skip = true;
  events: PreformsSubmitEvent[] = [];
  data: unknown[] = [];
  fields = [
    new TextField({
      key: "title",
      label: "Title",
      required: true,
      triggers: [{ on: FieldEventType.CHANGE, do: TriggerAction.SUBMIT, skipValidation: true }],
    }),
    new TextField({ key: "note", label: "Note", required: true }),
  ];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

async function render(skipValidation: boolean) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  const host = fixture.componentInstance;
  (host.fields[0].triggers![0] as { skipValidation?: boolean }).skipValidation = skipValidation;
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const change = async (text: string) => {
    const input = el.querySelector("input") as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    await settle(fixture);
  };
  return { host, el, change };
}

describe("submit trigger with skipValidation", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  afterEach(() => TestBed.resetTestingModule());

  it("submits an invalid form and shows no errors", async () => {
    const { host, el, change } = await render(true);
    await change("Draft");
    expect(host.data).toEqual([{ title: "Draft", note: null }]);
    expect(el.querySelector(".preforms-field-error")).toBeNull();
  });

  it("marks the submitted event as not validated", async () => {
    const { host, change } = await render(true);
    await change("Draft");
    expect(host.events).toHaveLength(1);
    expect(host.events[0].validated).toBe(false);
  });

  it("does not let the source field's own name overwrite its value", async () => {
    const { host, change } = await render(true);
    await change("Draft");
    expect((host.data[0] as { title: unknown }).title).toBe("Draft");
  });

  it("still validates without skipValidation: an invalid form does not submit", async () => {
    const { host, change } = await render(false);
    await change("Draft");
    expect(host.data).toEqual([]);
  });
});
