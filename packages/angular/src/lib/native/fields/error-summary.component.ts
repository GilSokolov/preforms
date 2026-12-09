import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ErrorSummary } from "@preforms/ts";
import {
  BaseFieldComponent,
  PreformsElement,
  ErrorSummaryPanelComponent,
  FormService,
} from "@preforms/angular/core";

/**
 * The `ErrorSummary` field, native renderer: an alert box listing every error after a
 * failed submit, as links to the fields. It renders nothing until a submit fails.
 * Styled by the `--preforms-*` tokens.
 *
 * @example
 * ```ts
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { ErrorSummary } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "error-summary".
 * const providers = [provideNativeForms()];
 * const fields = [new ErrorSummary()];
 * ```
 */
@PreformsElement({ component: "error-summary" })
@Component({
  selector: "preforms-error-summary",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ErrorSummaryPanelComponent],
  template: `
    @if (service.summary().length) {
      <preforms-error-summary-panel
        [errors]="service.summary()"
        [title]="field.title ?? 'There is a problem'"
      />
    }
  `,
})
export class ErrorSummaryComponent extends BaseFieldComponent<never, ErrorSummary> {
  protected readonly service = inject(FormService);
}
