import { FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for a `PhoneField`.
 *
 * @property defaultCountry - ISO 3166-1 alpha-2 code the country picker starts on, e.g. `"CY"`.
 * @property countries - Limits the picker to these country codes. Default: every country.
 */
export interface PhoneFieldConfig extends Omit<FormFieldConfig<string>, "component"> {
  defaultCountry?: string;
  countries?: string[];
}

/**
 * A phone number with a country picker, rendered by the `phone` component.
 *
 * The value is one string in E.164 form (`"+35799123456"`: a plus, the country's dial
 * code and the digits), or `""` when no digits are entered. The picker and the number box
 * are one value to the form, so `required`, `triggers` and submission see a single string.
 * The built-in rule is E.164 shape only (7 to 15 digits), not each country's own numbering
 * plan, which needs a large library; add a `pattern` for a stricter rule.
 *
 * @example
 * new PhoneField({ key: "mobile", label: "Mobile", defaultCountry: "CY", required: true });
 */
export class PhoneField extends FormField<string> {
  defaultCountry?: string;
  countries?: string[];

  constructor(config: PhoneFieldConfig) {
    super({
      autocomplete: "tel",
      ...config,
      value: config.value ?? "",
      type: "tel",
      component: "phone",
    });

    this.defaultCountry = config.defaultCountry;
    this.countries = config.countries;
  }
}
