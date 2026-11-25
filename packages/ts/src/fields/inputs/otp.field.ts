import { FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for an `Otp`.
 *
 * @property length - How many characters the code has, and how many boxes there are. Default 6.
 * @property numeric - Digits only (the default). `false` allows letters and digits.
 * @property masked - Hide the characters, for a PIN. Default `false`.
 */
export interface OtpFieldConfig extends Omit<FormFieldConfig<string>, "component"> {
  length?: number;
  numeric?: boolean;
  masked?: boolean;
}

/**
 * A one-time code or PIN, rendered by the `otp` component as one box per character.
 *
 * The value is a single string (`"482913"`), or `""` when nothing is entered, so `required`,
 * triggers and submission see one value. A code shorter than `length` is invalid. The first box
 * asks the browser to fill in a code from an SMS (`autocomplete="one-time-code"`).
 *
 * @example
 * new Otp({ key: "code", label: "Verification code", length: 6, required: true });
 */
export class Otp extends FormField<string> {
  length: number;
  numeric: boolean;
  masked: boolean;

  constructor(config: OtpFieldConfig) {
    super({
      autocomplete: "one-time-code",
      ...config,
      value: config.value ?? "",
      component: "otp",
    });

    this.length = config.length ?? 6;
    this.numeric = config.numeric ?? true;
    this.masked = config.masked ?? false;
  }
}
