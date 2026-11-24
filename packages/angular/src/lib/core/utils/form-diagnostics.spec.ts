import { afterEach, describe, expect, it, vi } from "vitest";
import { reportFormIssues } from "./form-diagnostics";

// AIVAL-4: what `<preforms>` logs in development when validateForm finds something.
const broken = {
  fields: [
    {
      component: "input",
      id: "a",
      key: "a",
      triggers: [{ on: "change", do: "update", target: "ghost", state: {} }],
    },
  ],
};
const warningOnly = { fields: [{ component: "select", id: "s", key: "s", options: [] }] };

describe("reportFormIssues", () => {
  afterEach(() => vi.restoreAllMocks());

  const spy = () => ({
    error: vi.spyOn(console, "error").mockImplementation(() => {}),
    warn: vi.spyOn(console, "warn").mockImplementation(() => {}),
  });

  it("logs one console.error with every issue's path, code, message and fix when one is an error", () => {
    const log = spy();
    reportFormIssues(broken, [], new Set());
    expect(log.warn).not.toHaveBeenCalled();
    expect(log.error).toHaveBeenCalledTimes(1);
    const message = String(log.error.mock.calls[0]![0]);
    expect(message).toContain("1 problem in this form");
    expect(message).toContain("fields[0].triggers[0].target");
    expect(message).toContain("unknown-trigger-target");
    expect(message).toContain("Fix:");
    expect(message).toContain('[validate]="false"');
  });

  it("uses console.warn when every issue is a warning", () => {
    const log = spy();
    reportFormIssues(warningOnly, [], new Set());
    expect(log.error).not.toHaveBeenCalled();
    expect(log.warn).toHaveBeenCalledTimes(1);
    expect(String(log.warn.mock.calls[0]![0])).toContain("empty-options");
  });

  it("groups several issues into one message with a count", () => {
    const log = spy();
    reportFormIssues({ fields: [...broken.fields, ...warningOnly.fields] }, [], new Set());
    expect(log.error).toHaveBeenCalledTimes(1);
    expect(log.warn).not.toHaveBeenCalled();
    expect(String(log.error.mock.calls[0]![0])).toContain("2 problems in this form");
  });

  it("says nothing about a clean form", () => {
    const log = spy();
    reportFormIssues({ fields: [{ component: "input", id: "a", key: "a" }] }, [], new Set());
    expect(log.error).not.toHaveBeenCalled();
    expect(log.warn).not.toHaveBeenCalled();
  });

  it("does not repeat an issue it has already reported, but reports a new one", () => {
    const log = spy();
    const seen = new Set<string>();
    reportFormIssues(broken, [], seen);
    reportFormIssues(broken, [], seen);
    expect(log.error).toHaveBeenCalledTimes(1);

    reportFormIssues({ fields: [...broken.fields, { component: "input", key: "noid" }] }, [], seen);
    expect(log.error).toHaveBeenCalledTimes(2);
    const second = String(log.error.mock.calls[1]![0]);
    expect(second).toContain("1 problem in this form");
    expect(second).toContain("missing-id");
    expect(second).not.toContain("unknown-trigger-target");
  });

  it("does not report a registered custom component as unknown", () => {
    const log = spy();
    const form = { fields: [{ component: "rating", id: "r", key: "r" }] };
    reportFormIssues(form, ["rating"], new Set());
    expect(log.error).not.toHaveBeenCalled();
    reportFormIssues(form, [], new Set());
    expect(log.error).toHaveBeenCalledTimes(1);
  });
});
