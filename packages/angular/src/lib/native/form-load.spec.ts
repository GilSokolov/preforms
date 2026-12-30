// @vitest-environment jsdom
import { Component, Injectable, provideZonelessChangeDetection, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { LoadAdapter, Preforms, providePreformsLoadAdapter } from "@preforms/angular/core";
import {
  BaseTrigger,
  FieldEventType,
  FormSchema,
  InputField,
  NumberField,
  Submit,
  TextField,
  TriggerAction,
} from "@preforms/ts";
import { Observable, Subject } from "rxjs";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { stripExternalStyles } from "../testing-utils";
import { NATIVE_FORM_ELEMENTS } from "./fields";

// A form-level websocket `load`: one subscription, whose messages fill fields by key.
let ticks: Subject<unknown>;
let subscriptions: number;
let teardowns: number;

@Injectable()
class SocketStubAdapter implements LoadAdapter {
  protocol = "websocket";
  execute() {
    return new Observable((observer) => {
      subscriptions++;
      const sub = ticks.subscribe(observer);
      return () => {
        teardowns++;
        sub.unsubscribe();
      };
    });
  }
}

@Component({
  selector: "app-host",
  imports: [Preforms],
  providers: [NATIVE_FORM_ELEMENTS],
  template: `<preforms [schema]="schema()" (submittedData)="submitted.push($event)" />`,
})
class HostComponent {
  schema = signal<FormSchema>(new FormSchema({ fields: [] }));
  submitted: unknown[] = [];
}

async function settle(fixture: { detectChanges(): void; whenStable(): Promise<unknown> }) {
  for (let i = 0; i < 3; i++) {
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    fixture.detectChanges();
  }
}

const socket = (extra: object = {}) =>
  ({
    on: FieldEventType.INIT,
    do: TriggerAction.LOAD,
    protocol: "websocket",
    url: "wss://quotes.example.com/EURUSD",
    mode: "values",
    ...extra,
  }) as unknown as BaseTrigger;

const quoteSchema = (triggers: BaseTrigger[]) =>
  new FormSchema({
    fields: [
      new NumberField({ key: "bid", label: "Bid", readonly: true }),
      new NumberField({ key: "ask", label: "Ask", readonly: true }),
      new InputField({ type: "hidden", key: "id" }),
      new TextField({ key: "note", label: "Note" }),
      new Submit("Buy"),
    ],
    triggers,
  });

async function render(triggers: BaseTrigger[]) {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), providePreformsLoadAdapter(SocketStubAdapter)],
  });
  stripExternalStyles();
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.schema.set(quoteSchema(triggers));
  fixture.detectChanges();
  await settle(fixture);
  const el = fixture.nativeElement as HTMLElement;
  const input = (name: string) => el.querySelector(`input[name="${name}"]`) as HTMLInputElement;
  return {
    host: fixture.componentInstance,
    fixture,
    input,
    tick: async (message: unknown) => {
      ticks.next(message);
      await settle(fixture);
    },
    submit: async () => {
      (el.querySelector("button[type=submit]") as HTMLButtonElement).click();
      await settle(fixture);
    },
    settle: () => settle(fixture),
  };
}

describe("form-level load", () => {
  beforeAll(() => {
    TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
  });
  beforeEach(() => {
    ticks = new Subject();
    subscriptions = 0;
    teardowns = 0;
  });
  afterEach(() => TestBed.resetTestingModule());

  it("runs once on init, however many fields the form has", async () => {
    await render([socket()]);
    expect(subscriptions).toBe(1);
  });

  it("still runs per field when a source is named", async () => {
    await render([socket({ source: ["bid", "ask"] })]);
    expect(subscriptions).toBe(2);
  });

  it("fills the fields a message names, ignores the rest, and submits them", async () => {
    const { input, tick, submit, host } = await render([socket()]);
    await tick({ bid: 1.1, ask: 1.2, time: 1000, id: "t1" });

    expect(input("bid").value).toBe("1.1");
    expect(input("ask").value).toBe("1.2");
    expect(input("bid").readOnly).toBe(true);

    await tick({ bid: 1.3, ask: 1.4, time: 1001, id: "t2" });
    await submit();

    expect(host.submitted).toEqual([expect.objectContaining({ bid: 1.3, ask: 1.4, id: "t2" })]);
    expect(host.submitted[0]).not.toHaveProperty("time");
  });

  it("leaves what the user typed, and fields a message does not name", async () => {
    const { input, tick } = await render([socket()]);
    input("note").value = "mine";
    input("note").dispatchEvent(new Event("input", { bubbles: true }));
    await tick({ bid: 2 });

    expect(input("note").value).toBe("mine");
    expect(input("ask").value).toBe("");
  });

  it("applies transform before matching keys", async () => {
    const { tick, submit, host } = await render([
      socket({ transform: { bid: "b", id: "tickId" } }),
    ]);
    await tick({ b: 5, tickId: "t9" });
    await submit();

    expect(host.submitted).toEqual([expect.objectContaining({ bid: 5, id: "t9" })]);
  });

  it("closes the old subscription when the schema changes", async () => {
    const { host, fixture, settle } = await render([socket()]);
    host.schema.set(quoteSchema([socket()]));
    fixture.detectChanges();
    await settle();

    expect(subscriptions).toBe(2);
    expect(teardowns).toBe(1);
  });
});
