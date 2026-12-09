import { AbstractControl, ValidatorFn } from "@angular/forms";

function filesOf(control: AbstractControl): File[] {
  const value = control.value;
  const list: unknown[] = Array.isArray(value) ? value : value ? [value] : [];
  return list.filter((f): f is File => f instanceof File);
}

/**
 * "2 MB", "512 KB", "37 B": a byte count for an error message.
 *
 * @example
 * ```ts
 * import { formatBytes } from "@preforms/angular/core";
 *
 * formatBytes(1536); // "1.5 KB"
 * formatBytes(5 * 1024 * 1024); // "5 MB"
 * ```
 */
export function formatBytes(bytes: number): string {
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit++;
  }
  return `${Number(size.toFixed(1))} ${units[unit]}`;
}

/**
 * Fails with `maxSize` when any chosen file is larger than `max` bytes.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { maxFileSizeValidator } from "@preforms/angular/core";
 *
 * const control = new FormControl([], maxFileSizeValidator(2 * 1024 * 1024)); // 2 MB each
 * ```
 */
export function maxFileSizeValidator(max: number): ValidatorFn {
  return (control) =>
    filesOf(control).some((f) => f.size > max)
      ? { maxSize: { max, message: `must be at most ${formatBytes(max)} per file` } }
      : null;
}

/**
 * Fails with `minSize` when any chosen file is smaller than `min` bytes.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { minFileSizeValidator } from "@preforms/angular/core";
 *
 * const control = new FormControl([], minFileSizeValidator(1024)); // at least 1 KB each
 * ```
 */
export function minFileSizeValidator(min: number): ValidatorFn {
  return (control) =>
    filesOf(control).some((f) => f.size < min)
      ? { minSize: { min, message: `must be at least ${formatBytes(min)} per file` } }
      : null;
}

/**
 * Fails with `maxFiles` when more than `max` files are chosen.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { maxFilesValidator } from "@preforms/angular/core";
 *
 * const control = new FormControl([], maxFilesValidator(3));
 * ```
 */
export function maxFilesValidator(max: number): ValidatorFn {
  return (control) =>
    filesOf(control).length > max
      ? { maxFiles: { max, message: `must have at most ${max} ${max === 1 ? "file" : "files"}` } }
      : null;
}
