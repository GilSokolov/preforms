import {
  Directive,
  ElementRef,
  inject,
  Input,
  OnChanges,
  Renderer2,
} from "@angular/core";

/**
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { AriaAttributesDirective } from "@preforms/angular/core";
 * import { FormField } from "@preforms/ts";
 *
 * @Component({
 *   selector: "app-input",
 *   imports: [AriaAttributesDirective],
 *   template: `<input [preformsAria]="field.aria" />`,
 * })
 * export class InputComponent {
 *   @Input() field!: FormField<string>;
 * }
 * ```
 */
@Directive({
  selector: "[preformsAria]",
})
export class AriaAttributesDirective implements OnChanges {
  @Input("preformsAria")
  ariaAttributes?: Record<string, string>;

  private el = inject(ElementRef<HTMLElement>);
  private renderer = inject(Renderer2);

  ngOnChanges(): void {
    if (!this.ariaAttributes) return;
    Object.entries(this.ariaAttributes).forEach(([key, value]) => {
      if (!value) {
        this.renderer.removeAttribute(this.el.nativeElement, key);
      } else {
        this.renderer.setAttribute(this.el.nativeElement, key, String(value));
      }
    });
  }
}
