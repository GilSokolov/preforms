import { describe, expect, it, vi } from "vitest";
import { FieldEventData, FormFieldEventType } from "./events/field-event-data";
import { TriggerContext } from "./interfaces/trigger-context";
import { FormFieldTrigger, TriggerAction } from "./interfaces/triggers";
import { TriggerEngine } from "./trigger-engine";

// SAFE-6: placeholders are substituted into URLs, so values must be encoded.
function run(fetchUrl: string, value: unknown, values: object = {}) {
  const context = {
    values: vi.fn(() => values),
    fetch: vi.fn(),
    load: vi.fn(),
  } as unknown as TriggerContext;

  const trigger: FormFieldTrigger = {
    on: FormFieldEventType.CHANGE,
    do: TriggerAction.FETCH,
    fetchUrl,
  };
  const event = {
    type: FormFieldEventType.CHANGE,
    id: "f",
    name: "f",
    value,
  } as FieldEventData;

  new TriggerEngine(context).runFieldTriggers([trigger], event);
  return (context.fetch as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
}

describe("fetch URL placeholders", () => {
  describe("$value embedded in a URL is encoded as a component", () => {
    it.each([
      ["a/b?c", "/api/users/a%2Fb%3Fc"],
      ["a b&x=1", "/api/users/a%20b%26x%3D1"],
      ["../admin", "/api/users/..%2Fadmin"],
      ["100%", "/api/users/100%25"],
      ["é", "/api/users/%C3%A9"],
    ])("%s", (value, expected) => {
      expect(run("/api/users/$value", value)).toBe(expected);
    });

    it("keeps a query string intact around the value", () => {
      expect(run("/api/search?q=$value&page=1", "a&b=c")).toBe(
        "/api/search?q=a%26b%3Dc&page=1",
      );
    });

    it("replaces every occurrence, not just the first", () => {
      expect(run("/a/$value/b/$value", "x y")).toBe("/a/x%20y/b/x%20y");
    });

    it("does not treat the value as a replacement pattern", () => {
      // "$&" and "$'" are special in String.replace's replacement string
      expect(run("/api/$value", "$&")).toBe("/api/%24%26");
      expect(run("/api/$value/z", "$'")).toBe("/api/%24'/z");
    });

    it.each([
      [42, "/api/42"],
      [true, "/api/true"],
      [null, "/api/"],
      [undefined, "/api/"],
    ])("non-string value %s", (value, expected) => {
      expect(run("/api/$value", value)).toBe(expected);
    });
  });

  describe("{field} placeholders are encoded too", () => {
    it("encodes other fields' values", () => {
      expect(
        run("/calc?amount={amount}&side={side}", "x", {
          amount: "1&admin=true",
          side: "buy/sell",
        }),
      ).toBe("/calc?amount=1%26admin%3Dtrue&side=buy%2Fsell");
    });

    it("encodes nested paths and leaves unknown placeholders alone", () => {
      expect(run("/p/{player.name}/{nope}", "x", { player: { name: "a b" } })).toBe(
        "/p/a%20b/{nope}",
      );
    });
  });

  describe("a placeholder that is the whole URL is passed through", () => {
    it("$value alone (the value is already a URL)", () => {
      expect(run("$value", "https://pokeapi.co/api/v2/type/3/?a=1")).toBe(
        "https://pokeapi.co/api/v2/type/3/?a=1",
      );
    });

    it("{field} alone", () => {
      expect(run("{typeUrl}", "x", { typeUrl: "https://pokeapi.co/api/v2/type/3/" })).toBe(
        "https://pokeapi.co/api/v2/type/3/",
      );
    });
  });

  describe("substituted text is never re-expanded", () => {
    const values = { amount: "SECRET", note: "$value" };

    it("a typed {field} is not expanded (embedded)", () => {
      const url = run("/api/$value", "{amount}", values);

      expect(url).not.toContain("SECRET");
      expect(url).toBe("/api/%7Bamount%7D");
    });

    it("a typed {field} is not expanded (whole URL)", () => {
      expect(run("$value", "{amount}", values)).toBe("{amount}");
    });

    it("a field value of $value is not expanded with the event value", () => {
      expect(run("/api/{note}", "typed", values)).toBe("/api/%24value");
    });
  });

  it("static URLs are untouched", () => {
    expect(run("/api/items?sort=name&dir=asc", "x")).toBe("/api/items?sort=name&dir=asc");
  });
});

describe("LOAD trigger URLs", () => {
  function loadTwice(url: string, first: unknown, second: unknown) {
    const load = vi.fn();
    const context = { values: vi.fn(() => ({})), load } as unknown as TriggerContext;
    const trigger = {
      on: FormFieldEventType.CHANGE,
      do: TriggerAction.LOAD,
      protocol: "http",
      url,
    } as FormFieldTrigger;
    const engine = new TriggerEngine(context);
    const event = (value: unknown) =>
      ({ type: FormFieldEventType.CHANGE, id: "f", name: "f", value }) as FieldEventData;

    engine.runFieldTriggers([trigger], event(first));
    engine.runFieldTriggers([trigger], event(second));

    return { trigger: trigger as { url: string }, urls: load.mock.calls.map((c) => c[0].url) };
  }

  it("uses each event's value, not the first one it ever saw", () => {
    expect(loadTwice("/api/users/$value", "one", "two").urls).toEqual([
      "/api/users/one",
      "/api/users/two",
    ]);
  });

  it("does not write the substituted URL back onto the trigger", () => {
    expect(loadTwice("/api/users/$value", "one", "two").trigger.url).toBe(
      "/api/users/$value",
    );
  });

  it("encodes the value, like FETCH does", () => {
    expect(loadTwice("/api/users/$value", "a/b", "c d").urls).toEqual([
      "/api/users/a%2Fb",
      "/api/users/c%20d",
    ]);
  });
});
