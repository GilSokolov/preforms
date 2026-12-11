import{a as w}from"./chunk-RLHF4H7O.js";import{a as T}from"./chunk-2TLYSJVS.js";import{a as E}from"./chunk-AORW75BT.js";import"./chunk-N7VXYKKQ.js";import{b as O}from"./chunk-WOXWHJEG.js";import{a as j}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{m as F}from"./chunk-BITFOEDZ.js";import{a as N}from"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as C,Db as n,Eb as r,Kb as g,Mb as m,Ob as s,Pa as a,Z as u,_ as c,ac as l,bc as J,db as v,fa as y,gc as S,ka as _,vb as b,wb as h,xb as x}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";function M(o,p){if(o&1){let e=g();n(0,"preforms",6),m("submittedData",function(i){u(e);let f=s();return c(f.formChange.emit(i))}),r()}if(o&2){let e=s();C("fields",e.model)}}function D(o,p){if(o&1){let e=g();n(0,"preforms",6),m("submittedData",function(i){u(e);let f=s();return c(f.formChange.emit(i))}),r()}if(o&2){let e=s();C("fields",e.fromJson)}}var d=class o{formChange=new y;from=_("code");model=[new T({key:"name",label:"Full name",required:!0}),new E({required:!0}),new w({key:"plan",label:"Plan",options:["personal","team"]}),new j("Save")];json=JSON.stringify(this.model,null,2);fromJson=N(JSON.parse(this.json));static \u0275fac=function(e){return new(e||o)};static \u0275cmp=v({type:o,selectors:[["app-model-to-json"]],outputs:{formChange:"formChange"},features:[S([O()])],decls:13,vars:4,consts:[[1,"model-to-json"],["role","group","aria-label","Render from"],["type","button",3,"click"],[3,"fields"],["aria-label","The same form as JSON"],["tabindex","0","aria-label","JSON of the form"],[3,"submittedData","fields"]],template:function(e,t){e&1&&(n(0,"div",0)(1,"div",1)(2,"button",2),m("click",function(){return t.from.set("code")}),l(3,"Code"),r(),n(4,"button",2),m("click",function(){return t.from.set("json")}),l(5,"JSON"),r()(),h(6,M,1,1,"preforms",3)(7,D,1,1,"preforms",3),n(8,"section",4)(9,"h3"),l(10,"The same form, as JSON"),r(),n(11,"pre",5),l(12),r()()()),e&2&&(a(2),b("aria-pressed",t.from()==="code"),a(2),b("aria-pressed",t.from()==="json"),a(2),x(t.from()==="code"?6:7),a(6),J(t.json))},dependencies:[F],styles:[`.model-to-json{display:grid;gap:1rem}pre{overflow:auto;max-height:18rem}
`],encapsulation:2})};var k=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, normalizeForm } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Select, TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

@Component({
  selector: 'app-model-to-json',
  template: \`
    <div class="model-to-json">
      <div role="group" aria-label="Render from">
        <button type="button" [attr.aria-pressed]="from() === 'code'" (click)="from.set('code')">Code</button>
        <button type="button" [attr.aria-pressed]="from() === 'json'" (click)="from.set('json')">JSON</button>
      </div>

      <!-- One form at a time: both have the same ids, and ids must be unique on a page. -->
      @if (from() === 'code') {
        <preforms (submittedData)="formChange.emit($event)" [fields]="model" />
      } @else {
        <preforms (submittedData)="formChange.emit($event)" [fields]="fromJson" />
      }

      <section aria-label="The same form as JSON">
        <h3>The same form, as JSON</h3>
        <pre tabindex="0" aria-label="JSON of the form">{{ json }}</pre>
      </section>
    </div>
  \`,
  styles: \`
    .model-to-json { display: grid; gap: 1rem; }
    pre { overflow: auto; max-height: 18rem; }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ModelToJsonComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly from = signal<'code' | 'json'>('code');

  // A form built from classes...
  readonly model = [
    new TextField({ key: 'name', label: 'Full name', required: true }),
    new Email({ required: true }),
    new Select({ key: 'plan', label: 'Plan', options: ['personal', 'team'] }),
    new Submit('Save'),
  ];

  // ...is already data: stringify it, send it anywhere, and read it back.
  readonly json = JSON.stringify(this.model, null, 2);
  readonly fromJson = normalizeForm(JSON.parse(this.json)) as FormElement[];
}
`;var P={component:d,assets:[{label:"TS",language:"typescript",content:k}]},ee=P;export{ee as default};
