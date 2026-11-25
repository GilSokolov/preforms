import { FormControl } from "@angular/forms";
import { MoneyField } from "@preforms/ts";
import { describe, expect, it } from "vitest";
import { FormValidationService } from "../services/validation.service";
import { moneyValidator } from "./money.validator";

const run = (decimals: number, value: unknown) => moneyValidator(decimals)(new FormControl(value));

describe("moneyValidator", () => {
  it("passes an amount within the decimals, including a negative one", () => {
    expect(run(2, "1234.50")).toBeNull();
    expect(run(2, "12")).toBeNull();
    expect(run(2, "-0.5")).toBeNull();
  });

  it("leaves an empty control to required", () => {
    expect(run(2, "")).toBeNull();
    expect(run(2, null)).toBeNull();
  });

  it("fails more decimals than the currency has, saying how many it allows", () => {
    expect(run(2, "1.234")?.["money"]?.message).toBe("must have at most 2 decimals");
    expect(run(3, "1.2345")?.["money"]?.message).toBe("must have at most 3 decimals");
  });

  it("says whole amount for a currency with no decimals", () => {
    expect(run(0, "1.5")?.["money"]?.message).toBe("must be a whole amount");
    expect(run(0, "15")).toBeNull();
  });

  it("fails a value that is not a number", () => {
    expect(run(2, "12abc")?.["money"]).toBeTruthy();
    expect(run(2, "1e5")?.["money"]).toBeTruthy();
  });

  it("is added for a money field, with the currency's decimals", () => {
    const service = new FormValidationService();
    const fails = (field: MoneyField, value: string) =>
      service.getValidators(field).some((v) => v(new FormControl(value)));

    expect(fails(new MoneyField({ key: "p" }), "1.234")).toBe(true);
    expect(fails(new MoneyField({ key: "p" }), "1.23")).toBe(false);
    expect(fails(new MoneyField({ key: "p", currency: "JPY" }), "1.5")).toBe(true);
  });

  it("works with min and max on the amount", () => {
    const service = new FormValidationService();
    const validators = service.getValidators(new MoneyField({ key: "p", min: 10, max: 100 }));
    const errors = (value: string) =>
      validators.map((v) => v(new FormControl(value))).filter(Boolean);

    expect(errors("50")).toEqual([]);
    expect(errors("5").length).toBe(1);
    expect(errors("500").length).toBe(1);
  });
});
