import{a as h}from"./chunk-62UHPGGW.js";import{a as b}from"./chunk-AKML6U2T.js";import{a as g}from"./chunk-FJF4LKJJ.js";import{b as w}from"./chunk-ZEPQTL5I.js";import{a as v}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{m as y}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as c,Db as u,Eb as f,Mb as d,db as l,fa as p,gc as C,h as i}from"./chunk-TISHW4DH.js";import{a as m,b as a}from"./chunk-PGHOU3HN.js";var E=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { ComparisonOperator, FieldEventType, fetchOptions } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Autocomplete } from '@preforms/ts/fields';
import { of } from 'rxjs';

const COUNTRIES = ['Cyprus', 'Czechia', 'France', 'Finland', 'Germany', 'Greece', 'Ireland'];

@Component({
  selector: 'app-autocomplete-search',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  providers: [
    provideNativeForms(),
    // Stands in for a real endpoint. A server would do the filtering.
    providePreformsFetcher((url: string) => {
      const q = decodeURIComponent(url.split('q=')[1] ?? '').toLowerCase();
      const results = COUNTRIES.filter((c) => c.toLowerCase().includes(q)).map((name) => ({
        code: name.slice(0, 2).toUpperCase(),
        name,
      }));
      return of({ results });
    }),
  ],
})
export class AutocompleteSearchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Autocomplete('country', [], {
      label: 'Country',
      hint: 'Type two letters or more; suggestions come from the server.',
      triggers: [
        {
          // \`input\` fires as the user types; \`change\` only fires when the box is committed.
          ...fetchOptions('/api/countries?q=$value', {
            on: FieldEventType.INPUT,
            from: 'results',
            value: 'name',
            label: 'code',
          }),
          debounce: 250,
          condition: { operator: ComparisonOperator.NOT_EMPTY, value: '' }, // \`value\` is required by the type, unused here
        },
      ],
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var S=["Cyprus","Czechia","France","Finland","Germany","Greece","Ireland"],n=class s{formChange=new p;fields=[new g("country",[],{label:"Country",hint:"Type two letters or more; suggestions come from the server.",triggers:[a(m({},h("/api/countries?q=$value",{on:"input",from:"results",value:"name",label:"code"})),{debounce:250,condition:{operator:"notEmpty",value:""}})]}),new v];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||s)};static \u0275cmp=l({type:s,selectors:[["app-autocomplete-search"]],outputs:{formChange:"formChange"},features:[C([w(),b(t=>{let e=decodeURIComponent(t.split("q=")[1]??"").toLowerCase(),r=S.filter(o=>o.toLowerCase().includes(e)).map(o=>({code:o.slice(0,2).toUpperCase(),name:o}));return i({results:r})})])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,r){e&1&&(u(0,"preforms",0),d("submittedData",function(T){return r.logData(T)}),f()),e&2&&c("fields",r.fields)},dependencies:[y],encapsulation:2})};var O={component:n,assets:[{label:"TS",language:"typescript",content:E}]},H=O;export{H as default};
