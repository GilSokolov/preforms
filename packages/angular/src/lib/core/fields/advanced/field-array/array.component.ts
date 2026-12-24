import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from "@angular/core";
import { FormArray, FormGroup, ReactiveFormsModule } from "@angular/forms";

import {
  FieldArray,
  FormElement,
  instantiateArrayRow,
  reindexArrayRow,
} from "@preforms/ts";
import { PreformsElement } from "../../../decorators";
import {
  FieldRegistration,
  FormFactoryService,
} from "../../../services/form-factory.service";
import { FormService } from "../../../services/form.service";
import { FormStateService } from "../../../services/form-state.service";
import { BaseFieldComponent } from "../../base/base-field.component";
import { PreformsFieldGroupComponent } from "../../base/preforms-field-group.component";

/** Moves the item at `from` to `to`, in place. */
function moveItem<T>(items: T[], from: number, to: number): void {
  items.splice(to, 0, ...items.splice(from, 1));
}

/** One instantiated row: what is rendered, what is registered, and where it sits. */
interface ArrayRow {
  fields: FormElement[];
  registrations: FieldRegistration[];
  index: number;
}

/**
 * @example
 * ```ts
 * import { preformsProviders } from "@preforms/angular/core";
 * import { FieldArray, TextField } from "@preforms/ts";
 *
 * // Draws every field whose `component` is "array".
 * const providers = [preformsProviders()];
 * const fields = [new FieldArray({ key: "phones", fields: [new TextField({ key: "number" })] })];
 * ```
 */
@PreformsElement({ component: "array" })
@Component({
  selector: "preforms-array",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PreformsFieldGroupComponent],
  templateUrl: "./array.component.html",
  styleUrl: "./array.component.scss",
})
export class ArrayComponent
  extends BaseFieldComponent<FormArray, FieldArray>
  implements OnInit, OnDestroy
{
  private factoryService = inject(FormFactoryService);
  private stateService = inject(FormStateService);
  private formService = inject(FormService);
  private cd = inject(ChangeDetectorRef);
  private unregisterRows?: () => void;

  /**
   * The instantiated rows, in render order. Each one holds the very object
   * graph that was registered with FormStateService, so state written by a
   * trigger (hidden, label, options, ...) is visible to the template.
   *
   * Indices are kept compact: `$index` is a position, both as an id suffix
   * (`price[1]`) and as a value path (`items[1].price`), so a row that moves
   * has to be re-pointed at its new slot. See syncIndices().
   */
  private rows: ArrayRow[] = [];

  /** Rows from this position on are drawn only when scrolled into view; `undefined` draws all. */
  get deferFrom(): number | undefined {
    return this.field.deferRowsAfter;
  }

  /** Whether the row at `index` waits to be scrolled into view. */
  isDeferred(index: number): boolean {
    return this.deferFrom !== undefined && index >= this.deferFrom;
  }

  /**
   * Draw every deferred row: after a submit that found an error in this array, so the user
   * can reach it. Reads the `submitted` signal, so the template re-checks when it changes.
   */
  showAllRows(): boolean {
    return this.formService.submitted() && this.array.invalid;
  }

  /** Height kept for a row that is not drawn yet, so the scroll bar does not jump. */
  readonly rowHeight = 56;

  /** Parent form group */
  get group(): FormGroup {
    return this.control.parent as FormGroup;
  }

  /** FormArray of FormGroups */
  get array(): FormArray<FormGroup> {
    return this.control as FormArray<FormGroup>;
  }

  get addBtnDisabled() {
    if (this.array.disabled || this.isReadonly) return true;
    if (this.field.maxItems === undefined) return false;
    return this.array.length >= this.field.maxItems;
  }

  get removeBtnDisabled() {
    if (this.array.disabled || this.isReadonly) return true;
    if (this.field.minItems === undefined) return false;
    return this.array.length <= this.field.minItems;
  }

  ngOnInit(): void {
    this.field.value = Array.isArray(this.field.value) ? this.field.value : [];
    this.field.value.forEach((row: unknown) => this.add(row));
    // Start with `defaultRows` (else `minItems`) rows, never more than `maxItems`.
    const wanted = Math.min(
      this.field.defaultRows ?? this.field.minItems ?? 0,
      this.field.maxItems ?? Infinity,
    );
    while (this.rows.length < wanted) this.add();
    this.array.patchValue(this.field.value);
    // A later `[value]` or `reset()` makes the rows follow it; one applied before this
    // array mounted is waiting here.
    const { pending, unregister } = this.formService.registerRows(this.array, (value) =>
      this.syncRows(value),
    );
    this.unregisterRows = unregister;
    if (pending) this.syncRows(pending);
    this.formService.rowsSeeded(this.array);
  }

  /** Adds or removes rows at the end until there are `value.length`, then patches the values. */
  syncRows(value: unknown[]): void {
    while (this.rows.length > value.length) this.remove(this.rows.length - 1, false);
    while (this.rows.length < value.length) this.add(value[this.rows.length], false);
    this.array.patchValue(value);
    // Called from outside the template, which would not mark this view for check.
    this.cd.markForCheck();
  }

  ngOnDestroy(): void {
    this.unregisterRows?.();
    this.rows.forEach((row) => this.unregister(row));
  }

  /** Adds a new group to the array */
  add(rowValue?: unknown, emit = true): void {
    if (!this.field.fields) throw new Error("Missing template configuration");

    const index = this.rows.length;
    const fields = instantiateArrayRow(this.field.fields, index, rowValue);

    const { group, registrations } = this.factoryService.buildRow(fields);

    // Angular recomputes an array's status on push, and an array holding an
    // enabled row is enabled. A disabled array has to disable its rows too.
    if (this.array.disabled) group.disable({ emitEvent: false });

    this.rows.push({ fields, registrations, index });
    this.array.push(group);

    this.array.markAsTouched();

    if (emit) this.emit("input");
  }

  /** Deletes a group and its config entry */
  remove(index: number, emit = true): void {
    this.array.removeAt(index);

    const [removed] = this.rows.splice(index, 1);

    if (removed) this.unregister(removed);

    this.syncIndices();

    if (emit) this.emit("input");
  }

  fields(index: number): FormElement[] {
    return this.rows[index]?.fields ?? [];
  }

  /** Whether the row at `index` can move one place up (-1) or down (1). */
  canMove(index: number, step: -1 | 1): boolean {
    if (this.array.disabled || this.isReadonly) return false;
    const target = index + step;
    return target >= 0 && target < this.array.length;
  }

  /** Moves the row at `from` to position `to`; the form value follows. */
  move(from: number, to: number): void {
    if (from === to) return;

    moveItem(this.array.controls, from, to);
    moveItem(this.array.value, from, to);
    moveItem(this.rows, from, to);

    this.syncIndices();

    this.emit("input");
  }

  /**
   * Re-points every row whose position changed, then files it in the state
   * index under its new ids. Unregistering happens for all of them first: in a
   * reorder two rows swap ids, and a row must never be filed under an id a
   * sibling still holds.
   */
  private syncIndices(): void {
    const moved = this.rows.filter((row, position) => row.index !== position);

    if (!moved.length) return;

    moved.forEach((row) => this.unregister(row));

    moved.forEach((row) => {
      const position = this.rows.indexOf(row);

      reindexArrayRow(this.field.fields!, row.fields, row.index, position);

      row.index = position;

      row.registrations.forEach(({ field, control }) =>
        this.stateService.set(field, control),
      );
    });
  }

  private unregister(row: ArrayRow): void {
    row.registrations.forEach(({ field }) =>
      this.stateService.unregister(field),
    );
  }
}
