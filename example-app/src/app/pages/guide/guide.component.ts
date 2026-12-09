import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
import { GUIDE_MARKDOWN } from 'src/app/guides-content.generated';
import { GUIDES } from 'src/app/guides.generated';

/** `/guides/:id` shows one guide; `/guides` lists them. */
@Component({
  selector: 'app-guide',
  imports: [MarkdownModule, RouterLink],
  template: `
    @if (guide) {
      <p class="crumb"><a routerLink="/guides">Guides</a></p>
      <h1>{{ guide.heading }}</h1>
      <markdown class="guide-body" [data]="markdown"></markdown>
    } @else {
      <h1>Guides</h1>
      <ul class="guide-list">
        @for (g of guides; track g.id) {
          <li><a [routerLink]="['/guides', g.id]">{{ g.title }}</a></li>
        }
      </ul>
    }
  `,
  styles: `
    :host { display: block; max-width: 820px; padding: 2rem 1.5rem 3rem; color: var(--body); }
    h1 { font-family: var(--mono); color: var(--bright); letter-spacing: -0.03em; margin: 0 0 1rem; }
    .crumb { margin: 0 0 0.5rem; color: var(--muted); }
    .guide-list { line-height: 2; }
    a { color: var(--teal, #3dcfb6); }
  `,
})
export class GuideComponent {
  readonly guides = GUIDES;
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '';
  readonly guide = GUIDES.find((g) => g.id === this.id);
  readonly markdown = GUIDE_MARKDOWN[this.id] ?? '';
}
