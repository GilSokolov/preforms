import { ComparisonOperator } from "../comparison-operator";
import { CrossFieldValidation } from "./cross-field-validation";
import { FieldEventType } from "../events/field-event-data";
import { FormElementConfig } from "./form-element";
import { SchemaNode } from "../../utils/transform";
import { FormEventType } from "../events";
import { FormSchemaConfig } from "../../schema";
import { FieldUIState } from "./ui-config";

export type OneOrMany<T> = T | T[];

export type ToggleProps = (keyof Pick<
  FieldUIState,
  "checked" | "disabled" | "hidden" | "multiple" | "readonly" | "required" | "autofocus"
>)[];

export type FieldState<T> = Partial<FormElementConfig<T>> & {
  value?: T;
};

export interface ConditionContext {
  values(): object;
  /**
   * Evaluates a `{ when }` condition's expression for the field that owns the trigger.
   * The renderer supplies it (`@preforms/angular` does), as this package interprets no
   * expressions of its own.
   */
  evaluate?(expression: string, fieldId?: string): unknown;
}

export type ConditionValue<T> =
  | OneOrMany<T>
  | {
      operator: ComparisonOperator | `${ComparisonOperator}`;
      /** What to compare against. Not needed for `empty` and `notEmpty`. */
      value?: OneOrMany<T>;
      /**
       * The key (or dotted path, such as `address.country`) of the field to test. Without it
       * the condition tests the value that fired the trigger. This is what lets a condition
       * written as JSON look at another field, as a function does with `ctx.values()`.
       */
      field?: string;
    }
  | {
      /**
       * An expression over the form's values, such as `"p1.left === 0 || p2.left === 0"`.
       * The condition passes when it is truthy. It is interpreted in the same sandbox as an
       * `OutputField` calculation, never compiled; in an array row it sees the row's own
       * fields by name.
       */
      when: string;
    }
  | ((ctx: ConditionContext) => boolean);

/**
 * Actions that can be performed when a trigger fires.
 * Enum keys are SCREAMING_SNAKE_CASE for developer clarity.
 * Enum values are camelCase strings used in configs and JSON (the old snake_case strings still work, see `canonicalAction`).
 *
 * @example
 * ```ts
 * import { FieldEventType, TextField, TriggerAction } from "@preforms/ts";
 *
 * new TextField({
 *   key: "code",
 *   triggers: [{ on: FieldEventType.CHANGE, do: TriggerAction.VALIDATE_ASYNC, fetchUrl: "/api/check/$value" }],
 * });
 * ```
 */
export enum TriggerAction {
  UPDATE = "update",
  FETCH = "fetch",
  SUBMIT = "submit",
  RESET = "reset",
  VALIDATE = "validate",
  LOAD = "load",
  VALIDATE_ASYNC = "validateAsync",
  TOGGLE = "toggle",
  OPEN_DIALOG = "openDialog",
  CLOSE_DIALOG = "closeDialog",
  EMIT = "emit",
}

export type TriggerEvent =
  | FieldEventType
  | `${FieldEventType}`
  | FormEventType
  | `${FormEventType}`
  | `custom:${string}`;

/**
 * Base trigger interface
 */
export interface BaseTrigger<T = any> {
  on: OneOrMany<TriggerEvent>; // event, or events, that trigger this action
  do: TriggerAction | `${TriggerAction}`; // the operation to perform
  target?: OneOrMany<string>; // which field(s) to affect; defaults to self
  source?: OneOrMany<string>; // which field(s) to listen;
  condition?: ConditionValue<T>; // optional conditional trigger
  id?: string; // optional unique identifier for debugging
  priority?: number; // optional execution order
  debounce?: number; // throttling in complex forms
  once?: boolean; // optional, true = fire only once
}

/**
 * What a `fetch` or `load` does with the answer. `patch`, `replace` and `merge` take field
 * definitions. `values` takes plain data, such as `{ bid: 1.1, ask: 1.2 }`, and only sets the
 * values of the fields its keys name; other keys are ignored.
 */
export type FetchMode = "patch" | "replace" | "merge" | "values";

export type FetchProjection =
  | {
      target: string;
      select: string; // primitive array
      source?: string;
    }
  | {
      target: string;
      select: Record<string, string>; // map properties
      source?: string;
    };

/**
 * Trigger to fetch data from an endpoint
 */
export interface FetchTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.FETCH | `${TriggerAction.FETCH}`;
  fetchUrl: string; // endpoint to fetch data from
  mode?: FetchMode;
  projection?: FetchProjection;
}

/**
 * Trigger to fetch validations from an endpoint
 */
export interface ValidateAsyncTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.VALIDATE_ASYNC | `${TriggerAction.VALIDATE_ASYNC}`;
  fetchUrl: string; // endpoint to fetch data from
}

/**
 * Trigger to update the field's internal state
 */
export interface UpdateTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.UPDATE | `${TriggerAction.UPDATE}`;
  // Record<any, any> allows patching properties on user-defined custom field types that extend FormField
  state: Partial<FormElementConfig<T> & Record<any, any> & { value: any }>;
  /**
   * The state to apply when `condition` does not pass, so one trigger covers both
   * outcomes: `state: { hidden: true }, else: { hidden: false }`. Without a condition it
   * is never used.
   */
  else?: Partial<FormElementConfig<T> & Record<any, any> & { value: any }>;
}

/**
 * Trigger to toggle field properties
 */
export interface ToggleTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.TOGGLE | `${TriggerAction.TOGGLE}`;
  toggle: ToggleProps;
}

/**
 * Trigger to perform cross-field validation
 */
export interface ValidateTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.VALIDATE | `${TriggerAction.VALIDATE}`;
  validation: CrossFieldValidation;
}

/**
 * Trigger to submit the form
 */
export interface SubmitTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.SUBMIT | `${TriggerAction.SUBMIT}`;
  /**
   * Submit without validating: no errors are shown and an invalid form goes through, as
   * with a `formnovalidate` button. With `on: "change"` and a `debounce` this is autosave.
   * The `submitted` event then has `validated: false`.
   */
  skipValidation?: boolean;
}

/**
 * Trigger to reset the form
 */
export interface ResetTrigger<T = any> extends BaseTrigger<T> {
  do: TriggerAction.RESET | `${TriggerAction.RESET}`;
  // additional properties like reset target could be added here
}

/**
 * Trigger interface specific for Dialog
 */
export interface DialogTrigger<T = any> extends BaseTrigger<T> {
  do:
    | TriggerAction.OPEN_DIALOG
    | TriggerAction.CLOSE_DIALOG
    | `${TriggerAction.OPEN_DIALOG}`
    | `${TriggerAction.CLOSE_DIALOG}`;
  target: string;
}

export interface LoadTriggerBase<T = unknown> extends BaseTrigger<T> {
  do: TriggerAction.LOAD | `${TriggerAction.LOAD}`;
  mode?: FetchMode;
  transform?: Record<string, SchemaNode | Record<string, any>>;
}

/**
 * Load data from a remote source
 */
export interface NetworkLoadTrigger<T = unknown> extends LoadTriggerBase<T> {
  protocol: "http" | "graphql" | "websocket";
  url: string;
  query?: string;
  event?: string;
  params?: Record<string, unknown>;
  method?: "GET" | "POST";
  body?: unknown;
}

/**
 * Load data from a local source
 */
export interface LocalLoadTrigger<T = unknown> extends LoadTriggerBase<T> {
  protocol: "storage" | "memory";
  key: string;
  params?: Record<string, unknown>;
}

export type LoadTrigger<T = unknown> =
  | NetworkLoadTrigger<T>
  | LocalLoadTrigger<T>;

/**
 * Union of all possible triggers for a form field
 */
export type FieldTrigger<T = any> =
  | FetchTrigger<T>
  | UpdateTrigger<T>
  | ToggleTrigger<T>
  | ValidateTrigger<T>
  | SubmitTrigger<T>
  | ResetTrigger<T>
  | DialogTrigger<T>
  | ValidateAsyncTrigger<T>
  | LoadTrigger<T>;
