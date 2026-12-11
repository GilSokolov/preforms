import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { sass } from '@codemirror/lang-sass';
import { codeFolding, foldGutter, foldKeymap, LanguageSupport } from '@codemirror/language';
import { EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, keymap, lineNumbers } from '@codemirror/view';

const LANGUAGES: Record<string, () => LanguageSupport> = {
  typescript: () => javascript({ typescript: true }),
  html: () => html(),
  css: () => css(),
  scss: () => sass(),
};

const layout = EditorView.theme({
  // A long file scrolls inside the box, so its sideways scrollbar stays in reach.
  '&': { maxHeight: '70vh', fontSize: '0.85rem', borderRadius: '6px' },
  '.cm-scroller': { overflow: 'auto', lineHeight: '1.6' },
  '.cm-foldGutter span': { cursor: 'pointer', padding: '0 4px' },
});

/** A read-only editor with line numbers and foldable blocks. Loaded only when code is shown. */
export function createViewer(parent: Element, code: string, language: string, label: string) {
  return new EditorView({
    parent,
    doc: code.trimEnd(),
    extensions: [
      lineNumbers(),
      codeFolding(),
      foldGutter(),
      keymap.of(foldKeymap),
      EditorState.readOnly.of(true),
      EditorView.editable.of(false),
      // Focusable, so the fold shortcuts and keyboard scrolling work.
      EditorView.contentAttributes.of({
        tabindex: '0',
        'aria-label': `${label} code`,
        'aria-readonly': 'true',
      }),
      LANGUAGES[language]?.() ?? [],
      oneDark,
      layout,
    ],
  });
}
