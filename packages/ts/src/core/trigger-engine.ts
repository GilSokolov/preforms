import { getValue } from "../utils";
import { shouldTrigger } from "../utils/run-triggers";
import { FieldEventData } from "./events/field-event-data";
import { TriggerContext } from "./interfaces/trigger-context";
import { FieldTrigger, TriggerAction } from "./interfaces/triggers";
import { canonicalAction, canonicalEvent } from "./trigger-aliases";

/** What happened to a trigger that matched an event's type. */
export type TriggerOutcome =
  | "ran"
  | "debounced"
  | "skipped: source"
  | "skipped: condition"
  | "skipped: once";

/** One line of the trigger trace: an event, the trigger it matched, and what became of it. */
export interface TriggerTrace {
  /** The field the event came from. */
  fieldId: string;
  event: string;
  value: unknown;
  /** The trigger's own `id`, when it has one. */
  trigger?: string;
  action: string;
  target?: string | string[];
  outcome: TriggerOutcome;
}

/**
 * @example
 * ```ts
 * import { FieldEventType, TriggerEngine, TextField, TriggerAction, type TriggerContext } from "@preforms/ts";
 *
 * declare const context: TriggerContext; // the form service implements this
 *
 * const engine = new TriggerEngine(context, (entry) => console.log(entry.action, entry.outcome));
 * const field = new TextField({
 *   key: "name",
 *   triggers: [{ on: FieldEventType.CHANGE, do: TriggerAction.UPDATE, target: "greeting", state: { label: "Hi" } }],
 * });
 * engine.runFieldTriggers(field.triggers ?? [], { id: field.id, name: "name", type: FieldEventType.CHANGE, value: "Ada" });
 * ```
 */
export class TriggerEngine {
  private firedSet = new Set<string>();
  private debounceTimers = new Map<string, ReturnType<typeof setTimeout>>();

  /**
   * @param trace Called once for every trigger that matches an event's type, with what
   * became of it. Leave it unset (the default) and nothing is built or reported.
   */
  constructor(
    private context: TriggerContext,
    public trace?: (entry: TriggerTrace) => void,
  ) {}

  private report(
    trigger: FieldTrigger,
    event: FieldEventData,
    outcome: TriggerOutcome,
  ) {
    this.trace?.({
      fieldId: event.id,
      event: event.type,
      value: event.value,
      trigger: trigger.id,
      action: canonicalAction(trigger.do),
      target: trigger.target,
      outcome,
    });
  }

  runFieldTriggers(
    triggers: FieldTrigger[],
    event: FieldEventData,
    source?: string,
  ) {
    return triggers
      .filter((trigger) =>
        [trigger.on].flat().some((on) => canonicalEvent(on) === canonicalEvent(event.type)),
      )
      .forEach((trigger) => {
        if (!trigger.source) {
          return this.scheduleOrRunTrigger(trigger, event);
        }

        const _source = Array.isArray(trigger.source)
          ? trigger.source
          : [trigger.source];

        if (source && _source.includes(source)) {
          return this.scheduleOrRunTrigger(trigger, event);
        }
        this.report(trigger, event, "skipped: source");
      });
  }

  private scheduleOrRunTrigger<T>(
    trigger: FieldTrigger<T>,
    event: FieldEventData,
    source?: string,
  ) {
    const debounceMs = trigger.debounce ?? 0;

    if (!debounceMs || debounceMs <= 0) {
      this.runFieldTrigger(trigger, event);
      return;
    }

    const debounceKey = this.getDebounceKey(trigger, event, source);

    const existingTimer = this.debounceTimers.get(debounceKey);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    this.report(trigger, event, "debounced");
    const timer = setTimeout(() => {
      this.debounceTimers.delete(debounceKey);
      this.runFieldTrigger(trigger, event);
    }, debounceMs);

    this.debounceTimers.set(debounceKey, timer);
  }

  private getDebounceKey<T>(
    trigger: FieldTrigger<T>,
    event: FieldEventData,
    source?: string,
  ) {
    return [
      event.id,
      event.type,
      source ?? "",
      trigger.do,
      trigger.target
        ? Array.isArray(trigger.target)
          ? trigger.target.join(",")
          : trigger.target
        : "",
      (trigger as any).fetchUrl ?? "",
    ].join("|");
  }

  /**
   * Names the request a trigger makes, so a newer one from the same trigger replaces
   * the one still in flight. Built from the trigger's own text (the URL template,
   * not the substituted URL), so different values of one field share a key.
   */
  private requestKey<T>(trigger: FieldTrigger<T>, event: FieldEventData) {
    const target = Array.isArray(trigger.target) ? trigger.target.join(",") : (trigger.target ?? "");
    return [event.id, trigger.do, (trigger as any).fetchUrl ?? "", target].join("|");
  }

  private normalizeTargetIds(
    targetIds: string | string[] | undefined,
    event: FieldEventData,
  ) {
    const ids = Array.isArray(targetIds) ? targetIds : [targetIds || event.id];
    return ids.map((id) => id.replace("$value", event.value));
  }

  private runFieldTrigger<T>(
    configured: FieldTrigger<T>,
    event: FieldEventData,
  ) {
    // A form stored with the old snake_case action names still runs.
    const trigger = { ...configured, do: canonicalAction(configured.do) } as FieldTrigger<T>;
    const firedKey = `${event.id}:${event.type}`;

    let matched: boolean;
    try {
      matched = shouldTrigger(trigger, event.value, this.context, event.id);
    } catch (error) {
      // A condition function is the app's own code: its errors are the app's to see.
      if (typeof trigger.condition === "function") throw error;
      // An expression that cannot be evaluated says nothing either way: change nothing.
      console.error("Error evaluating a trigger condition", error);
      return this.report(trigger, event, "skipped: condition");
    }

    const otherwise = !matched && trigger.do === TriggerAction.UPDATE ? trigger.else : undefined;
    if (!matched && !otherwise) {
      return this.report(trigger, event, "skipped: condition");
    }

    if (trigger.once && this.firedSet.has(firedKey)) {
      return this.report(trigger, event, "skipped: once");
    }

    const ids = this.normalizeTargetIds(trigger.target, event);

    switch (trigger.do) {
      case TriggerAction.UPDATE:
        this.context.update(
          ids,
          this.replaceIndexPlaceholders(otherwise ?? trigger.state, event.value),
        );
        break;

      case TriggerAction.TOGGLE:
        this.context.toggle(ids, trigger.toggle);
        break;

      case TriggerAction.FETCH:
        this.context.fetch(
          this.normalizeUrl(trigger.fetchUrl, event),
          trigger.mode || "replace",
          trigger.projection,
          event.id,
          false,
          this.requestKey(trigger, event),
        );
        break;

      case TriggerAction.VALIDATE_ASYNC:
        this.context.fetch(
          this.normalizeUrl(trigger.fetchUrl, event),
          "patch",
          undefined,
          undefined,
          true,
          this.requestKey(trigger, event),
          event.id,
        );
        break;

      case TriggerAction.VALIDATE:
        this.context.validate(ids[0], trigger.validation);
        break;

      case TriggerAction.SUBMIT:
        if (trigger.skipValidation) {
          this.context.submit(event.id, { skipValidation: true });
        } else {
          this.context.submit(event.id);
        }
        break;

      case TriggerAction.RESET:
        this.context.reset();
        break;

      case TriggerAction.OPEN_DIALOG:
        this.context.open(trigger.target);
        break;

      case TriggerAction.CLOSE_DIALOG:
        this.context.close(trigger.target);
        break;

      case TriggerAction.LOAD:
        // Never write the substituted URL back: the trigger is shared by every event,
        // and overwriting `$value` would pin the first value it ever saw.
        this.context.load(
          "url" in trigger
            ? { ...trigger, url: this.normalizeUrl(trigger.url, event) }
            : trigger,
          event.id,
        );
        break;
    }

    if (trigger.once) {
      this.firedSet.add(firedKey);
    }
    this.report(trigger, event, "ran");
  }

  /**
   * Fills `$value` and `{field}` placeholders in a trigger URL.
   *
   * Values are URL components, so they are percent-encoded: a value of `a/b?c` must
   * not be able to add a path segment or a query. The exception is a URL that is
   * nothing but a placeholder (`"$value"`, `"{typeUrl}"`): there the value is the whole
   * URL (for example an option whose value is an API link), so it passes through.
   * Which hosts such a URL may reach is the fetch policy's job, not this method's.
   *
   * One pass over the template, so substituted text is never scanned again: a typed
   * `{password}` cannot pull in another field.
   */
  private normalizeUrl(url: string, event: FieldEventData) {
    const wholeUrl = url === "$value" || /^\{[\w.]+\}$/.test(url);
    const encode = (value: string) =>
      wholeUrl ? value : encodeURIComponent(value);
    const values = this.context.values();

    return url.replace(/\$value|\{([\w.]+)\}/g, (match, path?: string) => {
      const value = path === undefined ? event.value : getValue(values, path);

      if (path !== undefined && value === undefined) return match; // unknown: leave as written
      return encode(value === null || value === undefined ? "" : String(value));
    });
  }

  private replaceIndexPlaceholders(obj: any, value: any): any {
    if (typeof obj === "string") {
      // An empty string names no field: as a path it would read the whole form value.
      const found = obj ? getValue(this.context.values(), obj) : undefined;

      if (typeof found === "string") {
        return found.replace("$value", value);
      }

      if (found) {
        return found;
      }

      return obj.replace("$value", value);
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.replaceIndexPlaceholders(item, value));
    }

    if (obj && typeof obj === "object") {
      const newObj: any = {};
      for (const key in obj) {
        newObj[key] = this.replaceIndexPlaceholders(obj[key], value);
      }
      return newObj;
    }

    return obj;
  }

  destroy() {
    for (const timer of this.debounceTimers.values()) {
      clearTimeout(timer);
    }
    this.debounceTimers.clear();
  }
}
