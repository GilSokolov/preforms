import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  Input,
  untracked,
} from "@angular/core";
import { FormService, type FormError } from "./services";

let nextId = 0;

/**
 * The list of errors `<preforms errorSummary>` shows after a failed submit. It is
 * an alert that takes focus when it appears, and each entry is a link that focuses
 * its field (instead of following `#id`), so keyboard and screen-reader users learn
 * the submit failed and where.
 */
@Component({
  selector: "preforms-error-summary",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: "preforms-error-summary",
    role: "alert",
    tabindex: "-1",
    "[attr.aria-labelledby]": "titleId",
  },
  styles: `
    :host {
      display: block;
      margin-bottom: 1rem;
      padding: 0.75rem 1rem;
      border: 2px solid var(--preforms-danger, #dc2626);
      border-radius: var(--preforms-radius, 0.5rem);
    }
    :host(:focus-visible) {
      outline: 2px solid var(--preforms-accent, AccentColor);
      outline-offset: 2px;
    }
    h2 {
      margin: 0 0 0.5rem;
      font-size: 1.1em;
    }
    ul {
      margin: 0;
      padding-left: 1.25rem;
    }
    a {
      color: var(--preforms-danger, #dc2626);
    }
  `,
  template: `
    <h2 class="preforms-error-summary-title" [id]="titleId">{{ title }}</h2>
    <ul class="preforms-error-summary-list">
      @for (item of errors; track item.id) {
        <li>
          <a [href]="'#' + item.id" (click)="focusField($event, item.id)">
            {{ item.message }}
          </a>
        </li>
      }
    </ul>
  `,
})
export class ErrorSummaryComponent {
  @Input({ required: true }) errors: FormError[] = [];
  @Input() title = "There is a problem";

  protected readonly titleId = `preforms-error-summary-title-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private readonly service = inject(FormService, { optional: true });

  constructor() {
    afterNextRender(() => this.focus());
    // A box already on screen takes focus again when the form reports another failed submit.
    effect(() => {
      this.service?.summaryFocus();
      untracked(() => this.focus());
    });
  }

  /** Moves focus to the summary, for a failed submit while it is already showing. */
  focus() {
    this.host.focus();
  }

  /** Focuses the control behind a link; the form around the summary is the search root. */
  protected focusField(event: Event, id: string) {
    event.preventDefault();
    // Matched by property, not selector: ids are form-supplied, and CSS.escape is
    // missing on the server.
    const root = this.host.closest("form") ?? this.host.ownerDocument;
    const target =
      Array.from(root.querySelectorAll<HTMLElement>("[id]")).find((e) => e.id === id) ??
      Array.from(root.querySelectorAll<HTMLElement>("[data-field-id]"))
        .find((e) => e.dataset["fieldId"] === id)
        ?.querySelector<HTMLElement>(
          'input, select, textarea, button, [tabindex]:not([tabindex="-1"])',
        );
    target?.focus();
  }
}
