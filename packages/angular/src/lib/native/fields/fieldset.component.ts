import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import {
  BaseFieldComponent,
  IconSlotComponent,
  PreformsFieldGroupComponent } from "@preforms/angular/core";
import { Fieldset } from "@preforms/ts";
import { PreformsElement } from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Fieldset, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "fieldset".
 * const providers = [provideNativeForms()];
 * const fields = [new Fieldset({ key: "contact", label: "Contact", fields: [new TextField({ key: "name" })] })];
 * ```
 */
@PreformsElement({ component: "fieldset" })
@Component({
  selector: "preforms-fieldset",
  styles: `
    fieldset {
      margin: 0;
      padding: var(--preforms-gap, 1rem);
      border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      border-radius: var(--preforms-radius, 0.5rem);
    }

    /* A card (className: "preforms-card"): the legend floats so it is a header inside the box, and the fields start below it. */
    .preforms-card {
      margin-block-end: var(--preforms-gap, 1rem);
      padding: 0;
    }

    .preforms-card > legend {
      float: inline-start;
      box-sizing: border-box;
      width: 100%;
      padding: var(--preforms-card-header-pad, 0.7rem 1rem);
      border-block-end: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      border-start-start-radius: inherit;
      border-start-end-radius: inherit;
      background: var(--preforms-card-header, color-mix(in srgb, currentColor 5%, transparent));
      color: inherit;
      font-weight: 700;
    }

    .preforms-card > legend + * {
      display: block;
      clear: both;
      padding: var(--preforms-card-body-pad, 0.75rem);
    }

    legend {
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
    }
  `,
  template: `
    <fieldset [class]="field.className">
      <legend preformsIconSlot="label" [field]="field">{{ field.label }}</legend>

      <preforms-field-group [fields]="field.fields" [control]="control" />
    </fieldset>
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent, IconSlotComponent],
})
export class FieldsetComponent extends BaseFieldComponent<
  FormGroup,
  Fieldset
> {}
