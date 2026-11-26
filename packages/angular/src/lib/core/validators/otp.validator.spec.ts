import { FormControl } from "@angular/forms";
import { Otp } from "@preforms/ts";
import { describe, expect, it } from "vitest";
import { FormValidationService } from "../services/form-validation.service";
import { otpValidator } from "./otp.validator";

const run = (value: unknown, length = 6, numeric = true) =>
  otpValidator(length, numeric)(new FormControl(value));

describe("otpValidator", () => {
  it("passes a complete code", () => {
    expect(run("482913")).toBeNull();
    expect(run("a1B2c3", 6, false)).toBeNull();
  });

  it("leaves an empty control to required", () => {
    expect(run("")).toBeNull();
    expect(run(null)).toBeNull();
  });

  it("fails a short code, saying how many digits are needed", () => {
    expect(run("4829")?.["otp"]?.message).toBe("must be 6 digits");
    expect(run("12", 4)?.["otp"]?.message).toBe("must be 4 digits");
  });

  it("says characters for a code that allows letters", () => {
    expect(run("ab", 6, false)?.["otp"]?.message).toBe("must be 6 characters");
  });

  it("fails a numeric code that has a letter", () => {
    expect(run("48291x")?.["otp"]).toBeTruthy();
  });

  it("is added for an otp field with its length", () => {
    const service = new FormValidationService();
    const fails = (field: Otp, value: string) =>
      service.getValidators(field).some((v) => v(new FormControl(value)));

    expect(fails(new Otp({ key: "c" }), "123")).toBe(true);
    expect(fails(new Otp({ key: "c" }), "123456")).toBe(false);
    expect(fails(new Otp({ key: "c", length: 4 }), "1234")).toBe(false);
  });
});
