import { InjectionToken } from "@angular/core";
import { FieldActionContext } from "../services";

export type FieldActionHandler = (ctx: FieldActionContext) => void;

export const PREFORMS_FIELD_ACTIONS = new InjectionToken<
  Record<string, FieldActionHandler>
>("PREFORMS_FIELD_ACTIONS", {
  providedIn: "root",
  factory: () => ({}),
});
