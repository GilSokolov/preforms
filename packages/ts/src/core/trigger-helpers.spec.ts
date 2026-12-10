import { describe, expect, it } from "vitest";
import { fetchOptions, hideWhen } from "./trigger-helpers";

describe("fetchOptions", () => {
  it("fills the options on init", () => {
    expect(fetchOptions("/api/countries", { value: "code", label: "name" })).toEqual({
      on: "init",
      do: "fetch",
      fetchUrl: "/api/countries",
      mode: "patch",
      projection: { target: "options", select: { value: "code", label: "name" } },
    });
  });

  it("fills the options when another field changes", () => {
    const trigger = fetchOptions("$value", {
      source: "country",
      from: "cities",
      value: "id",
      label: "name",
    });

    expect(trigger.on).toBe("change");
    expect(trigger.source).toBe("country");
    expect(trigger.projection?.source).toBe("cities");
  });

  it("takes another event", () => {
    const trigger = fetchOptions("/api?q=$value", { on: "input", value: "id", label: "name" });

    expect(trigger.on).toBe("input");
    expect(trigger).not.toHaveProperty("source");
  });
});

describe("hideWhen", () => {
  it("hides when the expression passes and shows when it does not", () => {
    expect(hideWhen("country !== 'US'", "country")).toEqual({
      on: "change",
      source: "country",
      do: "update",
      condition: { when: "country !== 'US'" },
      state: { hidden: true },
      else: { hidden: false },
    });
  });

  it("listens to several fields and events", () => {
    const trigger = hideWhen("!move", ["pokemon", "move"], ["select", "change"]);

    expect(trigger.source).toEqual(["pokemon", "move"]);
    expect(trigger.on).toEqual(["select", "change"]);
  });
});
