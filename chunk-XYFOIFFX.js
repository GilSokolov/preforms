import{a as g}from"./chunk-V7WVC7ON.js";import{a as F}from"./chunk-NJIELHRO.js";import{a as y}from"./chunk-EUCBKZQB.js";import{a as e}from"./chunk-2TLYSJVS.js";import{a as i}from"./chunk-N7VXYKKQ.js";import{b as C}from"./chunk-WOXWHJEG.js";import{a as w}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{m as v}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as p,Db as d,Eb as u,Mb as f,db as s,fa as l,gc as c}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var o=class extends y{component="details"};var n=class r{formChange=new l;fields=[new F({key:"account",fields:[new e({key:"username",placeholder:"Username"}),new e({key:"email",placeholder:"Email"})]}),new g([new e({key:"city",placeholder:"City"}),new e({key:"country",placeholder:"Country"})],{columns:"1fr 1fr"}),new o({label:"Advanced Settings",fields:[new i({type:"checkbox",key:"advancedFlag"}),new i({type:"text",key:"advancedValue",placeholder:"Optional"})]}),new w("Save")];logData(a){this.formChange.emit(a)}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=s({type:r,selectors:[["app-layouts-form"]],outputs:{formChange:"formChange"},features:[c([C()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(t,m){t&1&&(d(0,"preforms",0),f("submittedData",function(k){return m.logData(k)}),u()),t&2&&p("fields",m.fields)},dependencies:[v],encapsulation:2})};var h=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField, InputField } from '@preforms/ts/fields';
import { Fieldset, FormGrid, Details } from '@preforms/ts/layout';

@Component({
  selector: 'app-layouts-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class LayoutsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Fieldset({
      key: 'account',
      fields: [
        new TextField({ key: 'username', placeholder: 'Username' }),
        new TextField({ key: 'email', placeholder: 'Email' }),
      ],
    }),
    new FormGrid(
      [
        new TextField({ key: 'city', placeholder: 'City' }),
        new TextField({ key: 'country', placeholder: 'Country' }),
      ],
      { columns: '1fr 1fr' },
    ),
    new Details({
      label: 'Advanced Settings',
      fields: [
        new InputField({ type: 'checkbox', key: 'advancedFlag' }),
        new InputField({ type: 'text', key: 'advancedValue', placeholder: 'Optional' }),
      ],
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var b={component:n,assets:[{label:"TS",language:"typescript",content:h}]},j=b;export{j as default};
