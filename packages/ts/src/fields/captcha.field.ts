import { FormField, FormFieldConfig } from "../core";

export interface CaptchaConfig extends Omit<FormFieldConfig<string>, "key" | "component"> {
  /** Key of the token in the submitted values. Defaults to `captcha`. */
  key?: string;
  /**
   * Which registered provider draws the widget, for example `turnstile`. It is a name,
   * so a form built on a server can pick one without shipping code.
   */
  provider: string;
  /** The public site key from the provider's dashboard. */
  siteKey: string;
  /** Widget colours. Defaults to the provider's own choice. */
  theme?: "light" | "dark" | "auto";
  /** BCP 47 language of the widget. Defaults to the provider's own choice. */
  language?: string;
  /** A name for the protected action, which providers report back when they verify. */
  action?: string;
  /** Extra provider-specific render options, passed through as they are. */
  providerOptions?: Record<string, unknown>;
}

/**
 * A bot check. The widget produces a token that becomes this field's value, so the
 * token travels in the submitted data under `key`. The field is always required: the
 * form cannot be submitted until the check has passed.
 *
 * The token proves nothing by itself. Your server must send it to the provider's
 * verification endpoint, with your secret key, before it trusts the submission.
 *
 * @example
 * new Captcha({ provider: "turnstile", siteKey: "0x4AAAA..." })
 * const siteKey = "0x4AAAA...";
 * new Captcha({ provider: "turnstile", siteKey, theme: "dark", action: "signup" })
 */
export class Captcha extends FormField<string> {
  readonly provider: string;
  readonly siteKey: string;
  readonly theme?: "light" | "dark" | "auto";
  readonly language?: string;
  readonly action?: string;
  readonly providerOptions?: Record<string, unknown>;

  constructor(config: CaptchaConfig) {
    super({
      label: "Verification",
      ...config,
      key: config.key ?? "captcha",
      component: "captcha",
      required: true,
    });
    this.provider = config.provider;
    this.siteKey = config.siteKey;
    this.theme = config.theme;
    this.language = config.language;
    this.action = config.action;
    this.providerOptions = config.providerOptions;
  }
}
