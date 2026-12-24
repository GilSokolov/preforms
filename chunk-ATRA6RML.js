import{a as v}from"./chunk-UTHQT4NZ.js";import{a as c}from"./chunk-JSTUEKJF.js";import"./chunk-4DQQKQPO.js";import"./chunk-5JIXSV4H.js";import{b as C}from"./chunk-GBCJCDOT.js";import{a as d}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import"./chunk-NVGB5SCF.js";import{m as g}from"./chunk-T267ECP7.js";import"./chunk-JSSA7HG2.js";import"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as s,Eb as p,Fb as l,Nb as f,eb as m,fa as i,h as n,hc as u}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var y=`import { Component, EventEmitter, Output } from '@angular/core';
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
