import {
  Component,
  ComponentRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  PendingTasks,
  ViewContainerRef,
} from "@angular/core";
import { AbstractControl } from "@angular/forms";
import { FieldEventData, FormElement } from "@preforms/ts";
import { BaseFieldComponent } from "./fields/base/base-field.component";
import { PreformsLoaderService } from "./services/preforms-loader.service";

/**
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { AbstractControl } from "@angular/forms";
 * import { PreformsFieldComponent } from "@preforms/angular/core";
 * import { FormElement } from "@preforms/ts";
 *
 * // Draws one field with the component registered for its `component` name.
 * @Component({
 *   selector: "app-one-field",
 *   imports: [PreformsFieldComponent],
 *   template: `<preforms-field [field]="field" [control]="control" />`,
 * })
 * export class OneFieldComponent {
 *   @Input() field!: FormElement;
 *   @Input() control!: AbstractControl;
 * }
 * ```
 */
@Component({
  selector: "preforms-field",
  template: "",
})
export class PreformsFieldComponent implements OnInit, OnDestroy {
  @Input() field!: FormElement;
  @Input() control!: AbstractControl;
  @Output() events = new EventEmitter<FieldEventData>();

  private ref?: ComponentRef<BaseFieldComponent<AbstractControl, FormElement>>;
  private destroyed = false;

  private vcr = inject(ViewContainerRef);

  private readonly loaderService = inject(PreformsLoaderService);

  private readonly pendingTasks = inject(PendingTasks);

  /**
   * The field may load lazily, so rendering it is asynchronous. It runs as a pending task so
   * the application is not stable (and a server render does not finish) until the field is drawn.
   */
  async ngOnInit(): Promise<void> {
    const done = this.pendingTasks.add();
    try {
      await this.render();
    } finally {
      done();
    }
  }

  private async render() {
    const { component, asyncValidators, validators } =
      await this.loaderService.resolve(this.field.component);

    // The view or the whole application can be gone by now (a navigation, a finished prerender).
    if (this.destroyed) return;

    if (!component)
      throw new Error(`Unknown field type: ${this.field.component}`);

    if (asyncValidators) {
      this.control.addAsyncValidators(asyncValidators);
    }

    if (validators) {
      this.control.addValidators(validators);
    }

    this.ref =
      this.vcr.createComponent<
        BaseFieldComponent<AbstractControl, FormElement>
      >(component);

    this.ref.instance.field = this.field;
    this.ref.instance.control = this.control;
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.ref?.destroy();
  }
}
