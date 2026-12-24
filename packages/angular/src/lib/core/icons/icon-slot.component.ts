import { Component, DoCheck, inject, Input } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";
import { Icon, FormFieldTextIcon, IconTextSlot } from "@preforms/ts";
import { PREFORMS_ICON_VIEW } from "../tokens";

/**
 * Plain icons beside one of the field's texts. Put it on the element that holds the text:
 *
 * ```html
 * <legend preformsIconSlot="label" [field]="field">{{ field.label }}</legend>
 * ```
 *
 * The icons come from the field's `icons` whose `slot` matches. They are decoration only: no
 * action, no `visible`, no expressions. The look comes from the `IconView` registered with
 * `PREFORMS_ICON_VIEW`. The gap beside the text is `--preforms-icon-gap` (default `0.35em`). The host element is yours and the component adds none of its own, so a
 * field with no icons renders exactly its text.
 *
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { IconSlotComponent } from "@preforms/angular/core";
 * import { FormField } from "@preforms/ts";
 *
 * @Component({
 *   selector: "app-hint",
 *   imports: [IconSlotComponent],
 *   template: `<small preformsIconSlot="hint" [field]="field">{{ field.hint }}</small>`,
 * })
 * export class HintComponent {
 *   @Input() field!: FormField<string>;
 * }
 * ```
 */
@Component({
  // An attribute on the host's own element, so it cannot be an element selector.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: "[preformsIconSlot]",
  imports: [NgComponentOutlet],
  styles: `
    /* A box one text line tall that shares the text's baseline, so it covers exactly the text's
       line and whatever the view draws is centred on it. Not vertical-align: top or middle: a line
       box can be taller than the text (mat-hint), and middle is off the text's midpoint. */
    .preforms-icon-slot-host {
      display: inline-flex;
      align-items: center;
      height: 1lh;
    }
    /* A zero-width character that gives the box its baseline; an icon alone has no text one. */
    .preforms-icon-slot-host::before {
      content: attr(data-strut);
      align-self: flex-start;
    }
    /* Without this an inline svg or image sits on a text baseline inside the view and rides high.
       It is on a child because 1lh above reads the host's own line height. */
    .preforms-icon-slot-view {
      display: block;
      line-height: 0;
    }
    /* The gap between an icon and its text; a host sets --preforms-icon-gap to change it. */
    .preforms-icon-slot-left {
      margin-inline-end: var(--preforms-icon-gap, 0.35em);
    }
    .preforms-icon-slot-right {
      margin-inline-start: var(--preforms-icon-gap, 0.35em);
    }
  `,
  template: `
    @for (icon of left; track icon) {
      <span class="preforms-icon-slot-host preforms-icon-slot-left" data-strut="&#8203;">
        <span class="preforms-icon-slot-view">
          <ng-container *ngComponentOutlet="view; inputs: inputsFor(icon)" />
        </span>
      </span>
    }
    <ng-content />
    @for (icon of right; track icon) {
      <span class="preforms-icon-slot-host preforms-icon-slot-right" data-strut="&#8203;">
        <span class="preforms-icon-slot-view">
          <ng-container *ngComponentOutlet="view; inputs: inputsFor(icon)" />
        </span>
      </span>
    }
  `,
})
export class IconSlotComponent implements DoCheck {
  @Input({ required: true, alias: "preformsIconSlot" }) slot!: IconTextSlot;
  /** The field whose `icons` are drawn. */
  @Input({ required: true }) field!: { icons?: readonly Icon[] };

  protected left: FormFieldTextIcon[] = [];
  protected right: FormFieldTextIcon[] = [];
  private lastIcons?: readonly Icon[];
  private lastSlot?: string;

  protected readonly view = inject<any>(PREFORMS_ICON_VIEW, { optional: true });
  private readonly inputs = new WeakMap<FormFieldTextIcon, Record<string, unknown>>();

  /** A field's `icons` can be replaced at runtime (a trigger, a translation), so look each time. */
  ngDoCheck(): void {
    const icons = this.field?.icons;
    if (icons === this.lastIcons && this.slot === this.lastSlot) return;
    this.lastIcons = icons;
    this.lastSlot = this.slot;
    const mine = this.view
      ? (icons ?? []).filter((i): i is FormFieldTextIcon => i.slot === this.slot)
      : [];
    this.left = mine.filter((i) => i.side === "left");
    this.right = mine.filter((i) => i.side === "right");
  }

  /** Stable per icon, so the outlet does not see a new object on every change detection. */
  protected inputsFor(icon: FormFieldTextIcon): Record<string, unknown> {
    let inputs = this.inputs.get(icon);
    if (!inputs) {
      inputs = { name: icon.name, title: icon.title, interactive: false };
      this.inputs.set(icon, inputs);
    }
    return inputs;
  }
}
