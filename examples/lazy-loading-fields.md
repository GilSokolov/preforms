# Lazy Loaded Fields

Demonstrates lazy-loading custom fields. The editor field component is loaded only when required.

Live demo: https://preforms.dev/examples/lazy-loading-fields

## lazy-loading.component.ts

```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { Submit } from '@preforms/ts/buttons';
import { EditorField } from './editor';

@Component({
  selector: 'app-lazy-loading',
  template: ` <preforms style="max-width: none" (submittedData)="logData($event)" [fields]="fields" /> `,
  imports: [Preforms],
})
export class LazyLoadingFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [new EditorField('blogContent', 'Blog post'), new Submit('Save')];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
```

## editor.component.ts (editor.component.snippet)

```typescript
import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FormField } from '@preforms/ts';
import { QuillModule } from 'ngx-quill';
import type Quill from 'quill';

export class EditorField extends FormField<string> {
  constructor(key: string, label: string) {
    super({ component: 'editor', key, label });
  }
}

@Component({
  selector: 'app-editor',
  imports: [QuillModule, ReactiveFormsModule],
  template: `
    <span class="editor-label" [id]="field.id + '-label'">{{ field.label }}</span>
    <quill-editor [formControl]="control" (onEditorCreated)="nameEditor($event)" />
  `,
})
export class EditorComponent
  extends BaseFieldComponent<FormControl<string>, EditorField>
  implements OnInit
{
  // The injected document works on the server too (a prerender has no global `document`).
  private readonly document = inject(DOCUMENT);

  // Quill's editing area is a plain div, so it has to be told what it is.
  nameEditor(editor: Quill) {
    editor.root.setAttribute('role', 'textbox');
    editor.root.setAttribute('aria-multiline', 'true');
    editor.root.setAttribute('aria-labelledby', `${this.field.id}-label`);
  }

  // lazy load css
  ngOnInit() {
    const id = 'quill-theme';
    if (!this.document.getElementById(id)) {
      const link = this.document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css';
      this.document.head.appendChild(link);
    }
  }
}
```

## app.config.ts (app.config.snippet)

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsLazyFields([
      {
        type: 'editor',
        loader: () => import('./custom-form-fields/editor/editor.component')
          .then((m) => m.EditorComponent),
      },
    ]),
  ],
};
```
