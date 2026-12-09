import { FormField, FormFieldConfig } from "../../core";

/**
 * The value of a `FileField`: one `File` (or `null` when none is chosen), or an array of
 * `File` objects when the field is `multiple` (empty when none is chosen). It is never a
 * `FileList`, which cannot be built, cloned or compared.
 */
export type FileFieldValue = File | File[] | null;

/**
 * Configuration options for a `FileField`.
 *
 * Extends `FormFieldConfig<FileFieldValue>` to inherit standard field properties
 * such as `key`, `label`, `value`, `required`, etc.
 *
 * Additional properties:
 *
 * @property accept - Optional string specifying allowed file types.
 *   Examples: "image/*", ".pdf,.docx", or "image/*,.pdf".
 * @property multiple - Optional boolean to allow multiple file selection.
 * @property maxSize - Largest allowed size of each file, in bytes.
 * @property minSize - Smallest allowed size of each file, in bytes.
 * @property maxFiles - Most files allowed, for a `multiple` field.
 */
export interface FileFieldConfig extends Omit<FormFieldConfig<FileFieldValue>, "component"> {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  minSize?: number;
  maxFiles?: number;
}

/**
 * Represents a file input field, rendered by the `file` component.
 *
 * The `value` is a single `File` (`null` when none is chosen), or an array of `File`
 * objects when `multiple` is true (`[]` when none is chosen). `accept` is both the
 * picker's filter and a validation rule: a file that does not match it makes the
 * control invalid with the `accept` error.
 *
 * Usage example:
 *
 * ```ts
 * const fileField = new FileField({
 *   key: "resume",
 *   label: "Upload your resume",
 *   accept: ".pdf,.docx",
 *   multiple: true,
 *   required: true,
 * });
 *
 * if (Array.isArray(fileField.value)) {
 *   for (const file of fileField.value) console.log(file.name);
 * } else if (fileField.value) {
 *   console.log(fileField.value.name);
 * }
 * ```
 *
 * @param config - Configuration options for the file field.
 *
 * @example
 * ```ts
 * import { FileField } from "@preforms/ts";
 *
 * new FileField({ key: "cv", label: "CV", accept: ".pdf", maxSize: 2_000_000 });
 * ```
 */
export class FileField extends FormField<FileFieldValue> {
  accept?: string;
  maxSize?: number;
  minSize?: number;
  maxFiles?: number;

  constructor(config: FileFieldConfig) {
    super({
      ...config,
      component: "file",
      type: "file",
      value: config.value ?? (config.multiple ? [] : null),
    });

    this.accept = config.accept;
    this.maxSize = config.maxSize;
    this.minSize = config.minSize;
    this.maxFiles = config.maxFiles;
  }
}
