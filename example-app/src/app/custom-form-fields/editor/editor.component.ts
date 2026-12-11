import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FormField } from '@preforms/ts';
import { QuillModule } from 'ngx-quill';
import type Quill from 'quill';
import type Toolbar from 'quill/modules/toolbar';

// Quill draws its drop-downs as buttons with only an icon, so a screen reader needs a name.
const PICKER_NAMES: Record<string, string> = {
  'ql-header': 'Heading',
  'ql-size': 'Size',
  'ql-font': 'Font',
  'ql-color': 'Text colour',
  'ql-background': 'Highlight colour',
  'ql-align': 'Alignment',
};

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
    <quill-editor [formControl]="control" (onEditorCreated)="nameControls($event)" />
  `,
  styleUrl: './editor.component.scss',
})
export class EditorComponent
  extends BaseFieldComponent<FormControl<string>, EditorField>
  implements OnInit
{
  // The injected document works on the server too (a prerender has no global `document`).
  private readonly document = inject(DOCUMENT);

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

  nameControls(editor: Quill) {
    // Quill's editing area is a plain div, so it has to be told what it is.
    editor.root.setAttribute('role', 'textbox');
    editor.root.setAttribute('aria-multiline', 'true');
    editor.root.setAttribute('aria-labelledby', `${this.field.id}-label`);

    const toolbar = (editor.getModule('toolbar') as Toolbar | undefined)?.container;
    toolbar?.querySelectorAll('.ql-picker').forEach((picker) => {
      const kind = Object.keys(PICKER_NAMES).find((name) => picker.classList.contains(name));
      if (kind) picker.querySelector('.ql-picker-label')?.setAttribute('aria-label', PICKER_NAMES[kind]);
    });
  }
}
