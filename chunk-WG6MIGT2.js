import{a as v}from"./chunk-AKML6U2T.js";import{a as c}from"./chunk-QFAXOPLJ.js";import"./chunk-SB54JQWR.js";import"./chunk-SMQ72Q4A.js";import{b as C}from"./chunk-ZEPQTL5I.js";import{a as d}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{m as g}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as s,Db as p,Eb as l,Mb as f,db as m,fa as i,gc as u,h as n}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var y=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { UserName } from '@preforms/ts/semantic';
import { of } from 'rxjs';

@Component({
  selector: 'app-async-validate',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  providers: [
    provideNativeForms(),
    providePreformsFetcher((url: string) => {
      if (url.includes('/check-username/')) {
        const value = url.split('/').pop();

        const errors = value === 'admin' ? { taken: { message: 'already taken' } } : null;

        return of([{ errors, id: 'username' }]);
      }

      return of([]);
    }),
  ],
})
export class AsyncValidationComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new UserName({
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.VALIDATE_ASYNC,
          fetchUrl: '/api/check-username/$value',
        },
      ],
      required: true,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var o=class a{formChange=new i;fields=[new c({triggers:[{on:"change",do:"validateAsync",fetchUrl:"/api/check-username/$value"}],required:!0}),new d];logData(e){this.formChange.emit(e)}static \u0275fac=function(r){return new(r||a)};static \u0275cmp=m({type:a,selectors:[["app-async-validate"]],outputs:{formChange:"formChange"},features:[u([C(),v(e=>{if(e.includes("/check-username/")){let t=e.split("/").pop()==="admin"?{taken:{message:"already taken"}}:null;return n([{errors:t,id:"username"}])}return n([])})])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(r,t){r&1&&(p(0,"preforms",0),f("submittedData",function(h){return t.logData(h)}),l()),r&2&&s("fields",t.fields)},dependencies:[g],encapsulation:2})};var E={component:o,assets:[{label:"TS",language:"typescript",content:y}]},$=E;export{$ as default};
