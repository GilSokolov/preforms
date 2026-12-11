import { Component, Input, signal } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { CodeViewComponent } from './code-view.component';

@Component({
  selector: 'code-tabs',
  templateUrl: './code-tabs.component.html',
  imports: [MatTabsModule, CodeViewComponent],
  styles: `
    .code-viewer {
      position: relative;
    }

    .copy {
      position: absolute;
      top: 0.5rem;
      right: 1.25rem;
      z-index: 1;
      padding: 0.25rem 0.75rem;
      font: inherit;
      font-size: 0.8rem;
      color: var(--bright);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 6px;
      cursor: pointer;
    }
  `,
})
export class CodeTabsComponent {
  @Input() codeAssets: { label: string; language: string; content: string }[] = [];

  /** What happened to the last copy, shown on the button for a moment. */
  readonly status = signal('');
  private reset?: ReturnType<typeof setTimeout>;

  async copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      this.status.set('Copied');
    } catch {
      this.status.set('Copy failed');
    }
    clearTimeout(this.reset);
    this.reset = setTimeout(() => this.status.set(''), 2000);
  }
}
