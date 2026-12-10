import { CrossFieldValidation } from "./cross-field-validation";
import { FetchProjection, FetchMode, LoadTrigger, ToggleProps } from "./triggers";
import { FieldUIState } from "./ui-config";

export interface TriggerContext {
  values(): object;
  /** Evaluates a `{ when }` condition. Without it such a trigger does not run. */
  evaluate?(expression: string, fieldId?: string): unknown;
  /** `sourceId` is the field (e.g. a button) whose trigger requested the submit. */
  submit(sourceId?: string, options?: { skipValidation?: boolean }): void;
  reset(): void;
  fetch(
    url: string,
    mode: FetchMode,
    mapper?: FetchProjection,
    id?: string,
    /** True for `validateAsync`: the request is a validation, so a form can wait on it. */
    validating?: boolean,
    /** Names the trigger making the request: a newer request with the same key cancels the one in flight. */
    key?: string,
    /** The field whose change started a `validateAsync`: it announces "Checking..." while the request is in flight. */
    validatingId?: string,
  ): void;
  update(
    ids: string | string[],
    patch: Partial<FieldUIState> & { value?: unknown },
  ): void;
  validate(id: string, validation: CrossFieldValidation): void;
  toggle(ids: string[], props: ToggleProps): void;
  open(id: string): void;
  close(id: string): void;
  load(trigger: LoadTrigger, id?: string): void;
}
