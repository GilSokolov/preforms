import { describe, expect, it } from "vitest";
import { Money } from "./money.field";

describe("Money", () => {
  it("sets component to 'money'", () => {
    expect(new Money({ key: "price" }).component).toBe("money");
  });

  it("starts empty and defaults the currency to USD", () => {
    const field = new Money({ key: "price" });
    expect(field.value).toBe("");
    expect(field.currency).toBe("USD");
  });

  it("keeps the amount as a string, so it cannot round", () => {
    expect(new Money({ key: "price", value: "1234.50" }).value).toBe("1234.50");
  });

  it("stores the currency and the locale", () => {
    const field = new Money({ key: "price", currency: "EUR", locale: "de-DE" });
    expect(field.currency).toBe("EUR");
    expect(field.locale).toBe("de-DE");
  });

  it("leaves the locale to the browser by default", () => {
    expect(new Money({ key: "price" }).locale).toBeUndefined();
  });
});
