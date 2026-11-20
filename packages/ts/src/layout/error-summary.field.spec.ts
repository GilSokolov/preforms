import { describe, expect, it } from "vitest";
import { ErrorSummary } from "./error-summary.field";

describe("ErrorSummary", () => {
  it("sets component to 'error-summary' and is decorative", () => {
    const field = new ErrorSummary();
    expect(field.component).toBe("error-summary");
    expect(field.kind).toBe("decorative");
  });

  it("takes the title as a plain string", () => {
    const field = new ErrorSummary("Please fix these");
    expect(field.title).toBe("Please fix these");
    expect(field.component).toBe("error-summary");
  });

  it("keeps the title and survives a JSON round trip", () => {
    const field = new ErrorSummary({ title: "Fix these" });
    expect(field.title).toBe("Fix these");
    expect(JSON.parse(JSON.stringify(field)).title).toBe("Fix these");
  });
});
