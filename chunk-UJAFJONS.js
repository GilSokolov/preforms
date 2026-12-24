import{a as u}from"./chunk-4DQQKQPO.js";import{a as c}from"./chunk-SGYATUJL.js";import"./chunk-5JIXSV4H.js";import{b as C}from"./chunk-GBCJCDOT.js";import{a as d}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import"./chunk-NVGB5SCF.js";import{m as g}from"./chunk-T267ECP7.js";import"./chunk-JSSA7HG2.js";import"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as i,Eb as s,Fb as p,Nb as l,eb as a,fa as m,hc as f}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var o=class r{formChange=new m;fields=[new u({key:"name",label:"Full name",placeholder:"John Doe",required:!0}),new c({placeholder:"you@example.com"}),new d("Save")];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=a({type:r,selectors:[["app-basic-form"]],outputs:{formChange:"formChange"},features:[f([C()])],decls:1,vars:1,consts:[["errorSummary","",3,"submittedData","fields"]],template:function(e,n){e&1&&(s(0,"preforms",0),l("submittedData",function(v){return n.logData(v)}),p()),e&2&&i("fields",n.fields)},dependencies:[g],encapsulation:2})};var b=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

@Component({
  selector: 'app-basic-form',
  template: \` <preforms errorSummary (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class BasicFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [
    new TextField({
      key: 'name',
      label: 'Full name',
      placeholder: 'John Doe',
      required: true,
    }),

    new Email({
      placeholder: 'you@example.com',
    }),

    new Submit('Save'),
  ];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var F={component:o,assets:[{label:"TS",language:"typescript",content:b}]},J=F;export{J as default};
