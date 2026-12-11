import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideMarkdown } from 'ngx-markdown';
import { describe, expect, it, vi } from 'vitest';
import { EXAMPLES } from 'src/app/examples';
import { GUIDES } from 'src/app/guides.generated';
import { GuideComponent } from './guide.component';

describe('GuideComponent', () => {
  const open = async (url: string) => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'guides/:id', component: GuideComponent }]),
        provideHttpClient(),
        provideMarkdown(),
      ],
    });
    const harness = await RouterTestingHarness.create(url);
    await harness.fixture.whenStable();
    return harness.routeNativeElement!;
  };

  /** Links to a heading of the same guide, however they are written. */
  const sectionLinks = (page: HTMLElement, id: string) =>
    Array.from(page.querySelectorAll<HTMLAnchorElement>('.guide-body a')).filter((a) =>
      [`/guides/${id}`, ''].includes(a.getAttribute('href')!.split('#')[0]) &&
      a.getAttribute('href')!.includes('#'),
    );

  it.each(GUIDES.map((g) => g.id))('%s: every section link stays on the page', async (id) => {
    const page = await open(`/guides/${id}`);
    for (const link of sectionLinks(page, id)) {
      const [path, hash] = link.getAttribute('href')!.split('#');
      expect(path).toBe(`/guides/${id}`);
      expect(page.querySelector(`[id="${hash}"]`), `#${hash}`).not.toBeNull();
    }
  });

  it.each(GUIDES.map((g) => g.id))('%s: every example link has an example', async (id) => {
    const page = await open(`/guides/${id}`);
    const hrefs = Array.from(page.querySelectorAll('.guide-body a'), (a) => a.getAttribute('href')!);
    const known = EXAMPLES.map((e) => `/examples/${e.id}`);
    expect(hrefs.filter((h) => h.startsWith('/examples/') && !known.includes(h))).toEqual([]);
    expect(hrefs.filter((h) => h.startsWith('https://preforms.dev'))).toEqual([]);
  });

  it('scrolls to the section instead of leaving the page', async () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const page = await open('/guides/cookbook');
    const links = sectionLinks(page, 'cookbook');
    expect(links.length).toBeGreaterThan(10);

    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    links[0].dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
    expect(scroll.mock.contexts[0]).toBe(page.querySelector('[id="1-login-form"]'));
  });
});
