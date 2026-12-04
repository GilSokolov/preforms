import { FormField, FormFieldConfig } from "../core";
/**
 * Configuration options for an `OutputField`.
 *
 * Extends `FieldConfigForDerived<string>` to inherit standard field properties
 * such as `key`, `label`, `value`, `required`, etc.
 *
 * Additional output-specific properties:
 *
 * @property for - Array of field keys that this output depends on.
 *                   Changes in any of these fields trigger a re-evaluation.
 * @property calculation - How the value is computed: an expression string, or a function.
 */
export interface OutputFieldConfig extends Omit<
  FormFieldConfig<string>,
  "component"
> {
  for: string[];
  calculation: OutputCalculation;
}

// `any`, not `Record<string, any>`: Angular projects turn on `noPropertyAccessFromIndexSignature`,
// which rejects `v.a` on a record. The form's shape is not known when the app compiles.
/**
 * How an `OutputField` computes its value from the form's values: an expression string,
 * evaluated in a sandbox (`"unitPrice * quantity"`), or a function the app writes
 * (`(v) => v.unitPrice * v.quantity`). A function runs as it is, since it is the app's own
 * code, but it cannot be written as JSON: use a string in a form that is stored or sent.
 */
export type OutputCalculation = string | ((values: any) => unknown);

/**
 * A read-only field whose value is calculated from other fields.
 *
 * Extends `FormField<string>` and enforces `component = "output"`.
 * Automatically reacts to changes in dependent fields and updates the value.
 *
 * @example
 * const totalPrice = new OutputField({
 *   key: "totalPrice",
 *   label: "Total Price",
 *   for: ["unitPrice", "quantity"],
 *   calculation: "unitPrice * quantity",
 * });
 *
 * // Or, in a form built in the app rather than sent as JSON:
 * new OutputField({
 *   key: "totalPrice",
 *   for: ["unitPrice", "quantity"],
 *   calculation: (v) => v.unitPrice * v.quantity,
 * });
 *
 * @remarks
 * The `calculation` logic should be evaluated in the renderer or form controller.
 * This class only stores the configuration; it does not execute the calculation itself.
 */
export class OutputField extends FormField<string> {
  /** Keys of the fields this output depends on */
  readonly for: string[];

  /** How the value is derived: an expression string or a function (see `OutputCalculation`). */
  readonly calculation: OutputCalculation;

  /**
   * Constructs a new `OutputField`.
   *
   * @param config - Configuration options for the output field.
   */
  constructor(config: OutputFieldConfig) {
    super({
      ...config,
      component: "output",
    });

    this.for = config.for;
    this.calculation = config.calculation;
  }
}
