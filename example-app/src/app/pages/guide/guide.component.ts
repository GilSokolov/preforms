import { Location } from '@angular/common';
import { ApplicationRef, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
import { GUIDE_MARKDOWN } from 'src/app/guides-content.generated';
import { GUIDES } from 'src/app/guides.generated';

/** `/guides/:id` shows one guide; `/guides`, the site's "Docs", lists them. */
@Component({
  selector: 'app-guide',
  imports: [MarkdownModule, RouterLink],
  template: `
    @if (guide) {
      <p class="crumb"><a routerLink="/guides">Docs</a></p>
      <h1>{{ guide.heading }}</h1>
      <div #body (click)="openSection($event, body)">
        <markdown class="guide-body" [data]="markdown" (ready)="addSectionIds(body)"></markdown>
      </div>
    } @else {
      <h1>Docs</h1>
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
  private readonly route = inject(ActivatedRoute).snapshot;
  private readonly location = inject(Location);
  private readonly app = inject(ApplicationRef);
  private readonly id = this.route.paramMap.get('id') ?? '';
  readonly guide = GUIDES.find((g) => g.id === this.id);
  readonly markdown = GUIDE_MARKDOWN[this.id] ?? '';

  /**
   * Gives each heading the id GitHub would, so the same links work in both places. Set after
   * rendering because Angular's sanitizer strips `id` from the Markdown's HTML.
   */
  addSectionIds(body: HTMLElement) {
    for (const heading of Array.from(body.querySelectorAll('h2, h3, h4'))) {
      heading.id = heading
        .textContent!.trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .replace(/\s/g, '-');
    }
    const { fragment } = this.route;
    // Not before the app settles: hydrating the prerendered page puts the scroll back to the top.
    if (fragment) this.app.whenStable().then(() => this.scrollTo(body, fragment));
  }

  /** A link to a section of this guide scrolls there, without loading the page again. */
  openSection(event: MouseEvent, body: HTMLElement) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const href = (event.target as Element).closest('a')?.getAttribute('href');
    const [path, fragment] = href?.split('#') ?? [];
    if (path !== `/guides/${this.id}` || !fragment) return;
    event.preventDefault();
    this.location.go(`${path}#${fragment}`);
    this.scrollTo(body, fragment);
  }

  private scrollTo(body: HTMLElement, id: string) {
    Array.from(body.querySelectorAll('[id]')).find((el) => el.id === id)?.scrollIntoView();
  }
}
