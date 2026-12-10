import { EventEmitter, Type } from '@angular/core';

export interface ExampleAsset {
  label: string; // Tab label, e.g. "TS", "HTML", "SCSS"
  language: string; // Highlight.js language, e.g. "typescript", "html", "scss"
  content: string; // Lazy loader function
}

/** What an example component must offer: `formChange` carries the submitted values to the page. */
export interface ExampleComponent {
  formChange: EventEmitter<Record<string, unknown>>;
}

/** The sidebar groups, in the order a visitor should meet them. */
export const CATEGORIES = [
  { id: 'getting-started', title: 'Getting started' },
  { id: 'fields', title: 'Fields' },
  { id: 'validation', title: 'Validation' },
  { id: 'data-driven', title: 'Data-driven forms' },
  { id: 'customising', title: 'Customising' },
  { id: 'showcase', title: 'Showcase' },
] as const;

export type ExampleCategory = (typeof CATEGORIES)[number]['id'];

/** A "Related docs" link: a path on this site (starts with `/`) or a full URL. */
export interface ExampleDoc {
  label: string;
  href: string;
}

const REPO_DOCS = 'https://github.com/GilSokolov/preforms/blob/main/docs/';

/** A link to a guide page on this site (`id` is one of `GUIDES`). */
export const guideDoc = (id: string, label: string): ExampleDoc => ({ label, href: `/guides/${id}` });

/** A link to a Markdown file in the repository's `docs/` folder (`file` has no extension). */
export const repoDoc = (file: string, label: string): ExampleDoc => ({
  label,
  href: `${REPO_DOCS}${file}.md`,
});

export interface ExampleDefinition {
  id: string;
  title: string;
  /** Markdown. Starts with one plain sentence: search results and link previews show it. */
  description: string;
  component: Type<ExampleComponent>;
  /** Put the live demo above the description, for an example that is meant to be played. */
  demoFirst?: boolean;
  assets: ExampleAsset[]; // <-- array of code assets
  /** The sidebar group. Examples show in the order of `EXAMPLES` inside it. */
  category: ExampleCategory;
  /** Where to read more: at least one link. */
  docs: ExampleDoc[];
}
