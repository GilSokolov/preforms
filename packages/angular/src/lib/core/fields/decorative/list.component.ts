import { NgComponentOutlet, NgTemplateOutlet } from "@angular/common";
import { Component, inject, Type } from "@angular/core";
import { List, ListEntry, ListGroup, ListItemConfig } from "@preforms/ts";
import { PreformsElement } from "../../decorators";
import { IconView } from "../../icons/icon-view";
import { PREFORMS_ICON_VIEW } from "../../tokens";
import { BaseFieldComponent } from "..";

type Row = string | ListItemConfig;
/** Rows drawn together: one group, or the run of rows between two groups. */
type Section = { label?: string; rows: Row[] };

const isGroup = (entry: ListEntry): entry is ListGroup | List<string | ListItemConfig> =>
  typeof entry === "object" && Array.isArray((entry as ListGroup).options);

/**
 * A list of plain strings is a bulleted list. With rows that are objects, or a `subtitle`,
 * it is drawn as a summary card.
 */
@PreformsElement({ component: "list" })
@Component({
  selector: "preforms-list",
  imports: [NgComponentOutlet, NgTemplateOutlet],
  template: `
    @if (isCard) {
      <div class="preforms-list-card">
        @if (field.subtitle) {
          <div class="preforms-list-subtitle">{{ field.subtitle }}</div>
        }
        @for (section of sections; track $index) {
          <div class="preforms-list-section">
            @if (section.label) {
              <div class="preforms-list-group-label" aria-hidden="true">{{ section.label }}</div>
            }
            <ul class="preforms-list-rows" [attr.aria-label]="section.label || null">
              @for (row of section.rows; track $index) {
                @if (item(row); as it) {
                  <li class="preforms-list-row" [class.preforms-list-prominent]="it.prominent">
                    @if (it.icon && view) {
                      <span class="preforms-list-icon" aria-hidden="true">
                        <ng-container *ngComponentOutlet="view; inputs: inputsFor(it.icon)" />
                      </span>
                    }
                    <span class="preforms-list-label">{{ it.label }}</span>
                    @if (it.value) {
                      <span class="preforms-list-value">{{ it.value }}</span>
                    }
                  </li>
                } @else {
                  <li class="preforms-list-row">{{ row }}</li>
                }
              }
            </ul>
          </div>
        }
      </div>
    } @else {
      <ul class="preforms-form-list">
        @for (item of field.options; track $index) {
          <li>{{ item }}</li>
        }
      </ul>
    }
  `,
  styles: `
    .preforms-form-list {
      font-size: var(--preforms-font-size-sm, 0.85rem);
      line-height: var(--preforms-line-height, 1.4);
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
      margin: 0.25rem 0 var(--preforms-gap, 1rem);
    }
    .preforms-list-card {
      border: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      border-radius: var(--preforms-radius, 0.5rem);
      margin: 0.25rem 0 var(--preforms-gap, 1rem);
      overflow: hidden;
    }
    .preforms-list-subtitle,
    .preforms-list-group-label {
      font-size: var(--preforms-font-size-sm, 0.85rem);
      color: var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));
      padding: 0.5rem 0.75rem 0.25rem;
    }
    .preforms-list-subtitle {
      padding-bottom: 0.5rem;
    }
    .preforms-list-subtitle + .preforms-list-section,
    .preforms-list-section + .preforms-list-section {
      border-top: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
    }
    .preforms-list-section:first-child .preforms-list-prominent:first-child,
    .preforms-list-section + .preforms-list-section .preforms-list-prominent:first-child {
      border-top: 0;
    }
    .preforms-list-rows {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .preforms-list-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.75rem;
    }
    .preforms-list-value {
      margin-inline-start: auto;
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    .preforms-list-prominent {
      font-weight: 700;
      font-size: 1.1em;
      padding-block: 0.65rem;
      border-top: 1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));
      background: var(--preforms-list-prominent-bg, color-mix(in srgb, currentColor 8%, transparent));
      color: var(--preforms-list-prominent-color, inherit);
    }
  `,
})
export class ListComponent extends BaseFieldComponent<never, List> {
  protected readonly view = inject<Type<IconView>>(PREFORMS_ICON_VIEW, { optional: true });
  private readonly icons = new Map<string, { name: string; interactive: boolean }>();

  protected get isCard(): boolean {
    return !!this.field.subtitle || this.field.options.some((entry) => typeof entry !== "string");
  }

  protected get sections(): Section[] {
    const sections: Section[] = [];
    let run: Section | undefined;
    for (const entry of this.field.options) {
      if (isGroup(entry)) {
        sections.push({ label: entry.label, rows: entry.options });
        run = undefined;
      } else {
        if (!run) sections.push((run = { rows: [] }));
        run.rows.push(entry);
      }
    }
    return sections;
  }

  protected item(row: Row): ListItemConfig | null {
    return typeof row === "string" ? null : row;
  }

  /** Stable per name, so the outlet does not see a new object on every change detection. */
  protected inputsFor(name: string) {
    let inputs = this.icons.get(name);
    if (!inputs) this.icons.set(name, (inputs = { name, interactive: false }));
    return inputs;
  }
}
