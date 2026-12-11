import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

/** Shows one file. The plain text is prerendered; CodeMirror takes over in the browser. */
@Component({
  selector: 'code-view',
  template: `
    <div #host></div>
    @if (!ready()) {
      <pre tabindex="0"><code>{{ code() }}</code></pre>
    }
  `,
})
export class CodeViewComponent {
  readonly code = input.required<string>();
  readonly language = input.required<string>();
  readonly label = input.required<string>();

  readonly ready = signal(false);
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');

  constructor() {
    let destroyed = false;
    let viewer: { destroy(): void } | undefined;
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      viewer?.destroy();
    });

    afterNextRender(async () => {
      const { createViewer } = await import('./codemirror');
      if (destroyed) return;
      viewer = createViewer(this.host().nativeElement, this.code(), this.language(), this.label());
      this.ready.set(true);
    });
  }
}
