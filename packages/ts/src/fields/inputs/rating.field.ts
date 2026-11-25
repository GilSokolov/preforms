import { FormField, FormFieldConfig } from "../../core";

/**
 * Configuration for a `RatingField`.
 *
 * @property max - How many stars there are, and the highest rating. Default 5.
 */
export interface RatingFieldConfig extends Omit<FormFieldConfig<number | null>, "component"> {
  max?: number;
}

/**
 * A star rating, rendered by the `rating` component.
 *
 * The value is a whole number from 1 to `max`, or `null` when there is no rating, so
 * `required` means "pick at least one star". Clicking the chosen star again clears it.
 *
 * @example
 * new RatingField({ key: "score", label: "How was it?", max: 5, required: true });
 */
export class RatingField extends FormField<number | null> {
  constructor(config: RatingFieldConfig) {
    super({
      ...config,
      value: config.value ?? null,
      max: config.max ?? 5,
      component: "rating",
    });
  }
}
