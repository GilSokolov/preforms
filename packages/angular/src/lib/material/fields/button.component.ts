import { Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatButtonAppearance, MatButtonModule } from "@angular/material/button";
import { FieldButton } from "@preforms/ts";
import { PreformsElement, BaseFieldComponent, FormService, FocusedDirective } from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { Submit } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "button".
 * const providers = [provideMaterialForms()];
 * const fields = [new Submit("Save")];
 * ```
 */
@PreformsElement({ component: "button" })
@Component({
  selector: "preforms-mat-button",
  template: `
    <button
      [preformsFocused]="field"
      [matButton]="appearance"
      [type]="field.type"
      [value]="field.value"
      [attr.name]="field.name"
      [disabled]="field.disabled || (field.type === 'submit' && forms?.submitBlocked())"
      [attr.command]="field.command"
      [attr.commandfor]="field.commandfor"
      [attr.formaction]="field.formaction"
      [attr.formmethod]="field.formmethod"
      [class]="['preforms-button', field.className]"
    >
      {{ field.label }}
    </button>
  `,
  imports: [ReactiveFormsModule, MatButtonModule, FocusedDirective],
})
export class MatButtonComponent extends BaseFieldComponent<
  FormControl,
  FieldButton
> {
  protected readonly forms = inject(FormService, { optional: true });

  get appearance(): MatButtonAppearance {
    return (this.field.meta?.["appearance"] as MatButtonAppearance) || "filled";
  }
}
