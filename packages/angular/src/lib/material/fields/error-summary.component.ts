import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ErrorSummary } from "@preforms/ts";
import {
  BaseFieldComponent,
  PreformsElement,
  ErrorSummaryPanelComponent,
  FormService,
} from "@preforms/angular/core";

/**
 * The `ErrorSummary` field, Material renderer: the same alert box, drawn with the
 * Material system colors (`--mat-sys-*`, set by the Material theme) in place of the
 * `--preforms-*` tokens. It renders nothing until a submit fails.
 *
 * @example
 * ```ts
 * import { provideMaterialForms } from "@preforms/angular/material";
 * import { ErrorSummary } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "error-summary".
 * const providers = [provideMaterialForms()];
 * const fields = [new ErrorSummary()];
 * ```
 */
@PreformsElement({ component: "error-summary" })
@Component({
  selector: "preforms-mat-error-summary",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ErrorSummaryPanelComponent],
  styles: `
    .preforms-mat-error-summary {
      display: block;
      --preforms-danger: var(--mat-sys-error, #b3261e);
      --preforms-radius: var(--mat-sys-corner-medium, 12px);
      --preforms-accent: var(--mat-sys-primary, AccentColor);
      font-family: var(--mat-sys-body-medium-font, inherit);
    }
  `,
  template: `
    @if (service.summary().length) {
      <div class="preforms-mat-error-summary">
        <preforms-error-summary-panel
          [errors]="service.summary()"
          [title]="field.title ?? 'There is a problem'"
        />
      </div>
    }
  `,
})
export class MatErrorSummaryComponent extends BaseFieldComponent<never, ErrorSummary> {
  protected readonly service = inject(FormService);
}
