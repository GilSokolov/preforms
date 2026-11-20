import { describe, expect, it } from "vitest";
import { CaptchaField } from "./captcha.field";

describe("CaptchaField", () => {
  it("sets component to 'captcha' and keys the token as 'captcha'", () => {
    const field = new CaptchaField({ provider: "turnstile", siteKey: "k" });
    expect(field.component).toBe("captcha");
    expect(field.key).toBe("captcha");
  });

  it("is always required, even when the config says otherwise", () => {
    const field = new CaptchaField({
      provider: "turnstile",
      siteKey: "k",
      required: false,
    });
    expect(field.required).toBe(true);
  });

  it("stores the provider settings", () => {
    const field = new CaptchaField({
      key: "token",
      provider: "turnstile",
      siteKey: "k",
      theme: "dark",
      language: "de",
      action: "signup",
      providerOptions: { size: "compact" },
    });
    expect(field.key).toBe("token");
    expect(field.provider).toBe("turnstile");
    expect(field.siteKey).toBe("k");
    expect(field.theme).toBe("dark");
    expect(field.language).toBe("de");
    expect(field.action).toBe("signup");
    expect(field.providerOptions).toEqual({ size: "compact" });
  });
});
