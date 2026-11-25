import { describe, expect, it } from "vitest";
import { canonicalComponent } from "./component-aliases";
import { Caption, Divider, List, Spacer, Title, Link } from "../layout";

describe("canonicalComponent", () => {
  it("maps an old name to the current one and leaves current names alone", () => {
    expect(canonicalComponent("form-description")).toBe("caption");
    expect(canonicalComponent("caption")).toBe("caption");
    expect(canonicalComponent("form-grid")).toBe("form-grid");
  });

  it("agrees with what the layout classes set", () => {
    expect(new Caption("x").component).toBe(canonicalComponent("form-description"));
    expect(new Divider().component).toBe(canonicalComponent("form-divider"));
    expect(new Spacer().component).toBe(canonicalComponent("form-spacer"));
    expect(new Title("x").component).toBe(canonicalComponent("form-title"));
    expect(new List(["a"]).component).toBe(canonicalComponent("form-list"));
    expect(new Link({ href: "/", label: "x" } as never).component).toBe(canonicalComponent("form-link"));
  });
});
