import { describe, expect, it } from 'vitest';
import { EXAMPLES } from './examples';
import { HOME_TITLE, pageMetaFor, summary } from './seo';

describe('seo', () => {
  it('gives every example its own title, description and canonical path', () => {
    const pages = EXAMPLES.map((e) => pageMetaFor(`/examples/${e.id}`));
    expect(new Set(pages.map((p) => p.title)).size).toBe(EXAMPLES.length);
    expect(new Set(pages.map((p) => p.path)).size).toBe(EXAMPLES.length);
    for (const p of pages) {
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.description.length).toBeLessThanOrEqual(160);
      expect(p.description).not.toMatch(/[*`#\n]/);
      expect(p.title).not.toBe(HOME_TITLE);
      expect(p.path).toMatch(/^\/examples\/[\w-]+\/$/);
    }
  });

  it('uses the home page text for the home route and an unknown example', () => {
    expect(pageMetaFor('/').title).toBe(HOME_TITLE);
    expect(pageMetaFor('/?x=1#top').path).toBe('/');
    expect(pageMetaFor('/examples/nope').title).toBe(HOME_TITLE);
  });

  it('turns Markdown into plain text cut at a word', () => {
    expect(summary('A **bold** claim with `code`.\n\n### Features\n- one')).toBe('A bold claim with code.');
    const long = summary('word '.repeat(100));
    expect(long.length).toBeLessThanOrEqual(160);
    expect(long.endsWith('…')).toBe(true);
  });
});
