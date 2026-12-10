import {
  Component,
  computed,
  effect,
  input,
  outputBinding,
  signal,
  untracked,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
import { CodeTabsComponent } from 'src/app/components/code-tabs/code-tabs.component';
import { DemoCardComponent } from 'src/app/components/demo-card/demo-card.component';
import { ResultViewerComponent } from 'src/app/components/result-viewer/result-viewer.component';
import { ExampleContent } from 'src/app/example-registry';
import { EXAMPLES } from 'src/app/examples';

/** `/examples/:id` shows one example: the live form, what it submitted, and its code. */
@Component({
  selector: 'app-example-page',
  templateUrl: './example-page.component.html',
  styleUrl: './example-page.component.scss',
  imports: [
    DemoCardComponent,
    ResultViewerComponent,
    MarkdownModule,
    CodeTabsComponent,
    RouterLink,
    NgTemplateOutlet,
  ],
})
export class ExamplePageComponent {
  /** The `:id` route parameter (router input binding). */
  readonly id = input.required<string>();
  /** The example's component and code, resolved by the route. */
  readonly content = input.required<ExampleContent>();

  readonly example = computed(() => EXAMPLES.find((e) => e.id === this.id()));
  readonly formValue = signal<Record<string, unknown> | undefined>(undefined);

  private readonly container = viewChild('demoContainer', { read: ViewContainerRef });

  constructor() {
    // Show the chosen example in the live demo; the container is cleared with the view.
    effect(() => {
      const container = this.container();
      const { component } = this.content();
      if (!container) return;
      untracked(() => {
        container.clear();
        this.formValue.set(undefined);
        container.createComponent(component, {
          bindings: [
            outputBinding<Record<string, unknown>>('formChange', (value) =>
              this.formValue.set(value),
            ),
          ],
        });
      });
    });
  }
}
