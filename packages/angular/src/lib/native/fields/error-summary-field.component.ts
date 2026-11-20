import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ErrorSummary } from "@preforms/ts";
import {
  BaseFieldComponent,
  DynamicFormElement,
  ErrorSummaryComponent,
  FormService,
} from "@preforms/angular/core";

/**
 * The `ErrorSummary` field, native renderer: an alert box listing every error after a
 * failed submit, as links to the fields. It renders nothing until a submit fails.
 * Styled by the `--preforms-*` tokens.
 */
@DynamicFormElement({ component: "error-summary" })
@Component({
  selector: "preforms-error-summary-field",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ErrorSummaryComponent],
  template: `
    @if (service.summary().length) {
      <preforms-error-summary
        [errors]="service.summary()"
        [title]="field.title ?? 'There is a problem'"
      />
    }
  `,
})
export class ErrorSummaryFieldComponent extends BaseFieldComponent<never, ErrorSummary> {
  protected readonly service = inject(FormService);
}
