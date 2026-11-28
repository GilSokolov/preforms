import { describe, expect, it } from "vitest";
import { EVENT_METADATA } from "./base-events";
import { FormEvent } from "./form-event.decorator";

class Host {
  @FormEvent("become_dirty")
  old() {}

  @FormEvent("becomeDirty")
  current() {}
}

describe("FormEvent", () => {
  it("treats an old snake_case event name as the current one", () => {
    const meta = (Host.prototype as never as Record<symbol, Map<string, string[]>>)[EVENT_METADATA];
    expect(meta.get("old")).toEqual(["form:becomeDirty"]);
    expect(meta.get("current")).toEqual(["form:becomeDirty"]);
  });
});
