import { DOCUMENT } from "@angular/common";
import { Component, DestroyRef, inject, OnInit, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl } from "@angular/forms";
import { FieldEventType, FieldOption, FormField, isOptionGroup } from "@preforms/ts";
import { BaseFieldComponent } from "./base-field.component";

type AutocompleteModel = FormField<any> & { maxSuggestions?: number };

/** One row of the list of a multiple autocomplete. */
export interface AutocompleteChoice {
  value: unknown;
  label: string;
  disabled: boolean;
}

/** The list and chip area of a multiple autocomplete, shared by both renderers. */
export const MULTI_AUTOCOMPLETE_STYLES = `
.preforms-multi {
  position: relative;
  width: var(--preforms-field-width, 100%);
  min-width: 0;
}
.preforms-multi-selection {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}
.preforms-multi-chips {
  max-height: var(--preforms-chips-max-height, 8rem);
  overflow-y: auto;
  margin: 0;
}
.preforms-multi-clear {
  flex: none;
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  font: inherit;
  font-size: var(--preforms-font-size-sm, 0.85rem);
  text-decoration: underline;
  color: inherit;
}
.preforms-multi-popup {
  position: absolute;
  inset-inline: 0;
  top: 100%;
  z-index: 1000;
  max-height: var(--preforms-listbox-max-height, 16rem);
  overflow-y: auto;
  border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
  border-radius: var(--preforms-radius, 0.5rem);
  background: var(--preforms-listbox-bg, Canvas);
  color: var(--preforms-listbox-color, CanvasText);
  box-shadow: 0 0.25rem 0.75rem rgb(0 0 0 / 0.15);
}
.preforms-multi-popup[hidden] {
  display: none;
}
.preforms-multi-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.preforms-multi-option,
.preforms-multi-empty {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
}
.preforms-multi-option {
  cursor: pointer;
}
.preforms-multi-option[aria-disabled="true"] {
  cursor: not-allowed;
  opacity: 0.5;
}
.preforms-multi-active {
  background: var(--preforms-listbox-active, color-mix(in srgb, currentColor 12%, transparent));
}
.preforms-multi-check {
  display: inline-block;
  width: 1em;
}
@media (forced-colors: active) {
  .preforms-multi-active {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}
`;

const sameValue = (a: unknown, b: unknown): boolean =>
  a === b || (a != null && b != null && String(a) === String(b));

/**
 * What the native and Material autocomplete fields share with `multiple`: a search box that
 * filters a multiselectable listbox, with the chosen options held as an array in the control.
 * The search text lives in `search`, apart from the value.
 *
 * @example
 * ```ts
 * import { Component } from "@angular/core";
 * import { ReactiveFormsModule } from "@angular/forms";
 * import { AutocompleteFieldBase, PreformsElement } from "@preforms/angular/core";
 *
 * @PreformsElement({ component: "autocomplete" })
 * @Component({
 *   selector: "app-multi",
 *   imports: [ReactiveFormsModule],
 *   template: `<input [formControl]="search" (input)="type($event)" (keydown)="key($event)" />`,
 * })
 * export class MyMultiComponent extends AutocompleteFieldBase {}
 * ```
 */
@Component({ selector: "preforms-autocomplete-base", template: `` })
export abstract class AutocompleteFieldBase
  extends BaseFieldComponent<FormControl, AutocompleteModel>
  implements OnInit
{
  /** The text typed to filter the options; never the field's value. */
  readonly search = new FormControl("", { nonNullable: true });

  /** Bumped on every value or status change, so what is read from the control re-renders. */
  private readonly changes = signal(0);
  private readonly opened = signal(false);
  private readonly active = signal(-1);
  private readonly lifetime = inject(DestroyRef);
  private readonly dom = inject(DOCUMENT);

  ngOnInit() {
    this.syncDisabled();
    this.control.valueChanges
      .pipe(takeUntilDestroyed(this.lifetime))
      .subscribe(() => this.changes.update((n) => n + 1));
    this.control.statusChanges.pipe(takeUntilDestroyed(this.lifetime)).subscribe(() => {
      this.syncDisabled();
      this.changes.update((n) => n + 1);
    });
  }

  private syncDisabled() {
    if (this.control.disabled === this.search.disabled) return;
    if (this.control.disabled) this.search.disable({ emitEvent: false });
    else this.search.enable({ emitEvent: false });
  }

  /** True when the choice cannot be changed: the field is disabled or readonly. */
  get locked(): boolean {
    return this.isReadonly || this.control.disabled;
  }

  get values(): unknown[] {
    this.changes();
    return Array.isArray(this.control.value) ? this.control.value : [];
  }

  private get choices(): AutocompleteChoice[] {
    const read = (o: FieldOption<any>, disabled: boolean) => ({ value: o.value, label: String(o.label), disabled });
    const choices: AutocompleteChoice[] = [];
    for (const o of this.field.options ?? []) {
      if (isOptionGroup(o)) choices.push(...o.options.map((inner) => read(inner, !!o.disabled)));
      else choices.push(read(o, false));
    }
    return choices;
  }

  /** The chosen values with their labels; a value with no matching option shows as itself. */
  get selected(): { value: unknown; label: string }[] {
    const choices = this.choices;
    return this.values.map((value) => ({
      value,
      label: choices.find((o) => sameValue(o.value, value))?.label ?? String(value),
    }));
  }

  /** The options whose label holds the typed text, cut to `maxSuggestions` when set. */
  get filtered(): AutocompleteChoice[] {
    const wanted = this.search.value.trim().toLowerCase();
    const found = this.choices.filter((o) => o.label.toLowerCase().includes(wanted));
    return this.field.maxSuggestions ? found.slice(0, this.field.maxSuggestions) : found;
  }

  isChosen(value: unknown): boolean {
    return this.values.some((v) => sameValue(v, value));
  }

  get expanded(): boolean {
    return this.opened() && !this.locked;
  }

  /** The row the arrow keys are on, or -1. */
  get activeIndex(): number {
    return Math.min(this.active(), this.filtered.length - 1);
  }

  get listId() {
    return `${this.field.id}-listbox`;
  }

  optionId(index: number) {
    return `${this.field.id}-option-${index}`;
  }

  get activeId(): string | null {
    return this.expanded && this.activeIndex >= 0 ? this.optionId(this.activeIndex) : null;
  }

  open() {
    if (!this.locked) this.opened.set(true);
  }

  close() {
    this.opened.set(false);
    this.active.set(-1);
  }

  leave() {
    this.close();
    this.search.setValue("");
    this.control.markAsTouched();
  }

  type(event: Event) {
    event.stopPropagation(); // typing searches; the value has not changed
    this.open();
    this.active.set(this.search.value.trim() ? 0 : -1);
  }

  toggle(option: AutocompleteChoice) {
    if (this.locked || option.disabled) return;
    const values = this.values;
    this.commit(
      this.isChosen(option.value)
        ? values.filter((v) => !sameValue(v, option.value))
        : [...values, option.value],
    );
  }

  remove(value: unknown) {
    if (this.locked) return;
    this.commit(this.values.filter((v) => v !== value));
  }

  clear() {
    if (!this.locked) this.commit([]);
  }

  private commit(next: unknown[]) {
    this.control.setValue(next);
    this.control.markAsDirty();
    this.emit(FieldEventType.INPUT);
    this.emit(FieldEventType.CHANGE);
  }

  key(event: KeyboardEvent) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        this.move(event.key === "ArrowDown" ? 1 : -1);
        break;
      case "Enter": {
        event.preventDefault(); // never submits the form
        const option = this.expanded ? this.filtered[this.activeIndex] : undefined;
        if (option) this.toggle(option);
        else this.open();
        break;
      }
      case "Escape":
        if (!this.expanded) return;
        event.preventDefault();
        event.stopPropagation(); // leaves a surrounding dialog open
        this.close();
        break;
      case "Backspace": {
        const values = this.values;
        if (this.search.value === "" && values.length) this.remove(values[values.length - 1]);
        break;
      }
    }
  }

  private move(step: 1 | -1) {
    if (this.locked) return;
    const count = this.filtered.length;
    const from = this.expanded ? this.activeIndex : -1;
    this.open();
    if (!count) return;
    const next = from < 0 ? (step > 0 ? 0 : count - 1) : (from + step + count) % count;
    this.active.set(next);
    this.dom.getElementById(this.optionId(next))?.scrollIntoView?.({ block: "nearest" });
  }
}
