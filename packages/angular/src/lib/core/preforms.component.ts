import {
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  OnInit,
  output,
  signal,
  Signal,
  untracked,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import type { ErrorTiming } from "./utils/validation-helpers";
import { filter, Subscription } from "rxjs";
import { FormGroup, PristineChangeEvent, ReactiveFormsModule } from "@angular/forms";
import { DOCUMENT } from "@angular/common";
import {
  ErrorSummary,
  FieldEventData,
  FormElement,
  FormEventType,
  FieldEventType,
  normalizeForm,
  FormSchema,
  TriggerTrace,
} from "@preforms/ts";
import { FormEvent, FieldEvent } from "./decorators";
import { deepEqual } from "./utils/deep-equal";
import { reportFormIssues } from "./utils/form-diagnostics";
import { PreformsRegistry } from "./registry";
import { PreformsFieldGroupComponent } from "./fields/base/preforms-field-group.component";
import { FormHost } from "./form-host";
import { PreformsSubmitEvent } from "./models";
import { preformsProviders } from "./providers/preforms-providers";
import { FieldState, FormError, FormService } from "./services";
import { PreformsLoaderService } from "./services/preforms-loader.service";
import { PREFORMS_FORM_TRANSLATION } from "./tokens/form-translation.token";
import { limitUntrusted, restrictUntrusted, UNTRUSTED_FETCH_POLICY } from "./utils/restrict-untrusted";
import { retranslateFields, translateFields } from "./utils/translate-fields";

/** Set by Angular: false in a production build, so the check below is dropped. */
declare const ngDevMode: unknown;

/** True when a field of the (possibly nested) list is an `ErrorSummary`. */
function hasErrorSummary(fields: FormElement[]): boolean {
  return fields.some(
    (f) =>
      f.component === "error-summary" ||
      hasErrorSummary((f as { fields?: FormElement[] }).fields ?? []),
  );
}

/**
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { Preforms } from "@preforms/angular/core";
 * import { provideNativeForms } from "@preforms/angular/native";
 * import { Email, Submit } from "@preforms/ts";
 *
 * @Component({
 *   selector: "app-login",
 *   imports: [Preforms],
 *   providers: [provideNativeForms()],
 *   template: `<preforms [fields]="fields" (submittedData)="save($event)" />`,
 * })
 * export class LoginComponent {
 *   fields = [new Email(), new Submit("Sign in")];
 *
 *   save(value: unknown) {
 *     console.log(value);
 *   }
 * }
 * ```
 */
@Component({
  // The root element is the library name itself, so there is nothing after the prefix.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: "preforms",
  exportAs: "preforms",
  providers: [preformsProviders()],
  imports: [ReactiveFormsModule, PreformsFieldGroupComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isEmbedded()) {
      <div
        role="group"
        [attr.aria-label]="formSchema().title || null"
        [id]="id()"
        [formGroup]="form"
        [class]="className()"
        (click)="onEmbeddedClick($event)"
      >
        <preforms-field-group [fields]="fields" [control]="form" />
      </div>
    } @else {
      <form
        [attr.aria-label]="formSchema().title || null"
        [attr.action]="formSchema().action || null"
        [attr.method]="methodAttribute"
        [attr.target]="formSchema().target || null"
        [attr.enctype]="formSchema().enctype || null"
        [attr.autocomplete]="formSchema().autocomplete || null"
        [attr.name]="formSchema().name || null"
        [attr.rel]="formSchema().rel || null"
        [id]="id()"
        [formGroup]="form"
        [class]="className()"
        (reset)="onReset($event)"
        (ngSubmit)="onSubmit($event)"
      >
        <preforms-field-group [fields]="fields" [control]="form" />
      </form>
    }
  `,
})
export class Preforms<
  T = Record<string, unknown>,
> extends FormHost implements OnInit {
  private initialValue: unknown;
  /** The last `[value]` seen, so a re-run of its effect with the same value does nothing. */
  private lastValueInput: unknown;
  /** The last disabled state applied, so the first run of its effect does not enable fields. */
  private lastDisabled = false;
  /** Set by `ngOnInit`: inputs are all known then, and the form is built once, from all of them. */
  private ready = false;
  /** What the form was last built from, so the build effect does not repeat `ngOnInit`'s build. */
  private builtFrom: readonly unknown[] = [];
  /** What the dev-mode check has already logged for this form. */
  private readonly reportedIssues = new Set<string>();
  /** Registers lazy fields, so their names are known when the form is checked. */
  private readonly loader = inject(PreformsLoaderService);
  /** The `<preforms>` this one sits inside, if any (a dialog's content form). */
  private readonly parentForm = inject(Preforms, { skipSelf: true, optional: true });
  /** Set by `@preforms/angular/forms-interop` (see `embedInControl`). */
  private readonly embeddedByControl = signal(false);
  /** Set by `@preforms/angular/forms-interop` (see `setControlDisabled`); wins over `[disabled]`. */
  private readonly disabledByControl = signal<boolean | undefined>(undefined);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly onBeforeUnload = (e: BeforeUnloadEvent) => {
    e.preventDefault();
    e.returnValue = "";
  };

  readonly formId = input(`preforms-${crypto.randomUUID()}`);
  readonly className = input("");

  /**
   * Renders a `<div role="group">` instead of a `<form>`, for a `<preforms>` that sits
   * inside another form (a nested `<form>` is invalid HTML and breaks server rendering).
   * Submit buttons then only mark the fields touched and leave submitting to the outer
   * form, and reset buttons reset this form instead of the outer one. Set for you by
   * `@preforms/angular/forms-interop`.
   */
  readonly embedded = input(false, { transform: booleanAttribute });

  /**
   * Opt in to an error summary: puts an `ErrorSummary` field at the top of the form
   * (unless the fields already hold one, which then decides where it sits). After a
   * failed submit it lists every error as a link to its field and takes focus, so
   * keyboard and screen-reader users learn that the submit failed and where. Off by
   * default; a form built on a server can add the field itself instead.
   */
  readonly errorSummary = input(false, { transform: booleanAttribute });

  /**
   * When a field starts showing its error: `touched` (default, after the user
   * leaves it), `dirty` (as soon as the value changes) or `submit` (only after a
   * submit attempt). A submit always shows every error.
   */
  readonly errorTiming = input<ErrorTiming>("touched");

  /**
   * Opt in to holding submit while a `validateAsync` request is in flight: submit
   * buttons are disabled (and a submit requested by a trigger or Enter is ignored)
   * until it answers, so a form cannot go out with a check still pending.
   */
  readonly disableSubmitWhilePending = input(false, { transform: booleanAttribute });

  /**
   * Opt in to moving focus to the first field with an error after a failed submit, so
   * keyboard and screen-reader users land on what to fix. With an error summary the
   * summary keeps focus instead, and its links lead to the fields.
   */
  readonly focusFirstInvalid = input(false, { transform: booleanAttribute });

  /**
   * Opt in to asking before the tab closes or reloads while the form has unsaved
   * changes (the browser shows its own generic dialog). The listener exists only
   * while the form is dirty, so a clean page stays eligible for the back/forward cache.
   */
  readonly warnOnUnload = input(false, { transform: booleanAttribute });

  /**
   * Disables every field. As in any Angular form, a form with every control disabled
   * still reports all its values, but once some fields are enabled again the ones
   * disabled in their own config are left out of the submitted data. A field disabled
   * in its own config stays disabled when this turns off. Use `readonly` to lock a form
   * so that nothing can be edited. A schema with `disabled: true` disables the form too,
   * whatever this input says.
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Locks the form against edits while its values still submit: text fields become
   * read-only, and checkboxes, radios and selects ignore clicks and keys (marked with
   * `aria-readonly` where the role allows it). A schema with `readonly: true` locks the
   * form too, whatever this input says.
   */
  readonly readonly = input(false, { transform: booleanAttribute });

  /**
   * Logs each trigger that matches an event with `console.debug`: the field, the event,
   * the trigger's action and what became of it (ran, debounced, or skipped because of its
   * source, condition or `once`). Overrides `PREFORMS_DEBUG` for this form. Off by default.
   */
  readonly debug = input(undefined, {
    transform: (on: boolean | string | undefined) =>
      on === undefined ? undefined : booleanAttribute(on),
  });

  /**
   * Set `[trusted]="false"` for a form that came from a server, a user or a model. It then
   * renders only built-in components (a custom or lazy one is removed), removes an `iframe`,
   * `form-image` or `link` whose URL the fetch policy does not allow, and limits
   * `FETCH`, `VALIDATE_ASYNC` and `LOAD` triggers to that policy. With no
   * `providePreformsFetchPolicy()` the policy is closed: no host and no relative URL, so
   * the app lists what an untrusted form may reach. It also bounds render cost: a form with
   * more than 500 fields or nested deeper than 12 levels is rejected, and an `array` holds at
   * most 100 rows. Each removal and each blocked request
   * is reported with `console.error`. On by default (`true`) so existing forms are unchanged.
   */
  readonly trusted = input(true, { transform: booleanAttribute });

  /** Heading of the error summary added by `errorSummary`. */
  readonly errorSummaryTitle = input("There is a problem");

  /**
   * In a development build, `<preforms>` checks the form with `validateForm` and logs what
   * it finds (a trigger that targets no field, a keyed field with no id, a URL placeholder
   * that matches nothing...), once per distinct problem. Production builds never run it.
   * Set `[validate]="false"` for a form that is unusual on purpose. A `<preforms>` nested in
   * another (the content of a dialog) is not checked on its own; the form around it is.
   */
  readonly validate = input(true, { transform: booleanAttribute });

  /**
   * The form's fields: class instances or plain JSON (an imported `.json` file, a server
   * response). With `schema` bound as well, `schema` wins.
   */
  readonly inputFields = input<FormElement[] | readonly { readonly component: string }[] | undefined>(
    undefined,
    { alias: "fields" },
  );

  /** The whole form definition: fields, triggers and `<form>` attributes. Wins over `fields`. */
  readonly schema = input<FormSchema | undefined>(undefined);

  /**
   * Fills the form. `[value]` may be bound before `[fields]`; the form is filled once it
   * exists. With `[(value)]` the parent hands back what `valueChange` just said: that is
   * not a new value, so it does not mark the form pristine or reset it.
   */
  readonly value = input<unknown>(undefined);

  /**
   * Emits the form's values after every change, so `[(value)]` keeps a signal or
   * property in step with the form. A `[value]` that matches what was just emitted is
   * ignored, so the echo cannot loop. A different `[value]` still replaces the form
   * as before (clean, with reset going back to it).
   */
  readonly valueChange = output<T>();

  readonly submitted = output<PreformsSubmitEvent<T>>();

  readonly submittedData = output<T>();

  readonly fieldChange = output<FieldEventData<unknown>>();

  protected readonly formSchema = computed<FormSchema>(() => {
    const schema = this.schema();
    const form: FormSchema = schema
      ? normalizeForm(schema)
      : { fields: normalizeForm((this.inputFields() ?? []) as FormElement[]) };
    if (this.trusted()) return form;
    const policy = this.formService.effectivePolicy ?? UNTRUSTED_FETCH_POLICY;
    const report = (m: string) => console.error(m);
    const limited = limitUntrusted(form.fields ?? [], report);
    return { ...form, fields: restrictUntrusted(limited, policy, report) };
  });

  /** The `id` of the `<form>`: the schema's own `id`, else `formId`. */
  protected readonly id = computed(() => this.formSchema().id || this.formId());

  protected readonly isEmbedded = computed(() => this.embedded() || this.embeddedByControl());

  private readonly isDisabled = computed(
    () => (this.disabledByControl() ?? this.disabled()) || !!this.formSchema().disabled,
  );

  get form() {
    return this.formService.form;
  }

  get fields(): FormElement[] {
    return this.formService.fields;
  }

  /**
   * True when the user has changed a value since the form was built, filled by
   * `[value]`, reset or successfully submitted. Use it to guard against leaving
   * with unsaved changes.
   */
  get dirty(): boolean {
    return this.form.dirty;
  }

  get isInvalid(): boolean {
    return this.form.invalid;
  }

  /** Bumped on every form event and rebuild, so the `state` signals re-read the form. */
  private readonly tick = signal(0);
  private read<R>(pick: (form: FormGroup) => R, empty: R): Signal<R> {
    return computed(() => {
      this.tick();
      return this.formService.form ? pick(this.formService.form) : empty;
    });
  }

  /**
   * The form's state as read-only signals, so it works in `computed()` and `effect()`
   * and in `OnPush` templates (`@if (f.state.valid())`). They follow the form when
   * `fields` or `schema` change and it is rebuilt.
   */
  readonly state = {
    /** The values, shaped as `submittedData` delivers them (no button data). */
    value: this.read(() => this.formService.values<T>(), {} as T),
    /** No field has an error. False while a `validateAsync` check is pending. */
    valid: this.read((f) => f.valid, true),
    /** The user changed a value since the form was built, filled, reset or submitted. */
    dirty: this.read((f) => f.dirty, false),
    /** The user has left at least one field, or a submit was attempted. */
    touched: this.read((f) => f.touched, false),
    /** An async validation is still in flight. */
    pending: this.read((f) => f.pending, false),
    /** The fields showing an error right now, with the text their inline error shows. */
    errors: this.read(() => this.formService.errors(), [] as FormError[]),
  };

  /**
   * The last 50 trigger traces, oldest first. Filled only while `[debug]` (or
   * `PREFORMS_DEBUG`) is on; the debug panel shows them.
   */
  get traces(): Signal<readonly TriggerTrace[]> {
    return this.formService.traces.asReadonly();
  }

  protected readonly formService = inject(FormService);
  private readonly destroy = inject(DestroyRef);
  private statusSub?: Subscription;
  private pristineSub?: Subscription;
  private valueSub?: Subscription;
  /** True while `[value]` is being written, so it is not echoed back through `valueChange`. */
  private applying = false;
  private stateSub?: Subscription;

  private readonly translation = inject(PREFORMS_FORM_TRANSLATION, { optional: true });
  private readonly changeDetector = inject(ChangeDetectorRef);

  constructor() {
    super();
    // Settings that only feed the form service. Applied in `ngOnInit` too, so they are in
    // place before the form is built and its load triggers run.
    effect(() => this.applySettings());
    effect(() => {
      const from = [this.formSchema(), this.errorSummary(), this.errorSummaryTitle()];
      untracked(() => {
        if (this.ready && from.some((x, i) => x !== this.builtFrom[i])) this.init();
      });
    });
    effect(() => {
      this.value();
      untracked(() => this.takeValueInput());
    });
    effect(() => {
      const on = this.isDisabled();
      untracked(() => {
        if (!this.ready || on === this.lastDisabled) return;
        this.lastDisabled = on;
        this.formService.setFormDisabled(on);
      });
    });
    effect(() => {
      this.warnOnUnload();
      untracked(() => this.ready && this.syncUnloadGuard());
    });
    this.destroy.onDestroy(() => this.window?.removeEventListener("beforeunload", this.onBeforeUnload));
    // A language change translates the fields on screen again, in place: no rebuild, so
    // nothing the user typed is lost.
    effect(() => {
      this.translation?.language?.();
      untracked(() => {
        if (!this.ready || !this.translation) return;
        retranslateFields(this.formService.fields, this.translation.translate, this.formSchema().id);
        this.tick.update((n) => n + 1);
        // `<preforms>` is OnPush: without this the fields keep showing the old texts.
        this.changeDetector.markForCheck();
      });
    });
  }

  private applySettings() {
    const timing = this.errorTiming();
    const hold = this.disableSubmitWhilePending();
    const readOnly = this.readonly() || !!this.formSchema().readonly;
    const debug = this.debug();
    const untrusted = !this.trusted();
    untracked(() => {
      this.formService.untrusted = untrusted;
      this.formService.errorTiming.set(timing);
      this.formService.holdSubmit.set(hold);
      this.formService.readOnly.set(readOnly);
      this.formService.setDebug(debug);
    });
  }

  /** Applies `[value]` when it changed since it was last applied. */
  private takeValueInput() {
    const value = this.value();
    if (value === this.lastValueInput) return;
    this.lastValueInput = value;
    this.writeValue(value);
  }

  private writeValue(value: unknown) {
    this.initialValue = value;
    // With `[(value)]` the parent hands back what `valueChange` just said: that is
    // not a new value, so it must not mark the form pristine or reset it.
    if (value && this.formService.form && !deepEqual(value, this.formService.values())) {
      this.applyInitialValue(value);
    }
  }

  /** @internal For `@preforms/angular/forms-interop`: render as a group inside the outer form. */
  embedInControl(): void {
    this.embeddedByControl.set(true);
  }

  /** @internal For `@preforms/angular/forms-interop`: the outer control's value. */
  writeControlValue(value: unknown): void {
    this.writeValue(value);
  }

  /** @internal For `@preforms/angular/forms-interop`: the outer control's disabled state. */
  setControlDisabled(on: boolean): void {
    this.disabledByControl.set(on);
  }

  /** Listens for unload only while `warnOnUnload` is on and the form is dirty. */
  private syncUnloadGuard() {
    if (this.warnOnUnload() && this.form.dirty) {
      this.window?.addEventListener("beforeunload", this.onBeforeUnload);
    } else {
      this.window?.removeEventListener("beforeunload", this.onBeforeUnload);
    }
  }

  /**
   * Shows errors the server reported after a submit, e.g. from a 422:
   * `f.setErrors({ email: "taken" })`. Keys are field `name`s (or `id`s). They show
   * at once, feed the error summary, and clear when the user edits that field.
   * Returns the keys that matched no field, for the caller to show elsewhere.
   */
  setErrors(errors: Record<string, string>): string[] {
    const unmatched = this.formService.setServerErrors(errors);
    if (unmatched.length < Object.keys(errors).length) {
      this.showSummary();
      this.focusFirstError();
      this.tick.update((n) => n + 1);
    }
    return unmatched;
  }

  /** Removes the errors `setErrors` showed. */
  clearErrors(): void {
    this.formService.clearServerErrors();
    if (this.summary().length) this.summary.set(this.formService.errors());
  }

  /**
   * Marks every field touched so each shows its error, without submitting. See
   * `FormService.touchAll`.
   */
  touchAll(): void {
    this.formService.touchAll();
    this.tick.update((n) => n + 1);
  }

  /** One field's state by `id` or `name`, as a copy. See `FormService.fieldState`. */
  fieldState(idOrName: string): FieldState | undefined {
    return this.formService.fieldState(idOrName);
  }

  /** The errors the summary lists; empty until a submit fails. */
  protected readonly summary = this.formService.summary;

  /** Embedded mode: native submit and reset would act on the outer form, so do it here. */
  protected onEmbeddedClick(event: Event): void {
    const button = event.target instanceof Element ? event.target.closest("button") : null;
    if (!button || button.formMethod === "dialog") return;
    if (button.type === "submit") {
      event.preventDefault();
      this.formService.submitted.set(true);
      this.touchAll();
    } else if (button.type === "reset") {
      this.onReset(event);
    }
  }

  /** HTML forms take only these; `patch` and `delete` are reported in the submit event instead. */
  protected get methodAttribute(): string | null {
    const method = this.formSchema().method;
    return method === "get" || method === "post" || method === "dialog" ? method : null;
  }

  /**
   * Angular lets a `method="dialog"` form submit natively, which closes its dialog. Call this
   * when a submit is refused, so an invalid form keeps its dialog open.
   */
  private keepDialogOpen(event: unknown): void {
    if (this.formSchema().method === "dialog" && event instanceof Event) event.preventDefault();
  }

  @FormEvent(FormEventType.REQUEST_RESET)
  onReset(event?: Event): void {
    event?.preventDefault();
    this.formService.reset();
    this.formService.submitted.set(false);
    this.summary.set([]);
    this.__eventService.emitFormEvent(FormEventType.RESET, { type: FormEventType.RESET });
  }

  @FormEvent(FormEventType.REQUEST_SUBMIT)
  onSubmit(event?: SubmitEvent | { sourceId?: string; skipValidation?: boolean }): void {
    const submitter = event && "submitter" in event ? event.submitter : null;
    const skipFromButton =
      submitter instanceof HTMLButtonElement && submitter.formNoValidate;
    // A trigger with `skipValidation` (autosave) asks for the same thing.
    const skipValidation =
      skipFromButton || (!!event && "skipValidation" in event && !!event.skipValidation);

    if (this.formService.submitBlocked()) {
      this.keepDialogOpen(event);
      return;
    }

    if (!skipValidation) {
      this.formService.submitted.set(true);
      this.formService.touchAll();
      this.form.updateValueAndValidity();
      if (this.isInvalid) {
        this.keepDialogOpen(event);
        this.showSummary();
        this.focusFirstError();
        return;
      }
    }
    this.summary.set([]);

    const fromButton = this.formService.getMetadata(event);
    // What the button does not set comes from the form, as in HTML.
    const meta = {
      ...fromButton,
      action: fromButton.action ?? this.formSchema().action ?? null,
      method: fromButton.method ?? this.formSchema().method ?? null,
      enctype: fromButton.enctype ?? this.formSchema().enctype ?? null,
      target: fromButton.target ?? this.formSchema().target ?? null,
    };

    // Angular's FormGroupDirective cancels the native submit because it reads
    // the form's method (not the submitter's), so a formmethod="dialog" button
    // would never dismiss its dialog. Do it here.
    // A form-level `method="dialog"` is left to the browser, which closes the dialog itself.
    if (fromButton.method === "dialog" && submitter instanceof HTMLButtonElement) {
      submitter.closest("dialog")?.close(submitter.value);
    }

    // A novalidate dialog button is a cancel: dismiss without submitting.
    if (skipFromButton && meta.method === "dialog") return;

    // Before the outputs, so a handler that navigates away finds the form clean.
    this.formService.markSaved();
    this.submitted.emit({
      ...this.formService.getEventPayload<T>(meta),
      ...(skipValidation ? { validated: false } : {}),
    });
    this.submittedData.emit(this.formService.values<T>(meta.buttonData));
    // After both outputs have read the values, so a field can drop single-use state.
    this.__eventService.emitFormEvent(FormEventType.SUBMIT, { type: FormEventType.SUBMIT });
  }

  @FieldEvent({ field: "*", type: FieldEventType.CHANGE })
  onFieldChange(e: FieldEventData) {
    this.fieldChange.emit(e);
  }

  /** Moves focus to the first field with an error, unless an error summary takes focus. */
  private focusFirstError() {
    if (!this.focusFirstInvalid() || hasErrorSummary(this.formService.fields)) return;
    const first = this.formService.errors()[0];
    if (first) this.formService.update(first.id, { focused: true });
  }

  /** Lists the current errors and, once the box is rendered, moves focus to it. */
  private showSummary() {
    // Cheap, and read only by an ErrorSummary field, so no need to know whether one exists.
    this.summary.set(this.formService.errors());
    // A box already on screen refocuses on this bump; a new one focuses itself.
    this.formService.summaryFocus.update((n) => n + 1);
  }

  ngOnInit() {
    this.ready = true;
    this.applySettings();
    this.takeValueInput();
    this.init();
  }

  private applyInitialValue(value: unknown) {
    this.applying = true;
    try {
      this.formService.setInitialValue(value);
    } finally {
      this.applying = false;
    }
  }

  private init() {
    const schema = this.formSchema();
    const summaryOn = this.errorSummary();
    const summaryTitle = this.errorSummaryTitle();
    this.builtFrom = [schema, summaryOn, summaryTitle];
    // A `<preforms>` inside another one (a dialog's content) sees only part of the definition,
    // so ids that live in the outer form look unknown. The outer form checks all of it.
    if (this.validate() && !this.parentForm && (typeof ngDevMode === "undefined" || ngDevMode)) {
      reportFormIssues(
        schema,
        PreformsRegistry.list().map((f) => f.type),
        this.reportedIssues,
      );
    }

    let fields = schema.fields;
    if (summaryOn && !hasErrorSummary(fields)) {
      fields = [new ErrorSummary({ title: summaryTitle }), ...fields];
    }

    if (this.translation) {
      fields = translateFields(fields, this.translation.translate, schema.id);
    }
    this.formService.init(fields);
    this.formService.setFormTriggers(schema.triggers);

    // Keep a shown summary current: a fixed error drops out of it.
    this.statusSub?.unsubscribe();
    this.summary.set([]);
    this.statusSub = this.form.statusChanges
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.summary().length) this.summary.set(this.formService.errors());
      });
    this.pristineSub?.unsubscribe();
    let pristine = this.form.pristine;
    this.pristineSub = this.form.events
      .pipe(filter((e) => e instanceof PristineChangeEvent), takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        // The group re-emits every control's flip, so act on the form's own state changing.
        if (this.form.pristine !== pristine) {
          pristine = this.form.pristine;
          const type = pristine ? FormEventType.BECOME_PRISTINE : FormEventType.BECOME_DIRTY;
          this.__eventService.emitFormEvent(type, { type });
        }
        this.syncUnloadGuard();
      });
    this.stateSub?.unsubscribe();
    this.stateSub = this.form.events
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => this.tick.update((n) => n + 1));
    this.lastDisabled = this.isDisabled();
    if (this.lastDisabled) this.formService.setFormDisabled(true);
    this.valueSub?.unsubscribe();
    this.valueSub = this.form.valueChanges
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (!this.applying) this.valueChange.emit(this.formService.values<T>());
      });
    if (this.initialValue) this.applyInitialValue(this.initialValue);
    this.tick.update((n) => n + 1);
    this.syncUnloadGuard();
  }
}
