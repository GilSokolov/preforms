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

export interface ExampleDefinition {
  id: string;
  title: string;
  description: string;
  component: Type<ExampleComponent>;
  assets: ExampleAsset[]; // <-- array of code assets
  category?: string;
}
