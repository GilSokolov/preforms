import { ResolveFn } from '@angular/router';
import { EXAMPLES } from './examples';
import { GUIDES } from './guides.generated';

export const SITE = 'https://preforms.dev';
export const SITE_NAME = 'Preforms';

export const NOT_FOUND_TITLE = `Page not found | ${SITE_NAME}`;
export const HOME_TITLE = 'Preforms: dynamic forms for Angular, written as data';
export const HOME_DESCRIPTION =
  'Preforms is a form engine for Angular where a form is data: fields declare their own validation, triggers and options, and a server or a model can send the whole form as JSON.';

/** What a search result and a link preview show for one route. */
export interface PageMeta {
  title: string;
  description: string;
  /** Path on the site, starting with `/`. */
  path: string;
}

/**
 * An example's description is Markdown that can run for pages. A search result shows about
 * 160 characters of plain text, so keep the text before the first heading or list, without
 * the Markdown marks, cut at a word.
 */
export function summary(markdown: string, max = 160): string {
  const lead = markdown.split(/^\s*(?:#{1,6}\s|[-*]\s)/m)[0] ?? '';
  // A description that opens with a heading has no lead: use all of it.
  const plain = (lead.trim() ? lead : markdown)
    .replace(/[*_`#>]/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}

export const GUIDES_TITLE = `Docs | ${SITE_NAME}`;
export const EXAMPLES_TITLE = `Examples | ${SITE_NAME}`;

const guideOf = (id: string | null | undefined) => GUIDES.find((g) => g.id === id);

/** Route `title` for `guides/:id`. */
export const guideTitle: ResolveFn<string> = (route) => {
  const guide = guideOf(route.paramMap.get('id'));
  return guide ? `${guide.title} | ${SITE_NAME}` : `Guide not found | ${SITE_NAME}`;
};

/** The example behind `/examples/:id`, or undefined for an unknown id. */
const exampleOf = (id: string | null | undefined) => EXAMPLES.find((e) => e.id === id);

/** Route `title` for `examples/:id`: the example's own title, so each page has its own. */
export const exampleTitle: ResolveFn<string> = (route) => {
  const example = exampleOf(route.paramMap.get('id'));
  return example ? `${example.title} | ${SITE_NAME}` : NOT_FOUND_TITLE;
};

/** Description, title and path for a URL path, for the tags a route's `title` does not cover. */
export function pageMetaFor(url: string): PageMeta {
  const path = url.split(/[?#]/)[0] || '/';
  const match = /^\/examples\/([^/]+)\/?$/.exec(path);
  const example = match ? exampleOf(decodeURIComponent(match[1])) : undefined;
  if (example) {
    return {
      title: `${example.title} | ${SITE_NAME}`,
      description: summary(example.description),
      path: `/examples/${example.id}/`,
    };
  }
  const g = /^\/guides\/([^/]+)\/?$/.exec(path);
  const guide = g ? guideOf(decodeURIComponent(g[1])) : undefined;
  if (guide) {
    return {
      title: `${guide.title} | ${SITE_NAME}`,
      description: summary(guide.lead),
      path: `/guides/${guide.id}/`,
    };
  }
  if (/^\/guides\/?$/.test(path)) {
    return { title: GUIDES_TITLE, description: 'Guides for Preforms: migrating from ngx-formly or Reactive Forms, building Angular forms from JSON, recipes and troubleshooting.', path: '/guides/' };
  }
  if (/^\/examples\/?$/.test(path)) {
    return { title: EXAMPLES_TITLE, description: 'Live Angular form examples with their code: fields, validation, forms from JSON and custom components.', path: '/examples/' };
  }
  return { title: HOME_TITLE, description: HOME_DESCRIPTION, path: path === '/' ? '/' : path };
}

/** Sets the description, canonical link and Open Graph tags from the current route. */
export function applyMeta(
  doc: Document,
  meta: { updateTag(tag: { name?: string; property?: string; content: string }): unknown },
  page: PageMeta,
) {
  const url = `${SITE}${page.path}`;
  meta.updateTag({ name: 'description', content: page.description });
  meta.updateTag({ property: 'og:title', content: page.title });
  meta.updateTag({ property: 'og:description', content: page.description });
  meta.updateTag({ property: 'og:url', content: url });
  meta.updateTag({ name: 'twitter:title', content: page.title });
  meta.updateTag({ name: 'twitter:description', content: page.description });
  let link = doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = doc.createElement('link');
    link.rel = 'canonical';
    doc.head.appendChild(link);
  }
  link.href = url;
}

