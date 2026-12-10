import type { FieldTrigger, ConditionValue, ConditionContext } from "../core/interfaces/triggers";
import { evaluateComparison } from "./evaluate-comparison";
import { getValue } from "./fetch-projection";

function isConditionFn<T>(
  v: ConditionValue<T>,
): v is (ctx: ConditionContext) => boolean {
  return typeof v === "function";
}

function isExpression<T>(v: ConditionValue<T>): v is { when: string } {
  return typeof v === "object" && v !== null && "when" in v;
}

/**
 * Evaluates whether a trigger should fire based on the current field value
 * and the trigger's optional condition.
 *
 * This function is the central decision point for all field triggers
 * (validation, visibility, dialog control, submission requests, etc.).
 *
 * If no condition is provided, the trigger is considered active by default.
 *
 * Supported condition styles:
 *
 * 1. Simple equality:
 * ```ts
 * condition: true
 * condition: "yes"
 * ```
 *
 * 2. Operator-based condition:
 * ```ts
 * condition: {
 *   operator: ComparisonOperator.GT,
 *   value: 10
 * }
 * ```
 *
 * The function is runtime-safe and defensive by design, as form values
 * often originate from user input, DOM events, or async data sources.
 *
 * 3. An expression over the form's values, evaluated by `ctx.evaluate`:
 * ```ts
 * condition: { when: "qty > 10 && country === 'NL'" }
 * ```
 *
 * @template T - The expected value type of the field
 *
 * @param trigger - The trigger definition containing an optional condition
 * @param value - The current value of the field being evaluated
 * @param ctx - Reads the form's values and evaluates `{ when }` expressions
 * @param fieldId - The field that owns the trigger, for a `{ when }` condition
 *
 * @returns `true` if the trigger should fire, otherwise `false`
 *
 * @example
 * ```ts
 * const ctx = { values: () => ({}) };
 * shouldTrigger(
 *   { on: "change", do: "validate", validation: { compareTo: "a", operator: "eq" }, condition: true },
 *   "hello",
 *   ctx
 * ); // true
 * ```
 *
 * @example
 * ```ts
 * shouldTrigger(
 *   {
 *     on: "change",
 *     do: "toggle",
 *     toggle: ["hidden"],
 *     condition: {
 *       operator: ComparisonOperator.EMPTY
 *     }
 *   },
 *   "",
 *   { values: () => ({}) }
 * ); // true
 * ```
 *
 * @example
 * ```ts
 * shouldTrigger(
 *   {
 *     on: "click",
 *     do: "openDialog",
 *     target: "terms",
 *     condition: {
 *       operator: ComparisonOperator.GTE,
 *       value: 18
 *     }
 *   },
 *   21,
 *   { values: () => ({}) }
 * ); // true
 * ```
 */
export function shouldTrigger<T>(
  trigger: FieldTrigger<T>,
  value: unknown,
  ctx: ConditionContext,
  fieldId?: string,
): boolean {
  if (trigger?.condition == null) return true;

  if (isConditionFn(trigger.condition))
    return trigger.condition(ctx);

  if (
    typeof trigger.condition === "object" &&
    "operator" in trigger.condition
  ) {
    const { operator, value: target, field } = trigger.condition;
    const actual = typeof field === "string" && field ? getValue(ctx.values(), field) : value;

    return evaluateComparison(operator, actual, target);
  }

  if (isExpression(trigger.condition)) {
    if (!ctx.evaluate) throw new Error("A `when` condition needs a context with `evaluate`.");
    return Boolean(ctx.evaluate(trigger.condition.when, fieldId));
  }

  // simple equality fallback
  return value === trigger.condition;
}
