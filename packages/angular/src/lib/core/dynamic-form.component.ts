import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
  viewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Subscription } from "rxjs";
import { ReactiveFormsModule } from "@angular/forms";
import {
  FieldEventData,
  FormElement,
  FormEventType,
  FormFieldEventType,
  FormSchema,
} from "@preforms/ts";
import { FormEvent, FormFieldEvent } from "./decorators";
import { DynamicFieldGroupComponent } from "./fields/base/dynamic-field-group.component";
import { ErrorSummaryComponent } from "./error-summary.component";
import { FormHost } from "./form-host";
import { DynamicFormSubmitEvent } from "./models";
import { preformsProviders } from "./providers/performs-providers";
import { FormError, FormService } from "./services";

@Component({
  selector: "preforms",
  providers: [preformsProviders()],
  imports: [ReactiveFormsModule, DynamicFieldGroupComponent, ErrorSummaryComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      [id]="formId"
      [formGroup]="form"
      [class]="className"
      (reset)="onReset($event)"
      (ngSubmit)="onSubmit($event)"
    >
      @if (errorSummary && summary().length) {
        <preforms-error-summary [errors]="summary()" [title]="errorSummaryTitle" />
      }
      <preforms-group [fields]="fields" [control]="form" />
    </form>
  `,
})
export class Preforms<
  T = Record<string, unknown>,
> extends FormHost {
  private formSchema: FormSchema = { fields: [] };
  private initialValue: unknown;

  @Input() formId = `dynamic-form-${crypto.randomUUID()}`;
  @Input() className = "";

  /**
   * Opt in to an error summary. After a failed submit it lists every error as a
   * link to its field and takes focus, so keyboard and screen-reader users learn
   * that the submit failed and where. Fixed errors drop out of the list as the
   * user corrects them. Off by default.
   */
  @Input({ transform: booleanAttribute }) errorSummary = false;

  /** Heading of the error summary. */
  @Input() errorSummaryTitle = "There is a problem";

  @Input({ alias: "fields" })
  set inputFields(fields: FormElement[] | undefined) {
    this.formSchema = { fields: fields ?? [] };
    this.init();
  }

  @Input()
  set schema(schema: FormSchema | undefined) {
    if (!schema) return;
    this.formSchema = schema;
    this.formId = schema.id || this.formId;
    this.init();
  }

  @Input()
  set value(value: unknown) {
    this.initialValue = value;
    // [value] may be bound before [fields]; init() applies it once the form exists.
    if (value && this.formService.form) this.formService.setInitialValue(value);
  }

  @Output() submitted = new EventEmitter<DynamicFormSubmitEvent<T>>();

  @Output() submittedData = new EventEmitter<T>();

  @Output() fieldChange = new EventEmitter<FieldEventData<unknown>>();

  get form() {
    return this.formService.form;
  }

  get fields(): FormElement[] {
    return this.formService.fields;
  }

  get isInvalid(): boolean {
    return this.form.invalid;
  }

  private readonly formService = inject(FormService);
  private readonly destroy = inject(DestroyRef);
  private readonly summaryBox = viewChild(ErrorSummaryComponent);
  private statusSub?: Subscription;

  /** The errors the summary lists; empty until a submit fails. */
  protected readonly summary = signal<FormError[]>([]);

  @FormEvent(FormEventType.REQUEST_RESET)
  onReset(event?: Event): void {
    event?.preventDefault();
    this.formService.reset();
    this.summary.set([]);
  }

  @FormEvent(FormEventType.REQUEST_SUBMIT)
  onSubmit(event?: SubmitEvent | { sourceId?: string }): void {
    const submitter = event && "submitter" in event ? event.submitter : null;
    const skipValidation =
      submitter instanceof HTMLButtonElement && submitter.formNoValidate;

    if (!skipValidation) {
      this.form.markAllAsTouched();
      this.form.updateValueAndValidity();
      if (this.isInvalid) {
        this.showSummary();
        return;
      }
    }
    this.summary.set([]);

    const meta = this.formService.getMetadata(event);

    // Angular's FormGroupDirective cancels the native submit because it reads
    // the form's method (not the submitter's), so a formmethod="dialog" button
    // would never dismiss its dialog. Do it here.
    if (meta.method === "dialog" && submitter instanceof HTMLButtonElement) {
      submitter.closest("dialog")?.close(submitter.value);
    }

    // A novalidate dialog button is a cancel: dismiss without submitting.
    if (skipValidation && meta.method === "dialog") return;

    this.submitted.emit(this.formService.getEventPayload<T>(meta));
    this.submittedData.emit(this.formService.values<T>(meta.buttonData));
  }

  @FormFieldEvent({ field: "*", type: FormFieldEventType.CHANGE })
  onFieldChange(e: FieldEventData) {
    this.fieldChange.next(e);
  }

  /** Lists the current errors and, once the box is rendered, moves focus to it. */
  private showSummary() {
    if (!this.errorSummary) return;
    this.summary.set(this.formService.errors());
    // A summary already on screen is refocused here; a new one focuses itself on creation.
    this.summaryBox()?.focus();
  }

  private init() {
    const fields = this.formSchema.fields;

    this.formService.init(fields);

    // Keep a shown summary current: a fixed error drops out of it.
    this.statusSub?.unsubscribe();
    this.summary.set([]);
    this.statusSub = this.form.statusChanges
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.summary().length) this.summary.set(this.formService.errors());
      });
    if (this.initialValue) this.formService.setInitialValue(this.initialValue);
  }
}
