import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { DateRange } from "@preforms/ts";
import {
  BaseFieldComponent,
  IconSlotComponent,
  PreformsFieldGroupComponent,
  PreformsElement,
} from "@preforms/angular/core";

/**
 * Native date range: a fieldset labelled with the field's label, holding the two child date
 * inputs side by side (stacked when narrow). Each child is an ordinary field, so it keeps its
 * own label, error and ARIA wiring, and the end-after-start check lands on the end date.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { DateRange } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "date-range".
 * const providers = [provideNativeForms()];
 * const fields = [new DateRange({ key: "stay", label: "Stay" })];
 * ```
 */
@PreformsElement({ component: "date-range" })
@Component({
  selector: "preforms-date-range",
  styles: `
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;
    }

    legend {
      padding: 0;
      margin-bottom: 0.25rem;
    }

    .preforms-date-range-hint {
      display: block;
      margin-top: 0.25rem;
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
    }
  `,
  template: `
    <fieldset
      [class]="['preforms-date-range', field.className]"
      [attr.aria-describedby]="field.hint ? hintId : null"
    >
      @if (field.label) {
        <legend preformsIconSlot="label" [field]="field">{{ field.label }}</legend>
      }

      <preforms-field-group
        [control]="control"
        [fields]="field.fields"
        [rowLayout]="true"
        [style.display]="'flex'"
        [style.gap]="'var(--preforms-gap, 1rem)'"
      />

      @if (field.hint) {
        <small class="preforms-field-hint preforms-date-range-hint" [id]="hintId">
          {{ field.hint }}
        </small>
      }
    </fieldset>
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent, IconSlotComponent],
})
export class DateRangeComponent extends BaseFieldComponent<FormGroup, DateRange> {}
