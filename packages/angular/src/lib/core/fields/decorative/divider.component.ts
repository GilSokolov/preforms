import { Component } from "@angular/core";
import { PreformsElement } from "../../decorators";
import { BaseFieldComponent } from "..";
import { Divider } from "@preforms/ts";

@PreformsElement({ component: "divider" })
@Component({
  selector: "preforms-divider",
  template: `
    <div
      [class]="[field.className, 'preforms-divider']"
      role="separator"
      [style.gap]="field.label ? '0.75rem' : ''"
    >
      @if (field.label) {
        <span class="preforms-divider-label">
          {{ field.label }}
        </span>
      }
    </div>
  `,
  styles: `
    .preforms-divider {
      display: flex;
      align-items: center;
      width: 100%;

      &::before,
      &::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      }

      .preforms-divider-label {
        font-size: var(--preforms-font-size-sm, 0.85rem);
        color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
        white-space: nowrap;
      }
    }
  `,
})
export class DividerComponent extends BaseFieldComponent<
  never,
  Divider
> {}
