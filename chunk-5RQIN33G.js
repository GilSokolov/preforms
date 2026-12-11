import{a as y}from"./chunk-ZJSFUSZR.js";import{a}from"./chunk-RLHF4H7O.js";import{a as n}from"./chunk-2TLYSJVS.js";import{a as l}from"./chunk-4LDHBA6N.js";import"./chunk-N7VXYKKQ.js";import{b as g}from"./chunk-WOXWHJEG.js";import{a as F}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{m as v}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as p,Db as d,Eb as s,Mb as f,db as c,fa as m,gc as b,h as o}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var h=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { NumberField, Select, TextField } from '@preforms/ts/fields';

import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-dynamic-form-fetch',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
    providePreformsFetcher((url: string): Observable<Partial<FormElement>[]> => {
      // simulate API returning fields based on selection
      const selection = url.split('/').pop();

      const selectField = new Select({
        key: 'product',
        label: 'Select Product',
        value: selection,
        options: [
          { label: 'Product A', value: 'productA' },
          { label: 'Product B', value: 'productB' },
        ],
        triggers: [
          {
            on: FieldEventType.CHANGE,
            do: TriggerAction.FETCH,
            fetchUrl: '/api/forms/$value',
            mode: 'replace', // replace the current form with fetched fields
          },
        ],
      });

      if (selection === 'productA') {
        return of([
          selectField,
          new TextField({
            key: 'productA_feature',
            label: 'Feature A',
            placeholder: 'Enter feature A',
            required: true,
          }),
          new NumberField({
            key: 'productA_quantity',
            label: 'Quantity',
            min: 1,
            value: 1,
          }),
        ]);
      }

      if (selection === 'productB') {
        return of([
          selectField,
          new TextField({
            key: 'productB_color',
            label: 'Color',
            placeholder: 'Enter color',
            required: true,
          }),
          new NumberField({
            key: 'productB_units',
            label: 'Units',
            min: 1,
            value: 1,
          }),
        ]);
      }

      return of([]);
    }),
  ],
})
export class DynamicFormFetchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Select({
      key: 'product',
      label: 'Select Product',
      options: [
        { label: 'Product A', value: 'productA' },
        { label: 'Product B', value: 'productB' },
      ],
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: '/api/forms/$value',
          mode: 'replace', // replace the current form with fetched fields
        },
      ],
    }),
    new TextField({
      key: 'productA_feature',
      label: 'Feature A',
      placeholder: 'Enter feature A',
      required: true,
    }),
    new NumberField({
      key: 'productA_quantity',
      label: 'Quantity',
      min: 1,
      value: 1,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var i=class u{formChange=new m;fields=[new a({key:"product",label:"Select Product",options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]}),new n({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new l({key:"productA_quantity",label:"Quantity",min:1,value:1}),new F];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||u)};static \u0275cmp=c({type:u,selectors:[["app-dynamic-form-fetch"]],outputs:{formChange:"formChange"},features:[b([g(),y(t=>{let e=t.split("/").pop(),r=new a({key:"product",label:"Select Product",value:e,options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]});return e==="productA"?o([r,new n({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new l({key:"productA_quantity",label:"Quantity",min:1,value:1})]):e==="productB"?o([r,new n({key:"productB_color",label:"Color",placeholder:"Enter color",required:!0}),new l({key:"productB_units",label:"Units",min:1,value:1})]):o([])})])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,r){e&1&&(d(0,"preforms",0),f("submittedData",function(A){return r.logData(A)}),s()),e&2&&p("fields",r.fields)},dependencies:[v],encapsulation:2})};var w={component:i,assets:[{label:"TS",language:"typescript",content:h}]},V=w;export{V as default};
