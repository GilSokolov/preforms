import { describe, expect, it } from "vitest";
import { Otp } from "./otp.field";

describe("Otp", () => {
  it("sets component to 'otp'", () => {
    expect(new Otp({ key: "code" }).component).toBe("otp");
  });

  it("starts empty", () => {
    expect(new Otp({ key: "code" }).value).toBe("");
  });

  it("defaults to six numeric, unmasked characters", () => {
    const field = new Otp({ key: "code" });
    expect(field.length).toBe(6);
    expect(field.numeric).toBe(true);
    expect(field.masked).toBe(false);
  });

  it("stores the length, numeric and masked options", () => {
    const field = new Otp({ key: "pin", length: 4, numeric: false, masked: true });
    expect(field.length).toBe(4);
    expect(field.numeric).toBe(false);
    expect(field.masked).toBe(true);
  });

  it("asks the browser to offer a one-time code", () => {
    expect(new Otp({ key: "code" }).autocomplete).toBe("one-time-code");
  });

  it("keeps an initial value", () => {
    expect(new Otp({ key: "code", value: "123" }).value).toBe("123");
  });
});
