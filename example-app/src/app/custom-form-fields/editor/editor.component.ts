import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FormField } from '@preforms/ts';
import { QuillModule } from 'ngx-quill';

export class EditorField extends FormField<string> {
  constructor(key: string) {
    super({ component: 'editor', key });
  }
}

@Component({
  selector: 'app-editor',
  imports: [QuillModule, ReactiveFormsModule],
  template: '<quill-editor [formControl]="control" />',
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
}
