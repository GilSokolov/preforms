import { ChangeDetectionStrategy, Component, computed, Input, signal } from "@angular/core";
import { JsonPipe } from "@angular/common";
import { Preforms } from "@preforms/angular/core";
import type { TriggerTrace } from "@preforms/ts";

/**
 * A development aid: shows a form's live value, state, errors and trigger log beside it.
 * Give it the form (`<preforms-debug [for]="form" />`) and turn `[debug]` on for that form,
 * or the trigger log stays empty. Import it from `@preforms/angular/debug`, so a build
 * that never imports it never contains it.
 */
@Component({
  selector: "preforms-debug",
  imports: [JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (form(); as f) {
      <section class="preforms-debug" aria-label="Form debug panel">
        <h3>State</h3>
        <p class="preforms-debug-state">
          valid: {{ f.state.valid() }} · dirty: {{ f.state.dirty() }} · touched:
          {{ f.state.touched() }} · pending: {{ f.state.pending() }}
        </p>
        <h3>Value</h3>
        <pre class="preforms-debug-value">{{ f.state.value() | json }}</pre>
        <h3>Errors</h3>
        @for (e of f.state.errors(); track e.id) {
          <p class="preforms-debug-error">{{ e.id }}: {{ e.message }}</p>
        } @empty {
          <p class="preforms-debug-none">none</p>
        }
        <h3>Form</h3>
        <p>
          <button type="button" class="preforms-debug-export" (click)="exportForm()">
            Copy form as JSON
          </button>
          <span class="preforms-debug-export-status" role="status">{{ exportStatus() }}</span>
        </p>
        @if (exported(); as text) {
          <details class="preforms-debug-export-details">
            <summary>The JSON</summary>
            <pre class="preforms-debug-json">{{ text }}</pre>
          </details>
        }
        <h3>Trigger log</h3>
        @for (line of log(); track $index) {
          <p class="preforms-debug-trace">{{ line }}</p>
        } @empty {
          <p class="preforms-debug-none">empty (is <code>[debug]</code> on?)</p>
        }
      </section>
    }
  `,
  styles: `
    .preforms-debug { font: 12px/1.4 ui-monospace, monospace; padding: 0.5rem; border: 1px dashed currentColor; }
    .preforms-debug h3 { margin: 0.5rem 0 0.25rem; font-size: 12px; }
    .preforms-debug p, .preforms-debug pre { margin: 0; white-space: pre-wrap; }
  `,
})
export class PreformsDebugPanel {
  protected readonly form = signal<Preforms | undefined>(undefined);

  /** The form to inspect. */
  @Input({ required: true, alias: "for" })
  set for(form: Preforms | undefined) {
    this.form.set(form);
  }

  /** The form as JSON, once exported, so it can be copied by hand if the clipboard is refused. */
  protected readonly exported = signal("");
  protected readonly exportStatus = signal("");

  /**
   * The form as JSON, as a server would send it: the fields with their settings and
   * triggers, to paste back to a model so it can read or fix the form. Values the user
   * typed are not part of it (see the Value section for those).
   */
  formJson(): string {
    return JSON.stringify(this.form()?.fields ?? [], null, 2);
  }

  /** Builds `formJson()`, shows it and copies it to the clipboard. */
  protected async exportForm(): Promise<void> {
    const text = this.formJson();
    this.exported.set(text);
    try {
      await navigator.clipboard.writeText(text);
      this.exportStatus.set("Copied");
    } catch {
      this.exportStatus.set("Copy failed: select the JSON below");
    }
  }

  /** The trigger log, newest first, one line per trace. */
  protected readonly log = computed(() =>
    [...(this.form()?.traces() ?? [])].reverse().map(describe),
  );
}

function describe(e: TriggerTrace): string {
  const target = e.target ? `(${(Array.isArray(e.target) ? e.target : [e.target]).join(", ")})` : "";
  return `${e.fieldId || "(form)"} ${e.event} → ${e.trigger ? `${e.trigger}: ` : ""}${e.action}${target} · ${e.outcome}`;
}
