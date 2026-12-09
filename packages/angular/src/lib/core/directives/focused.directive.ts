import { AfterViewInit, Directive, DoCheck, ElementRef, inject, Input } from "@angular/core";
import type { FormElement } from "@preforms/ts";

/**
 * Ties a control to its field's `focused` state: setting `field.focused` moves focus
 * to the control (`false` takes it away), and real focus and blur write it back.
 *
 * ```html
 * <input [preformsFocused]="field" />
 * ```
 *
 * For a field with several controls (radios, checkboxes) bind it on the first only.
 *
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { FocusedDirective } from "@preforms/angular/core";
 * import { FormField } from "@preforms/ts";
 *
 * // Focuses the control when a trigger or a failed submit asks for this field.
 * @Component({
 *   selector: "app-input",
 *   imports: [FocusedDirective],
 *   template: `<input [preformsFocused]="field" />`,
 * })
 * export class InputComponent {
 *   @Input() field!: FormField<string>;
 * }
 * ```
 */
@Directive({
  selector: "[preformsFocused]",
  host: {
    "(focusin)": "mark(true)",
    "(focusout)": "mark(false)",
  },
})
export class FocusedDirective implements DoCheck, AfterViewInit {
  @Input("preformsFocused") field?: FormElement | null;

  private readonly el = inject(ElementRef<HTMLElement>);

  /** The first check can come before the control exists in the DOM, so sync again after the view is ready. */
  ngAfterViewInit() {
    this.sync();
  }

  /** Runs on each change detection pass, which is when `update()` applies a new `focused`. */
  ngDoCheck() {
    this.sync();
  }

  protected mark(focused: boolean) {
    if (this.field) this.field.focused = focused;
  }

  private sync() {
    const wanted = this.field?.focused;
    if (wanted === undefined) return;
    const el: HTMLElement = this.el.nativeElement;
    const has = el.contains(el.ownerDocument.activeElement);
    if (wanted && !has) el.focus();
    else if (!wanted && has) (el.ownerDocument.activeElement as HTMLElement).blur();
  }
}
