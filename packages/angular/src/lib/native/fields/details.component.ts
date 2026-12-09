import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

import { PreformsElement } from "@preforms/angular/core";

import { Details } from "@preforms/ts";
import {
  BaseFieldComponent,
  PreformsFieldGroupComponent,
} from "@preforms/angular/core";

/**
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Details, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "details".
 * const providers = [provideNativeForms()];
 * const fields = [new Details({ key: "more", label: "More", fields: [new TextField({ key: "nickname" })] })];
 * ```
 */
@PreformsElement({ component: "details" })
@Component({
  selector: "preforms-details",
  styles: `
    details {
      border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      border-radius: var(--preforms-radius, 0.5rem);
    }

    summary {
      padding: var(--preforms-control-pad, 0.5rem);
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
      cursor: pointer;
    }

    /* Raised body; the summary stays on the page background. */
    details[open] > :not(summary) {
      padding: var(--preforms-gap, 1rem);
      background: var(--preforms-surface, Canvas);
      border-radius: 0 0 var(--preforms-radius, 0.5rem) var(--preforms-radius, 0.5rem);
    }
  `,
  template: `
    <details>
      <summary>{{ field.label }}</summary>
      <div class="preforms-field-hint">{{ field.hint }}</div>

      <preforms-field-group [fields]="field.fields" [control]="control" />
    </details>
  `,
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
})
export class DetailsComponent extends BaseFieldComponent<
  FormGroup,
  Details
> {}
