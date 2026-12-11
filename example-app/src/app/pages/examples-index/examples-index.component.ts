import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from 'src/app/example-registry';
import { EXAMPLES } from 'src/app/examples';
import { summary } from 'src/app/seo';

/** `/examples` lists every example, grouped as in the sidebar. */
@Component({
  selector: 'app-examples-index',
  imports: [RouterLink],
  template: `
    <h1>Examples</h1>
    <p>Every example is a live form with its code.</p>
    @for (group of groups; track group.title) {
      <h2>{{ group.title }}</h2>
      <ul>
        @for (example of group.examples; track example.id) {
          <li>
            <a [routerLink]="['/examples', example.id]">{{ example.title }}</a>
            <span>{{ example.text }}</span>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host { display: block; max-width: 820px; padding: 2rem 1.5rem 3rem; color: var(--body); }
    h1, h2 { font-family: var(--mono); color: var(--bright); letter-spacing: -0.03em; }
    h1 { margin: 0 0 0.5rem; }
    h2 { font-size: 1.05rem; margin: 2rem 0 0.5rem; }
    ul { list-style: none; padding: 0; margin: 0; }
    li { margin-bottom: 0.8rem; }
    a { display: block; color: var(--teal, #3dcfb6); }
    span { color: var(--muted); }
  `,
})
export class ExamplesIndexComponent {
  readonly groups = CATEGORIES.map(({ id, title }) => ({
    title,
    examples: EXAMPLES.filter((e) => e.category === id).map((e) => ({
      id: e.id,
      title: e.title,
      text: summary(e.description),
    })),
  }));
}
