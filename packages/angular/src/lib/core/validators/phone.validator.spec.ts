import { FormControl } from "@angular/forms";
import { Phone } from "@preforms/ts";
import { describe, expect, it } from "vitest";
import { FormValidationService } from "../services/form-validation.service";
import { phoneValidator } from "./phone.validator";

const run = (value: unknown) => phoneValidator()(new FormControl(value));

describe("phoneValidator", () => {
  it("passes an E.164 number", () => {
    expect(run("+35799123456")).toBeNull();
  });

  it("leaves an empty control to required", () => {
    expect(run("")).toBeNull();
    expect(run(null)).toBeNull();
  });

  it("fails a number that is not E.164, with a message", () => {
    for (const bad of ["99123456", "+357 99 123456", "+12345", "+0123456789", "+35799abc456"]) {
      expect(run(bad)?.["phone"]?.message).toBe("must be a valid phone number");
    }
  });

  it("is added for a phone field and not for a plain tel input", () => {
    const service = new FormValidationService();
    const fails = (field: Phone, value: string) =>
      service.getValidators(field).some((v) => v(new FormControl(value)));

    expect(fails(new Phone({ key: "p" }), "123")).toBe(true);
    expect(fails(new Phone({ key: "p" }), "+35799123456")).toBe(false);
    expect(service.getValidators({ type: "tel", component: "input" } as any)).toHaveLength(0);
  });
});
