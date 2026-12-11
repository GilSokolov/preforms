import{a as f}from"./chunk-2TLYSJVS.js";import"./chunk-N7VXYKKQ.js";import{b as g}from"./chunk-WOXWHJEG.js";import{a as d}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{m as c}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as m,Db as s,Eb as p,Mb as l,db as i,fa as a,gc as u}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var v=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';

@Component({
  selector: 'app-validation-form',
  template: \` <preforms (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ValidationFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [
    new TextField({
      key: 'username',
      hint: '3-30 characters. No spaces.',
      minLength: 3,
      maxLength: 30,
      pattern: ['^[a-zA-Z0-9_]+$', 'letters, numbers, underscore only'],
      required: true,
    }),

    new Submit('Save'),
  ];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var t=class n{formChange=new a;fields=[new f({key:"username",hint:"3-30 characters. No spaces.",minLength:3,maxLength:30,pattern:["^[a-zA-Z0-9_]+$","letters, numbers, underscore only"],required:!0}),new d("Save")];logData(o){this.formChange.emit(o)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=i({type:n,selectors:[["app-validation-form"]],outputs:{formChange:"formChange"},features:[u([g()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,r){e&1&&(s(0,"preforms",0),l("submittedData",function(C){return r.logData(C)}),p()),e&2&&m("fields",r.fields)},dependencies:[c],encapsulation:2})};var b={component:t,assets:[{label:"TS",language:"typescript",content:v}]},O=b;export{O as default};
