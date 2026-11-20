import { Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { MatButtonAppearance, MatButtonModule } from "@angular/material/button";
import { FieldButton } from "@preforms/ts";
import { DynamicFormElement, BaseFieldComponent, FormService, FocusedDirective } from "@preforms/angular/core";

@DynamicFormElement({ component: "button" })
@Component({
  selector: "preforms-mat-button",
  template: `
    <button
      [pfFocused]="field"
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
export class FieldButtonComponent extends BaseFieldComponent<
  FormControl,
  FieldButton
> {
  protected readonly forms = inject(FormService, { optional: true });

  get appearance(): MatButtonAppearance {
    return (this.field.meta?.["appearance"] as MatButtonAppearance) || "filled";
  }
}
