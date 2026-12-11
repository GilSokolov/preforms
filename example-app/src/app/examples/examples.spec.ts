import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import {
  DECORATIVE_FORM_ELEMENTS,
  providePreformsLazyFields,
  providePreformsLoadAdapter,
} from '@preforms/angular/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATEGORIES } from '../example-registry';
import { GUIDES } from '../guides.generated';
import { SidebarComponent } from '../layout/sidebar/sidebar.component';
import { HttpFetchAdapter } from '../services/fetch';
import { EXAMPLES } from '.';

// EXAMPLE-1: every registered example must mount and have code to show. A new example is
// covered the moment it is added to EXAMPLES; nothing here lists them by hand.
describe('examples', () => {
  it('have unique, URL-safe ids', () => {
    const ids = EXAMPLES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('have a title, a description and a component', async () => {
    for (const e of EXAMPLES) {
      expect(e.title.trim(), e.id).not.toBe('');
      expect(e.description.trim(), e.id).not.toBe('');
      expect((await e.load()).component, e.id).toBeTruthy();
    }
  });

  it('have non-empty code tabs with a label and a language', async () => {
    for (const e of EXAMPLES) {
      const { assets } = await e.load();
      expect(assets.length, `${e.id} has code tabs`).toBeGreaterThan(0);
      for (const a of assets) {
        expect(a.label.trim(), `${e.id} tab label`).not.toBe('');
        expect(a.language.trim(), `${e.id} tab language`).not.toBe('');
        expect(a.content.trim().length, `${e.id} / ${a.label} is empty`).toBeGreaterThan(0);
      }
    }
  });

  it('sit in a known category and link to docs that exist', () => {
    const categories = CATEGORIES.map((c) => c.id) as string[];
    const guides = GUIDES.map((g) => g.id);
    for (const e of EXAMPLES) {
      expect(categories, `${e.id} category`).toContain(e.category);
      expect(e.docs.length, `${e.id} has a related doc`).toBeGreaterThan(0);
      for (const doc of e.docs) {
        expect(doc.label.trim(), `${e.id} doc label`).not.toBe('');
        if (doc.href.startsWith('/guides/')) {
          expect(guides, `${e.id} links ${doc.href}`).toContain(doc.href.slice('/guides/'.length));
        } else {
          expect(doc.href, `${e.id} doc link`).toMatch(/^https:\/\/github\.com\/GilSokolov\/preforms\/blob\/main\/docs\/[\w-]+\.md$/);
        }
      }
    }
  });

  it('lists every example in the sidebar, groups in the order of CATEGORIES', () => {
    const sidebar = TestBed.runInInjectionContext(() => new SidebarComponent());
    const titles = CATEGORIES.map((c) => c.title) as string[];
    const names = sidebar.groupedExamples.map((g) => g.name);
    expect(names).toEqual(titles.filter((t) => names.includes(t)));
    expect(sidebar.groupedExamples.flatMap((g) => g.examples.map((e) => e.id)).sort()).toEqual(
      EXAMPLES.map((e) => e.id).sort(),
    );
  });

  describe('mount', () => {
    let errors: unknown[][];

    beforeEach(() => {
      errors = [];
      vi.spyOn(console, 'error').mockImplementation((...args) => {
        errors.push(args);
      });
      TestBed.configureTestingModule({
        providers: [
          DECORATIVE_FORM_ELEMENTS,
          providePreformsLoadAdapter(HttpFetchAdapter),
          provideHttpClient(),
          provideHttpClientTesting(),
          provideNativeDateAdapter(),
          provideRouter([]),
          providePreformsLazyFields([
            {
              type: 'editor',
              loader: () =>
                import('../custom-form-fields/editor/editor.component').then((m) => m.EditorComponent),
            },
          ]),
        ],
      });
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    for (const example of EXAMPLES) {
      it(`${example.id} renders without console errors`, async () => {
        const { component } = await example.load();
        const fixture = TestBed.createComponent(component);
        await fixture.whenStable();
        fixture.detectChanges();

        const root = fixture.nativeElement as HTMLElement;
        expect(root.children.length + root.textContent!.trim().length, 'rendered nothing').toBeGreaterThan(0);
        expect(errors, 'console.error calls').toEqual([]);
        // An empty value must not reach the page as the word ("Ship to null, Norway").
        expect(root.querySelector('preforms')?.textContent ?? '').not.toMatch(/\b(null|undefined|NaN)\b/);
        fixture.destroy();
      });
    }
  });
});
