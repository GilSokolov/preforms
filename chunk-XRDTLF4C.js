import{a as f}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import{a as u}from"./chunk-N3XUONNV.js";import{m as c}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as m,Db as s,Eb as p,Mb as d,db as l,fa as a}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var o=class extends u{constructor(t,e){super({component:"editor",key:t,label:e})}};var r=class n{formChange=new a;fields=[new o("blogContent","Blog post"),new f("Save")];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=l({type:n,selectors:[["app-lazy-loading"]],outputs:{formChange:"formChange"},decls:1,vars:1,consts:[[2,"max-width","none",3,"submittedData","fields"]],template:function(e,i){e&1&&(s(0,"preforms",0),d("submittedData",function(y){return i.logData(y)}),p()),e&2&&m("fields",i.fields)},dependencies:[c],encapsulation:2})};var g=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { Submit } from '@preforms/ts/buttons';
import { EditorField } from './editor';

@Component({
  selector: 'app-lazy-loading',
  template: \` <preforms style="max-width: none" (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
})
export class LazyLoadingFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [new EditorField('blogContent', 'Blog post'), new Submit('Save')];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var C=`import { DOCUMENT } from '@angular/common';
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
  template: \`
    <span class="editor-label" [id]="field.id + '-label'">{{ field.label }}</span>
    <quill-editor [formControl]="control" (onEditorCreated)="nameEditor($event)" />
  \`,
})
export class EditorComponent
  extends BaseFieldComponent<FormControl<string>, EditorField>
  implements OnInit
{
  // The injected document works on the server too (a prerender has no global \`document\`).
  private readonly document = inject(DOCUMENT);

  // Quill's editing area is a plain div, so it has to be told what it is.
  nameEditor(editor: Quill) {
    editor.root.setAttribute('role', 'textbox');
    editor.root.setAttribute('aria-multiline', 'true');
    editor.root.setAttribute('aria-labelledby', \`\${this.field.id}-label\`);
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
}`;var b=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
`;var F={component:r,assets:[{label:"TS",language:"typescript",content:g},{label:"editor.component.ts",language:"typescript",content:C},{label:"app.config.ts",language:"typescript",content:b}]},j=F;export{j as default};
