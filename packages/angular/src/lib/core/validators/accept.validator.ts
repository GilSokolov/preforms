import { AbstractControl, ValidatorFn } from "@angular/forms";

/**
 * True when `file` matches one entry of an `accept` list (`.pdf`, `image/*`, `text/csv`).
 *
 * @example
 * ```ts
 * import { fileMatchesAccept } from "@preforms/angular/core";
 *
 * fileMatchesAccept({ name: "cv.pdf", type: "application/pdf" }, ".pdf,image/*"); // true
 * fileMatchesAccept({ name: "run.exe", type: "application/x-msdownload" }, ".pdf,image/*"); // false
 * ```
 */
export function fileMatchesAccept(file: { name: string; type: string }, accept: string): boolean {
  const rules = accept
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (!rules.length) return true;

  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

/**
 * Fails with `accept` when a chosen file does not match the `accept` list. The picker's own
 * filter is only a hint (a user can pick "All files", and a value can be set in code), so the
 * rule is checked here too. An empty control is left to `required`.
 *
 * @example
 * ```ts
 * import { FormControl } from "@angular/forms";
 * import { acceptValidator } from "@preforms/angular/core";
 *
 * const control = new FormControl([], acceptValidator(".pdf,image/*"));
 * ```
 */
export function acceptValidator(accept: string): ValidatorFn {
  return (control: AbstractControl) => {
    const value = control.value;
    const files: unknown[] = Array.isArray(value) ? value : value ? [value] : [];
    const bad = files.some((f) => !(f instanceof File) || !fileMatchesAccept(f, accept));
    if (!bad) return null;
    return {
      accept: {
        accept,
        message: `must be ${accept.split(",").map((r) => r.trim()).join(", ")}`,
      },
    };
  };
}
