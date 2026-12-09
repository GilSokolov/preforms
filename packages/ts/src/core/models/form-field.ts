import { FormFieldConfig } from "../interfaces/form-field-config";
import { AbstractFormElement } from ".";
import { FieldOption } from "./field-option";
import { FieldOptionGroup } from "./field-option-group";
import { normalizeOption } from "../../utils/field-option";
import { PatternRule } from "../interfaces/pattern-rule";
import { normalizePattern } from "../../utils/normalize-pattern";

/**
 * @example
 * ```ts
 * import { FormField } from "@preforms/ts";
 *
 * // A custom field: set the `component` your renderer registers.
 * class ColorField extends FormField<string> {
 *   constructor(key: string, value = "#000000") {
 *     super({ key, value, component: "color" });
 *   }
 * }
 * ```
 */
export class FormField<T = unknown> extends AbstractFormElement<T> {
  kind = "field" as const;
  declare key: string;
  declare name: string;
  declare label: string;

  type?: string;
  autocomplete?: "on" | "off" | string;
  options?: (FieldOption<T> | FieldOptionGroup<T>)[];
  multiple?: boolean;
  min?: number;
  max?: number;
  step?: number;
  maxLength?: number;
  minLength?: number;
  pattern?: PatternRule[];
  rows?: number;
  cols?: number;
  wrap?: "hard" | "soft";
  spellcheck?: boolean;
  autocapitalize?: "on" | "off" | "none" | "words" | "characters";
  valueTransform?: string | string[];

  size?: number;
  checked?: boolean;

  constructor(config: FormFieldConfig<T>) {
    super(config);
    // Required
    this.key = config.key;

    // Explicit assignment (no surprises)
    this.type = config.type;
    this.multiple = config.multiple;
    this.min = config.min;
    this.max = config.max;
    this.step = config.step;
    this.maxLength = config.maxLength;
    this.minLength = config.minLength;
    this.rows = config.rows;
    this.cols = config.cols;
    this.wrap = config.wrap;
    this.spellcheck = config.spellcheck;
    this.autocapitalize = config.autocapitalize;
    this.valueTransform = config.valueTransform;
    this.autocomplete = config.autocomplete;
    this.size = config.size;
    this.checked = config.checked;

    // options normalization
    if (config.options) {
      this.options = config.options.map((opt) => normalizeOption<T>(opt));
    }

    // pattern normalization
    if (config.pattern) {
      this.pattern = normalizePattern(config.pattern);
    }
  }

  /**
   * What `JSON.stringify` writes: the field as it is, with each pattern rule as its
   * source string (a `RegExp` would become `{}`), which is the form `form.schema.json`
   * describes and the renderer accepts. Flags are not kept.
   */
  toJSON(): Record<string, unknown> {
    const json = { ...this } as Record<string, unknown>;
    if (this.pattern) {
      json["pattern"] = this.pattern.map((p) => ({
        ...p,
        rule: p.rule instanceof RegExp ? p.rule.source : p.rule,
      }));
    }
    return json;
  }
}
