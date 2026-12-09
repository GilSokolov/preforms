import { Component, inject, OnDestroy } from "@angular/core";
import { AbstractControl } from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { FieldEventType, transform } from "@preforms/ts";
import { Iframe } from "@preforms/ts/external";
import { PreformsElement } from "../../decorators";
import { BaseFieldComponent } from "../base";

/**
 * @example
 * ```ts
 * import { EXTERNAL_FORM_ELEMENTS } from "@preforms/angular/core";
 * import { Iframe } from "@preforms/ts/external";
 *
 * // Draws every field whose `component` is "iframe".
 * const providers = [EXTERNAL_FORM_ELEMENTS];
 * const fields = [new Iframe({ src: "https://example.com/terms", messageOrigin: "https://example.com" })];
 * ```
 */
@PreformsElement({ component: "iframe" })
@Component({
  selector: "preforms-iframe",
  template: `
    <iframe
      [src]="safeSrc"
      [attr.sandbox]="field.sandbox"
      [attr.allow]="field.allow"
    ></iframe>
  `,
})
export class IframeComponent
  extends BaseFieldComponent<AbstractControl, Iframe>
  implements OnDestroy
{
  private sanitizer = inject(DomSanitizer);

  get safeSrc() {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.field.src);
  }

  private onMessage = (event: MessageEvent) => {
    if (event.origin !== this.field.messageOrigin) return;

    const value = this.field.transform
      ? transform(this.field.transform, event.data)
      : event.data;

    this.control.setValue(value);
    this.emit(FieldEventType.CHANGE);
  };

  override afterFirstRender() {
    super.afterFirstRender();
    window.addEventListener("message", this.onMessage);
  }

  ngOnDestroy() {
    window.removeEventListener("message", this.onMessage);
  }
}
