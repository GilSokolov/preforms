import { Component, DoCheck, inject, Injector, Input } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";
import { AbstractControl, FormControl } from "@angular/forms";
import { Icon, FieldEventType, FormFieldIcon } from "@preforms/ts";
import { FieldActionService, FormService } from "../services";
import { PREFORMS_ICON_VIEW } from "../tokens";
import { safeEval } from "../utils";

type IconViewInputs = {
  name: string;
  title?: string;
  interactive: boolean;
  command?: string;
  commandFor?: string;
};

/**
 * The icons a field defines in `icons` on one `side` of its control. An icon with `action`, `emit`,
 * `expressions` or `command` is a button; `visible` shows it only while its expression holds.
 *
 * ```html
 * <preforms-control-icons side="left" [field]="field" [control]="control" />
 * ```
 *
 * This component is the logic: it evaluates `visible` and runs the action on click. The look comes
 * from the `IconView` registered with `PREFORMS_ICON_VIEW`. Without one, nothing is drawn.
 *
 * @example
 * ```ts
 * import { Component, Input } from "@angular/core";
 * import { AbstractControl } from "@angular/forms";
 * import { ControlIconsComponent } from "@preforms/angular/core";
 * import { FormField } from "@preforms/ts";
 *
 * @Component({
 *   selector: "app-input",
 *   imports: [ControlIconsComponent],
 *   template: `
 *     <preforms-control-icons side="left" [field]="field" [control]="control" />
 *     <input />
 *     <preforms-control-icons side="right" [field]="field" [control]="control" />
 *   `,
 * })
 * export class InputComponent {
 *   @Input() field!: FormField<string>;
 *   @Input() control!: AbstractControl;
 * }
 * ```
 */
@Component({
  selector: "preforms-control-icons",
  imports: [NgComponentOutlet],
  styles: `
    /* No box of its own, so the icons sit in the parent's flex row or Material prefix. */
    preforms-control-icons,
    .preforms-icon-host {
      display: contents;
    }
  `,
  template: `
    @if (view) {
      @for (icon of list; track icon) {
        @if (isVisible(icon)) {
          <span class="preforms-icon-host" data-strut="&#8203;" (click)="activate(icon)">
            <ng-container *ngComponentOutlet="view; inputs: inputsFor(icon)" />
          </span>
        }
      }
    }
  `,
})
export class ControlIconsComponent implements DoCheck {
  @Input({ required: true }) side!: "left" | "right";
  /** The field whose `icons` are drawn. Expressions and actions see it as `field`. */
  @Input({ required: true }) field!: { icons?: readonly Icon[] };
  /** Its control, which an `action` or expression may read or change. */
  @Input() control?: AbstractControl | null;

  protected list: FormFieldIcon[] = [];
  private lastIcons?: readonly Icon[];
  private lastSide?: string;

  protected readonly view = inject<any>(PREFORMS_ICON_VIEW, { optional: true });
  // Looked up on click, not at creation: most fields have no action.
  private readonly injector = inject(Injector);
  private readonly inputs = new WeakMap<FormFieldIcon, IconViewInputs>();
  private readonly fallbackControl = new FormControl(null);

  /** A field's `icons` can be replaced at runtime (a trigger, a translation), so look each time. */
  ngDoCheck(): void {
    const icons = this.field?.icons;
    if (icons !== this.lastIcons || this.side !== this.lastSide) {
      this.lastIcons = icons;
      this.lastSide = this.side;
      this.list = (icons ?? []).filter(
        (i): i is FormFieldIcon => (!i.slot || i.slot === "control") && i.side === this.side,
      );
    }
  }

  protected isInteractive(icon: FormFieldIcon): boolean {
    return !!(icon.expressions || icon.action || icon.emit || icon.command);
  }

  protected isVisible(icon: FormFieldIcon): boolean {
    if (!icon.visible) return true;
    try {
      return !!safeEval(this.field as any, icon, this.ctrl, icon.visible);
    } catch {
      return false;
    }
  }

  /** Stable per icon, so the outlet does not see a new object on every change detection. */
  protected inputsFor(icon: FormFieldIcon): IconViewInputs {
    let inputs = this.inputs.get(icon);
    if (!inputs) {
      inputs = {
        name: icon.name,
        title: icon.title,
        interactive: this.isInteractive(icon),
        command: icon.command,
        commandFor: icon.commandfor,
      };
      this.inputs.set(icon, inputs);
    }
    return inputs;
  }

  protected activate(icon: FormFieldIcon): void {
    if (!this.isInteractive(icon)) return;
    const forms = this.injector.get(FormService);
    const field = this.field as any;
    const previousValue = this.ctrl.value;

    if (icon.emit) {
      forms.emitFieldEvent(icon.emit, field, previousValue);
      return;
    }

    if (icon.action) {
      this.injector.get(FieldActionService).execute(icon.action, {
        field,
        control: this.ctrl,
        icon,
      });
    }

    for (const expr of icon.expressions ?? []) {
      try {
        safeEval(field, icon, this.ctrl, expr);
      } catch (err) {
        console.error("Safe expression error:", err);
      }
    }

    if (this.ctrl.value !== previousValue) {
      forms.emitFieldEvent(FieldEventType.CHANGE, field, this.ctrl);
    }
  }

  private get ctrl(): AbstractControl {
    return this.control ?? this.fallbackControl;
  }
}
