import { FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for a `MoneyField`.
 *
 * @property currency - ISO 4217 code, e.g. `"EUR"`. It sets the symbol and the number of
 *   decimals (2 for USD, 0 for JPY). Default `"USD"`.
 * @property locale - BCP 47 tag that sets the decimal and grouping separators, e.g. `"de-DE"`.
 *   Default: the browser's.
 */
export interface MoneyFieldConfig extends Omit<FormFieldConfig<string>, "component"> {
  currency?: string;
  locale?: string;
}

/**
 * An amount of money, rendered by the `money` component.
 *
 * The value is a plain decimal string (`"1234.50"`, or `""` when empty), never a float, so
 * it cannot round. It carries no currency: that is the field's `currency` option, and a form
 * that lets the user choose it uses a `Currency` select beside this field. The user sees the
 * amount grouped and padded (`1,234.50`) while the field is not focused.
 *
 * @example
 * new MoneyField({ key: "price", label: "Price", currency: "EUR", min: 0 });
 */
export class MoneyField extends FormField<string> {
  currency: string;
  locale?: string;

  constructor(config: MoneyFieldConfig) {
    super({
      ...config,
      value: config.value ?? "",
      type: "text",
      component: "money",
    });

    this.currency = config.currency ?? "USD";
    this.locale = config.locale;
  }
}
