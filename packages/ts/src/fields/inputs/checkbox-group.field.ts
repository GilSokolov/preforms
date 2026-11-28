import {
  FieldArray,
  FieldArrayConfig,
  FieldOption,
  FieldOptionConfig,
} from "../../core";

import { Checkbox } from "./checkbox.field";

export interface CheckboxGroupConfig<T> extends Partial<
  FieldArrayConfig<T>
> {
  key: string;
  options: FieldOptionConfig<T>;
  value?: T[];
}

/**
 * A group of checkboxes
 *
 * Easy setup with string array or FieldOption[]
 *
 * Example:
 * ```ts
 * new CheckboxGroup("interests", ["music", "sports"], ["music"]);
 * new CheckboxGroup("interests", [new FieldOption(1, "Music")]);
 * new CheckboxGroup("interests", [
 *   { value: "music", label: "Music" },
 *   { value: "sports", label: "Sports" }
 * ]);
 * ```
 */
export class CheckboxGroup<T = string> extends FieldArray<T> {
  constructor(config: CheckboxGroupConfig<T>);
  constructor(key: string, options: string[] | FieldOption[], value?: T[]);
  constructor(
    keyOrConfig: string | CheckboxGroupConfig<T>,
    options?: string[] | FieldOption[],
    value?: T[],
  ) {
    const config =
      typeof keyOrConfig === "string"
        ? {
            key: keyOrConfig,
            value,
            options,
          }
        : keyOrConfig;

    const fields = (config.options as string[] | FieldOption[])
      .map((o) => new FieldOption(o))
      .map((o: FieldOption) => new Checkbox<T>(o.value, o.value));

    super({ ...config, fields, component: "checkbox-group" });
  }
}
