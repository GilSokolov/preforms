import { ChangeDetectorRef, computed, DestroyRef, inject, Injectable, PLATFORM_ID, signal } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { defer, finalize, Observable, Subscription } from "rxjs";
import { AbstractControl, FormArray, FormControl, FormGroup } from "@angular/forms";
import {
  BaseTrigger,
  CrossFieldValidation,
  FetchMode,
  fetchProjection,
  FetchProjection,
  FieldArray,
  FieldEventData,
  FieldGroup,
  FormElement,
  FormEventType,
  FormField,
  FieldEventType,
  FieldTrigger,
  LoadTrigger,
  transform,
  TriggerContext,
  TriggerEngine,
  TriggerTrace,
} from "@preforms/ts";

import { PreformsSubmitEvent } from "../models/submit-payload.model";

import { SubmitMetadata } from "../models/submit-metadata";
import { PREFORMS_DEBUG, PREFORMS_FETCHER, PREFORMS_FETCH_POLICY } from "../tokens";
import { FetchPolicyOptions, isFetchAllowed, WEBSOCKET_SCHEMES } from "../utils/fetch-policy";
import { UNTRUSTED_FETCH_POLICY } from "../utils/restrict-untrusted";
import { untilDestroyed } from "../utils";
import { evaluateExpression } from "../utils/expression";
import { convertToNestedObject } from "../utils/convert-to-nested-object";
import { deepMerge } from "../utils/deep-merge";
import { PreformsEventService } from "./preforms-event.service";
import { FormFactoryService } from "./form-factory.service";
import { PreformsLoadAdapterRegistry } from "./preforms-load-adapter-registry";
import { FieldLookupResult, FormStateService } from "./form-state.service";
import { FormValidationService } from "./form-validation.service";
import { PREFORMS_VALIDATION_MESSAGES } from "../tokens/validation-messages.token";
import { describeErrors, ErrorTiming } from "../utils/validation-helpers";

/** One line of the error summary: the field's id and its error text. */
export interface FormError {
  id: string;
  message: string;
}

/** One field's state at a moment, as `FormService.fieldState` returns it. */
export interface FieldState {
  id: string;
  name?: string;
  value: unknown;
  /** The control's errors (rule errors and any `server` error), or `null`. */
  errors: Record<string, unknown> | null;
  valid: boolean;
  pending: boolean;
  touched: boolean;
  dirty: boolean;
  disabled: boolean;
}

/** A copy a caller can change; a value that cannot be cloned (a `FileList`) is returned as is. */
function copyValue(value: unknown): unknown {
  if (value === null || typeof value !== "object") return value;
  try {
    return structuredClone(value);
  } catch {
    return value;
  }
}

/** A form trigger on `init` with no `source`: it runs once for the form, not per field. */
function runsOnFormInit(trigger: FieldTrigger): boolean {
  // `concat`, not `flat`: the library builds against ES2018.
  return !trigger.source && ([] as unknown[]).concat(trigger.on).includes(FieldEventType.INIT);
}

/** `value` without its `undefined` entries, which a `transform` leaves for absent data. */
function withoutUndefined(value: unknown): unknown {
  if (!value || Object.getPrototypeOf(value) !== Object.prototype) return value;
  const result: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value as object)) {
    if (entry !== undefined) result[key] = withoutUndefined(entry);
  }
  return result;
}

/** The error key `setServerErrors` uses. */
const SERVER_ERROR = "server";

/**
 * @example
 * ```ts
 * import { Component, inject } from "@angular/core";
 * import { FormService } from "@preforms/angular/core";
 *
 * // Inside any field component of a <preforms> form:
 * @Component({ selector: "app-helper", template: "" })
 * export class HelperComponent {
 *   private readonly forms = inject(FormService);
 *
 *   showAllErrors() {
 *     this.forms.touchAll();
 *   }
 * }
 * ```
 */
@Injectable()
export class FormService implements TriggerContext {
  formId = `preforms-${crypto.randomUUID()}`;
  fields!: FormElement[];
  form!: FormGroup;

  /** The errors the `ErrorSummary` field lists; empty until a submit fails. */
  readonly summary = signal<FormError[]>([]);
  /** Bumped by a failed submit so a summary already on screen takes focus again. */
  readonly summaryFocus = signal(0);

  /** When fields start showing errors; set by `<preforms errorTiming>`. */
  readonly errorTiming = signal<ErrorTiming>("touched");
  /** In-flight `FETCH` and one-shot `load` requests per field id (see `isBusy`). */
  private readonly busyCounts = signal<Readonly<Record<string, number>>>({});

  /** True while a request that will fill or change this field is in flight. */
  isBusy(id: string | undefined): boolean {
    return !!id && (this.busyCounts()[id] ?? 0) > 0;
  }

  /** Marks `ids` busy until `request` answers, fails or is torn down. */
  private trackBusy<T>(ids: (string | undefined)[], request: Observable<T>): Observable<T> {
    const held = ids.filter((id): id is string => !!id);
    if (!held.length) return request;
    const bump = (by: number) =>
      this.busyCounts.update((counts) => {
        const next = { ...counts };
        for (const id of held) next[id] = (next[id] ?? 0) + by;
        return next;
      });
    return defer(() => {
      bump(1);
      return request.pipe(finalize(() => bump(-1)));
    });
  }

  /** In-flight `validateAsync` requests. */
  readonly validating = signal(0);
  /** In-flight `validateAsync` requests per source field id (see `isValidating`). */
  private readonly validatingCounts = signal<Readonly<Record<string, number>>>({});

  /** True while a `validateAsync` started by a change to this field is in flight. */
  isValidating(id: string | undefined): boolean {
    return !!id && (this.validatingCounts()[id] ?? 0) > 0;
  }

  private bumpValidating(id: string, by: number): void {
    this.validatingCounts.update((counts) => ({ ...counts, [id]: (counts[id] ?? 0) + by }));
  }
  /** Opt-in (`<preforms disableSubmitWhilePending>`): hold submit while validating. */
  readonly holdSubmit = signal(false);
  /** True while submit must wait for an async validation to finish. */
  readonly submitBlocked = computed(() => this.holdSubmit() && this.validating() > 0);
  /** Opt-in (`<preforms readonly>`): nothing can be edited, values still submit. */
  readonly readOnly = signal(false);
  /** True once a submit has been attempted (validation ran); cleared by reset. */
  readonly submitted = signal(false);

  /** The request in flight per trigger key (see `fetch`). */
  private inFlight = new Map<string, Subscription>();

  private untilDestroyed = untilDestroyed();

  private defaultValues: unknown;

  /** Per mounted array: makes its rows match a value (see `registerRows`). */
  private rowSyncs = new Map<FormArray, (value: unknown[]) => void>();
  /** Row values for arrays that are not mounted yet; the array takes its own on mount. */
  private pendingRows = new Map<FormArray, unknown[]>();
  /** Arrays whose first mount already folded their rows into `defaultValues`. */
  private seenArrays = new WeakSet<FormArray>();

  private eventService = inject(PreformsEventService);
  private stateService = inject(FormStateService);
  private factoryService = inject(FormFactoryService);
  private validationService = inject(FormValidationService);

  private adapterRegistry = inject(PreformsLoadAdapterRegistry);

  private triggerEngine = new TriggerEngine(this);
  /** The form's own `schema.triggers` (see `setFormTriggers`). */
  private formTriggers: FieldTrigger[] = [];
  /** `load` subscriptions the form's own triggers opened; closed when they are replaced. */
  private formLoads: Subscription[] = [];
  private formInit?: ReturnType<typeof setTimeout>;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly appDebug = inject(PREFORMS_DEBUG, { optional: true });
  private readonly fetcher = inject(PREFORMS_FETCHER, { optional: true });
  private readonly fetchPolicy = inject(PREFORMS_FETCH_POLICY, { optional: true });
  private readonly messages = inject(PREFORMS_VALIDATION_MESSAGES, { optional: true });
  private cd = inject(ChangeDetectorRef);

  constructor() {
    this.setDebug(undefined);
    this.handleEvents();
    this.handleFormEvents();
    // Drop pending `debounce` timers, so a trigger cannot fire after the form is gone.
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.formInit);
      this.triggerEngine.destroy();
    });
  }

  /**
   * Sets the form's own triggers (`schema.triggers`). They run for the form events
   * `submit`, `reset`, `becomeDirty` and `becomePristine`, and for any field's events
   * (`source` narrows which fields). A trigger that would act on a field needs a `target`:
   * with no owning field there is no "self". A `submit` that runs on `submit` would loop.
   * Both are dropped with a warning in development.
   *
   * On `init`, a trigger without a `source` runs once, when the form is ready (in the
   * browser only). Calling this again closes the `load` subscriptions of the earlier ones.
   */
  setFormTriggers(triggers: BaseTrigger[] | undefined) {
    const needsTarget = ["update", "toggle", "validate"];
    this.formTriggers = ((triggers ?? []) as FieldTrigger[]).filter((trigger) => {
      const problem =
        needsTarget.includes(trigger.do) && !trigger.target
          ? `"${trigger.do}" needs a target`
          : trigger.do === "submit" && ([] as unknown[]).concat(trigger.on).includes(FormEventType.SUBMIT)
            ? 'a "submit" that runs on "submit" would loop'
            : undefined;
      if (problem && (typeof ngDevMode === "undefined" || ngDevMode)) {
        console.warn(`[preforms] form trigger ignored: ${problem}`, trigger);
      }
      return !problem;
    });

    clearTimeout(this.formInit);
    this.formLoads.splice(0).forEach((load) => load.unsubscribe());
    // `once` is left out: the run is already once, and a rebuilt form has to load again.
    const onInit = this.formTriggers.filter(runsOnFormInit).map((t) => ({ ...t, once: false }));
    if (!onInit.length || !this.isBrowser) return;
    this.formInit = setTimeout(() =>
      this.triggerEngine.runFieldTriggers(onInit, {
        type: FieldEventType.INIT,
        id: "",
        name: "",
        value: undefined,
      }),
    );
  }

  /** Runs the form's triggers for the form events no field event stands for. */
  private handleFormEvents() {
    for (const type of [
      FormEventType.SUBMIT,
      FormEventType.RESET,
      FormEventType.BECOME_DIRTY,
      FormEventType.BECOME_PRISTINE,
    ]) {
      this.eventService
        .onFormEvent(type)
        .pipe(this.untilDestroyed())
        .subscribe(() => {
          if (!this.formTriggers.length) return;
          this.triggerEngine.runFieldTriggers(this.formTriggers, {
            type: type as FieldEventData["type"],
            id: "",
            name: "",
            value: undefined,
          });
        });
    }
  }

  /** The last trigger traces, oldest first; filled only while debugging is on. */
  readonly traces = signal<readonly TriggerTrace[]>([]);

  /**
   * Turns trigger tracing on or off; `undefined` follows `PREFORMS_DEBUG`. Each trigger
   * that matches an event is logged with `console.debug` and kept in `traces` (the last
   * 50). Off, nothing is built or logged.
   */
  setDebug(on: boolean | undefined) {
    this.triggerEngine.trace = (on ?? this.appDebug)
      ? (e) => {
          console.debug(
            `[preforms] ${e.fieldId || "(form)"} ${e.event} → ${e.trigger ? `${e.trigger}: ` : ""}${e.action}` +
              `${e.target ? `(${(Array.isArray(e.target) ? e.target : [e.target]).join(", ")})` : ""} · ${e.outcome}`,
          );
          this.traces.update((all) => [...all, e].slice(-50));
        }
      : undefined;
  }

  get isValid(): boolean {
    return this.form.valid;
  }

  /**
   * Every registered field that is showing an error, in registration order, with
   * the text its inline error shows. Backs the error summary.
   */
  errors(): FormError[] {
    // A loop, not `flatMap`: the library builds against ES2018.
    const errors: FormError[] = [];
    for (const { field, control } of this.stateService.entries()) {
      const message = describeErrors(
        field,
        control,
        this.errorTiming(),
        this.submitted(),
        this.messages,
      );
      if (message) errors.push({ id: field.id, message });
    }
    return errors;
  }

  /**
   * One field's state right now, found by `id` or, failing that, `name`: a plain copy, so
   * changing it does not touch the form. `undefined` when no field matches. It is a
   * snapshot, not a stream: for changes use `@FieldEvent`.
   */
  fieldState(idOrName: string): FieldState | undefined {
    const hit =
      this.stateService.get(idOrName) ??
      this.stateService.entries().find(({ field }) => field.name === idOrName);
    if (!hit) return undefined;
    const { field, control } = hit;
    return {
      id: field.id,
      name: field.name,
      value: copyValue(control.value),
      errors: control.errors ? { ...control.errors } : null,
      valid: control.valid,
      pending: control.pending,
      touched: control.touched,
      dirty: control.dirty,
      disabled: control.disabled,
    };
  }

  /** @internal The control registered for a field id, for an output field's row lookup. */
  controlOf(id: string): AbstractControl | undefined {
    return this.stateService.get(id)?.control;
  }

  values<T = Record<string, unknown>>(
    buttonData: Record<string, unknown> = {},
  ): T {
    return { ...convertToNestedObject(this.form.value), ...buttonData };
  }

  /**
   * @internal A trigger's `{ when }` condition, in the same sandbox as an output's
   * calculation. Disabled fields are read too, and in an array row the row's own fields
   * go by name.
   */
  evaluate(expression: string, fieldId?: string): unknown {
    let row = fieldId ? this.controlOf(fieldId) : undefined;
    while (row?.parent && !(row.parent instanceof FormArray)) row = row.parent;

    const values = convertToNestedObject(this.form.getRawValue()) as Record<string, unknown>;
    return evaluateExpression(
      expression,
      row?.parent ? { ...values, ...row.getRawValue() } : values,
    );
  }

  getFormData(buttonData?: Record<string, unknown>): FormData {
    const values = this.values(buttonData);
    // Build FormData
    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      if (value instanceof File) {
        formData.append(key, value);
      } else if (Array.isArray(value) && value.length && value.every((f) => f instanceof File)) {
        // Multiple files: append as an array
        value.forEach((file) => formData.append(`${key}[]`, file));
      } else if (value != null) {
        formData.append(key, String(value));
      }
    });

    return formData;
  }

  open(target: string): void {
    this.eventService.emitFormEvent(FormEventType.OPEN_DIALOG, {
      target,
    });
  }

  close(target: string): void {
    this.eventService.emitFormEvent(FormEventType.CLOSE_DIALOG, {
      target,
    });
  }

  update(
    ids: string | string[],
    patch: Partial<FormElement> & { value?: unknown },
  ): void {
    const idList = Array.isArray(ids) ? ids : [ids];
    idList.forEach((id: string) => {
      const res = this.stateService.get(id);
      if (res) this.setState(res, patch);
    });
  }

  /**
   * Shows errors the server reported, one message per field, keyed by the field's
   * `name` (or `id`). Returns the keys that matched no field. A field's own rule
   * errors stay; the message is added as a `server` error, shown at once whatever
   * the error timing, and dropped by the field's next edit.
   */
  /**
   * The control at a path in the form's value: `address.city` for a field in a group,
   * `items.0.name` (or `items[0].name`) for one in an array row.
   */
  controlAt(path: string): AbstractControl | undefined {
    return this.form?.get(path.replace(/\[(\d+)\]/g, ".$1").replace(/^\./, "")) ?? undefined;
  }

  setServerErrors(errors: Record<string, string>): string[] {
    const entries = this.stateService.entries();
    const unmatched: string[] = [];
    let any = false;

    for (const [key, message] of Object.entries(errors)) {
      // A field's `name` or `id`, else its place in the value (`address.city`).
      const byPath = key.includes(".") || key.includes("[") ? this.controlAt(key) : undefined;
      const hit =
        entries.find(({ field }) => field.name === key) ??
        entries.find(({ field }) => field.id === key) ??
        (byPath ? entries.find(({ control }) => control === byPath) : undefined);
      if (!hit || hit.control.disabled) {
        unmatched.push(key);
        continue;
      }
      this.update(hit.field.id, { errors: { [SERVER_ERROR]: { message } } });
      any = true;
    }

    if (any) this.submitted.set(true);
    return unmatched;
  }

  /** Removes the errors `setServerErrors` added; rule errors stay. */
  clearServerErrors(): void {
    for (const { control } of this.stateService.entries()) {
      if (!control.errors || !(SERVER_ERROR in control.errors)) continue;
      const rest = { ...control.errors };
      delete rest[SERVER_ERROR];
      control.setErrors(Object.keys(rest).length ? rest : null);
    }
  }

  /**
   * Marks every field touched, so each one shows its error under the default error
   * timing, without submitting. A submit attempt (which also reveals errors under the
   * `submit` timing) is a separate thing: this does not set it.
   */
  touchAll(): void {
    this.form.markAllAsTouched();
  }

  submit(sourceId?: string, options?: { skipValidation?: boolean }): void {
    this.eventService.emitFormEvent(FormEventType.REQUEST_SUBMIT, {
      sourceId,
      ...(options?.skipValidation ? { skipValidation: true } : {}),
    });
  }

  fetch(
    url: string,
    mode: FetchMode,
    mapper?: FetchProjection,
    id?: string,
    validating = false,
    key?: string,
    validatingId?: string,
  ): void {
    if (!this.fetcher) return;
    if (!this.isAllowed(url)) return;

    // A newer request from the same trigger makes the one in flight stale: cancel it, so
    // a slow old answer cannot land after a newer one (switchMap).
    if (key) this.inFlight.get(key)?.unsubscribe();

    if (validating) this.validating.update((n) => n + 1);
    const announce = validating ? validatingId : undefined;
    if (announce) this.bumpValidating(announce, 1);
    let sub: Subscription | undefined;
    sub = this.trackBusy([id], this.fetcher(url))
      .pipe(
        // Runs on response, error, cancel and teardown, so a failed request never locks submit.
        finalize(() => {
          if (validating) this.validating.update((n) => n - 1);
          if (announce) this.bumpValidating(announce, -1);
          if (key && this.inFlight.get(key) === sub) this.inFlight.delete(key);
        }),
        this.untilDestroyed(),
      )
      .subscribe({
        next: (res: unknown) => {
          const mapFn = mapper ? (r: unknown) => fetchProjection(r, mapper) : undefined;
          this.applyResponse(res, mode, mapFn, id);
        },
        error: (err) => console.error(`Preforms request to "${url}" failed.`, err),
      });
    // A synchronous fetcher has already finished (and run finalize) by here.
    if (key && !sub.closed) this.inFlight.set(key, sub);
  }

  /** Set from `<preforms [trusted]="false">`: with no app policy, nothing may be fetched. */
  untrusted = false;

  /** The app's fetch policy; an untrusted form with none gets the closed one. */
  get effectivePolicy(): FetchPolicyOptions | null {
    return this.fetchPolicy ?? (this.untrusted ? UNTRUSTED_FETCH_POLICY : null);
  }

  /** Applies the optional fetch policy. A blocked URL is reported and never requested. */
  private isAllowed(url: string, schemes?: readonly string[]): boolean {
    const policy = this.effectivePolicy;
    if (!policy || isFetchAllowed(url, policy, schemes)) {
      return true;
    }

    console.error(
      `Preforms blocked a request to "${url}": its host is not in the fetch policy's allowedHosts.`,
    );
    return false;
  }

  load(trigger: LoadTrigger, id?: string) {
    if (
      "url" in trigger &&
      !this.isAllowed(
        trigger.url,
        trigger.protocol === "websocket" ? WEBSOCKET_SCHEMES : undefined,
      )
    ) {
      return;
    }

    const adapter = this.adapterRegistry.get(trigger.protocol);

    const request = adapter.execute(trigger, this.values());
    // A websocket stays open, so it never "finishes loading": only one-shot loads are busy.
    const tracked = trigger.protocol === "websocket" ? request : this.trackBusy([id], request);

    const subscription = tracked
      .pipe(this.untilDestroyed())
      .subscribe((res: unknown) => {
        const mapFn = trigger.transform ? (r: unknown) => transform(trigger.transform!, r) : undefined;
        this.applyResponse(res, trigger.mode || "replace", mapFn, id);
      });
    // No id: one of the form's own triggers asked.
    if (!id) this.formLoads.push(subscription);
  }

  private applyResponse(
    res: unknown,
    mode: FetchMode,
    mapFn?: (res: unknown) => unknown,
    id?: string,
  ): void {
    if (mode === "values") {
      this.applyValues(withoutUndefined(mapFn ? mapFn(res) : res));
    } else {
      this.onDataReady(this.normalizeResponse(res, mapFn, id), mode);
    }
  }

  /** `mode: "values"`: sets the values `value` names, and nothing else about the fields. */
  private applyValues(value: unknown): void {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      console.error('Preforms mode "values" needs an object of field values, got:', value);
      return;
    }
    this.syncRows(this.form, value);
    this.form.patchValue(value);

    for (const { field, control } of this.stateService.entries()) {
      if (!(control instanceof FormControl)) continue;
      let entry: any = value;
      for (const key of this.pathOf(control) ?? [""]) entry = entry?.[key];
      // As `update` does, so triggers that follow a value see it change.
      if (entry !== undefined) this.emitFieldEvent(FieldEventType.INPUT, field, entry);
    }
    this.cd.detectChanges();
  }

  validate(id: string, validation: CrossFieldValidation): void {
    const source = this.stateService.get(id);
    // `compareTo` is a field id, or a path in the value (`address.zip`).
    const compareTo =
      this.stateService.get(validation.compareTo)?.control ?? this.controlAt(validation.compareTo);

    if (source && compareTo)
      this.validationService.validate(source.control, validation, compareTo.value);
  }

  toggle(ids: string[], props: ("hidden" | "disabled" | "required")[]): void {
    ids.forEach((id: string) => {
      const res = this.stateService.get(id);
      if (!res) return;

      const state: Record<string, boolean> = {};

      props.forEach((prop) => (state[prop] = !res.field[prop]));

      this.setState(res, state);
    });
  }

  init(fields: FormElement[]): FormGroup {
    this.stateService.clear();
    const form = this.factoryService.build(fields);

    this.form = form;

    this.fields = this.sortFields(fields);

    this.defaultValues = this.values();

    this.cd.detectChanges();

    return form;
  }

  /**
   * Disables or enables every control (`<preforms [disabled]>`). Turning it off keeps
   * a field disabled that is disabled in its own config or by `update`/`toggle`.
   */
  setFormDisabled(on: boolean) {
    if (on) {
      this.form.disable({ emitEvent: false });
    } else {
      this.form.enable({ emitEvent: false });
      for (const { field, control } of this.stateService.entries()) {
        if (field.disabled) control?.disable({ emitEvent: false });
      }
    }
    this.form.updateValueAndValidity();
  }

  /**
   * A mounted field array calls this to have its rows follow `setInitialValue` and `reset()`.
   * `sync` makes the rows match an array value. Returns the rows waiting for this array (a
   * value applied before it mounted), `undefined` when none, and an unregister function.
   */
  registerRows(array: FormArray, sync: (value: unknown[]) => void) {
    this.rowSyncs.set(array, sync);
    const pending = this.pendingRows.get(array);
    this.pendingRows.delete(array);
    return {
      pending,
      unregister: () => this.rowSyncs.delete(array),
    };
  }

  /**
   * Called once an array has built its starting rows: they belong to the state `reset()`
   * returns to, as an array's rows do not exist when the form is first built.
   */
  rowsSeeded(array: FormArray) {
    if (this.seenArrays.has(array)) return;
    this.seenArrays.add(array);
    const path = this.pathOf(array);
    if (!path || !this.defaultValues || typeof this.defaultValues !== "object") return;
    const defaults = structuredClone(this.defaultValues) as Record<string, unknown>;
    let target: any = defaults;
    path.slice(0, -1).forEach((key) => (target = target?.[key]));
    if (target && typeof target === "object") {
      target[path[path.length - 1]] = structuredClone(array.value);
      this.defaultValues = defaults;
    }
  }

  private pathOf(control: AbstractControl): (string | number)[] | undefined {
    const path: (string | number)[] = [];
    for (let c: AbstractControl = control; c.parent; c = c.parent) {
      const parent = c.parent;
      const key =
        parent instanceof FormArray
          ? parent.controls.indexOf(c)
          : Object.keys(parent.controls).find((k) => (parent.controls as any)[k] === c);
      if (key === undefined || key === -1) return undefined;
      path.unshift(key);
    }
    return path;
  }

  /** Makes every array's rows match `value`, outer arrays first. A missing key is left alone. */
  private syncRows(control: AbstractControl, value: unknown) {
    if (control instanceof FormArray) {
      if (!Array.isArray(value)) return;
      const sync = this.rowSyncs.get(control);
      if (sync) sync(value);
      else this.pendingRows.set(control, value);
      control.controls.forEach((row, i) => this.syncRows(row, value[i]));
    } else if (control instanceof FormGroup && value && typeof value === "object") {
      for (const [key, child] of Object.entries(control.controls)) {
        if (key in value) this.syncRows(child, (value as Record<string, unknown>)[key]);
      }
    }
  }

  /** Patches the form and makes the result the state that `reset()` returns to. */
  setInitialValue(value: unknown) {
    this.syncRows(this.form, value);
    this.form.patchValue(value as object);
    this.form.markAsPristine();
    this.defaultValues = this.values();
  }

  /** The values went out: nothing is unsaved any more (`dirty` turns false). */
  markSaved() {
    this.form.markAsPristine();
  }

  reset() {
    this.syncRows(this.form, this.defaultValues);
    this.form.reset(this.defaultValues);
  }

  getEventPayload<T = Record<string, undefined>>(
    meta: SubmitMetadata = {},
  ): PreformsSubmitEvent<T> {
    const { action, method, enctype, target, buttonData } = meta;
    return {
      data: this.getFormData(buttonData),
      raw: this.values(buttonData),
      action,
      method,
      enctype,
      target,
    };
  }

  emitFieldEvent(
    type: FieldEventType | `custom:${string}`,
    field: FormElement,
    value: unknown,
  ) {
    const fieldKey = (field as FieldGroup | FieldArray | FormField).key;
    const event: FieldEventData = {
      type,
      id: field.id,
      name: field.name || fieldKey || field.id,
      value,
    };

    this.eventService.emitFieldEvent(event);
  }

  onDataReady(fields: FormElement[], mode: FetchMode): void {
    switch (mode) {
      case "patch":
        fields.forEach((field) => this.patchField(field));

        break;

      case "replace":
        this.init(fields);
        break;

      case "merge":
        this.mergeFields(fields);
        break;
    }
  }

  getMetadata(event?: SubmitEvent | { sourceId?: string; skipValidation?: boolean }): SubmitMetadata {
    if (event && "sourceId" in event) {
      // Submit requested by a trigger: describe the source button from its config.
      const field = event.sourceId
        ? this.stateService.get(event.sourceId)?.field
        : undefined;
      // Only a button is a submitter: a text field whose trigger submits must not add
      // its own name to the data (that would overwrite its value).
      if (!field || field.kind !== "button") return {};
      const name = "name" in field ? (field.name as string) : undefined;
      if (!name) return {};
      const value = "value" in field ? (field.value as unknown) : undefined;

      return {
        buttonData: { [name]: (value as string | boolean) || true },
        action: ("formaction" in field ? (field.formaction as string) : null) ?? null,
        method: ("formmethod" in field ? (field.formmethod as string) : null) ?? null,
        enctype: ("formenctype" in field ? (field.formenctype as string) : null) ?? null,
        target: ("formtarget" in field ? (field.formtarget as string) : null) ?? null,
      };
    }

    const submitter = (event as SubmitEvent | undefined)?.submitter;

    if (submitter instanceof HTMLButtonElement) {
      const name = submitter?.getAttribute("name");
      const value = submitter?.getAttribute("value");
      const buttonData = name ? { [name]: value || true } : undefined;
      const action = submitter?.getAttribute("formaction");
      const method = submitter?.getAttribute("formmethod");
      const enctype = submitter.getAttribute("formenctype");
      const target = submitter.getAttribute("formtarget");

      return {
        buttonData,
        action,
        method,
        enctype,
        target,
      };
    }

    return {};
  }

  private mergeFields(fields: FormElement[]) {
    const uniqueFields: FormElement[] = [];

    fields.forEach((field) => {
      const existing = this.stateService.get(field.id);

      if (existing) {
        this.patchField(field);
      } else {
        uniqueFields.push(field);
      }
    });

    if (!this.form) {
      this.init(uniqueFields);
      return;
    }

    const group = this.factoryService.build(uniqueFields);

    Object.entries(group.controls).forEach(([key, ctrl]) => {
      this.form.registerControl(key, ctrl);
    });

    this.fields = this.sortFields([...this.fields, ...uniqueFields]);

    this.cd.detectChanges();
  }

  private patchField(field: FormElement) {
    const existing = this.stateService.get(field.id);

    if (existing) this.setState(existing, field);

    this.cd.detectChanges();
  }

  private setState(res: FieldLookupResult, state: Partial<FormElement>) {
    const control = res.control;
    const nextField = deepMerge({ ...res.field }, state) as FormElement;

    if (control) {
      this.validationService.setValidators(control, nextField.kind, nextField);

      if (state["disabled"] !== undefined)
        state["disabled"] ? control.disable() : control.enable();
      if (state["value"] !== undefined) control.patchValue(state["value"]);

      if (state.value !== undefined) {
        this.emitFieldEvent(FieldEventType.INPUT, res.field, state.value);
      }

      control.updateValueAndValidity();

      // Revalidating just rebuilt the rule errors: add to them, never replace them. A
      // reported error is shown at once, whatever the error timing.
      if (state.errors) {
        control.setErrors({ ...control.errors, ...state.errors });
        control.markAsTouched();
      }
    }

    // update config state for props like hidden and others that do not exist on AbstractControl
    deepMerge(res.field, state);

    this.cd.detectChanges();
  }

  private handleEvents() {
    this.eventService
      .onFormFieldEvent("*.*")
      .pipe(this.untilDestroyed())
      .subscribe((e) => {
        this.emitFormLevel(e);

        if (this.formTriggers.length) {
          const triggers =
            e.type === FieldEventType.INIT
              ? this.formTriggers.filter((t) => !runsOnFormInit(t))
              : this.formTriggers;
          this.triggerEngine.runFieldTriggers(triggers, e, e.id);
        }

        const listeners = this.stateService.getListeners(e.id);

        if (listeners) {
          listeners.forEach((l) => {
            this.triggerEngine.runFieldTriggers(
              l.field.triggers as FieldTrigger[],
              { ...e, id: l.field.id },
              e.id,
            );
          });
        }

        const res = this.stateService.get(e.id);

        if (!res) return;

        if (res.field.triggers) {
          this.triggerEngine.runFieldTriggers(res.field.triggers, e);
        }
      });
  }

  /**
   * Mirrors a field event as the form event `@FormEvent` documents, with the field's name
   * as `fieldKey`: an input is a form `change`, focus and blur pass through.
   */
  private emitFormLevel(e: FieldEventData) {
    const type =
      e.type === FieldEventType.INPUT
        ? FormEventType.CHANGE
        : e.type === FieldEventType.FOCUS
          ? FormEventType.FOCUS
          : e.type === FieldEventType.BLUR
            ? FormEventType.BLUR
            : undefined;
    if (!type) return;
    this.eventService.emitFormEvent(type, {
      type,
      fieldKey: e.name,
      ...(type === FormEventType.CHANGE ? { value: e.value } : {}),
    });
  }

  private sortFields(fields: FormElement[]) {
    return [...fields].sort(
      (a, b) => (a.order || Infinity) - (b.order || Infinity),
    );
  }

  private normalizeResponse(
    res: unknown,
    mapFn?: (res: unknown) => unknown,
    id?: string,
  ): FormElement[] {
    const result = mapFn
      ? mapFn(res)
      : (res as Partial<FormElement> | Partial<FormElement>[]);

    const fields = Array.isArray(result) ? result : [result];

    return fields.map((field: Partial<FormElement>) => {
      const existing = field.id ? (this.stateService.get(field.id)?.field ?? {}) : {};

      return { id, ...existing, ...field } as FormElement;
    });
  }
}
