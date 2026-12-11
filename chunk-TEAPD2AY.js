import{a as b}from"./chunk-HI37O44P.js";import{a as C}from"./chunk-TTIWHQUA.js";import"./chunk-EUCBKZQB.js";import{a as o}from"./chunk-2TLYSJVS.js";import{a as w}from"./chunk-4LDHBA6N.js";import{a as x}from"./chunk-K6W7EBGJ.js";import"./chunk-N7VXYKKQ.js";import{b as k}from"./chunk-WOXWHJEG.js";import{a as y}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{a as h,b as s,m as F}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as d,Db as f,Eb as u,Mb as g,db as c,fa as p,gc as v}from"./chunk-TISHW4DH.js";import{a as l,b as m}from"./chunk-PGHOU3HN.js";var A=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { Submit } from '@preforms/ts/buttons';
import { NumberField, TextField } from '@preforms/ts/fields';
import {
  Dialog,
  Caption,
  List,
  Title,
  TitleLevel,
} from '@preforms/ts/layout';
import { Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-icons-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
  ],
})
export class IconsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({
      hint: 'At least 8 characters. Use a mix of letters and numbers.',
      minLength: 8,
      autocomplete: 'off',
      icons: [
        {
          name: '\u{1F3B2}',
          side: 'left',
          action: 'generatePassword',
          title: 'Generate a random password',
        },
        {
          name: '\u{1F511}',
          side: 'left',
          expressions: [
            "field.type = field.type === 'text' ? 'password' : 'text'",
            "icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'",
          ],
        },
      ],
    }),

    new NumberField({
      key: 'amount',
      value: 0,
      min: 0,
      icons: [
        {
          name: '\u2795',
          side: 'left',
          expressions: ['field.value++'],
        },
        {
          name: '\u2796',
          side: 'right',
          expressions: ['field.value--'],
        },
      ],
    }),

    new TextField({
      key: 'search',
      icons: [
        {
          name: '\u274C',
          side: 'left',
          expressions: ['field.value = null'],
          visible: 'field.value',
        },
      ],
    }),

    new TextField({
      key: 'SKU',
      placeholder: 'Enter unique product SKU',
      icons: [
        {
          name: '\u2139\uFE0F',
          side: 'left',
          command: 'show-modal',
          commandfor: 'sku-info',
        },
      ],
    }),

    new Dialog({
      key: 'sku-info',
      disabled: true,
      closeBtn: true,
      width: '400px',
      height: '350px',
      fields: [
        new Title('What is SKU?', TitleLevel.H2),
        new Caption(
          \`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.\`,
        ),
        new Title('Tips for creating SKUs:', TitleLevel.H3),
        new List([
          'Keep it short and consistent (e.g., EB-AP-2026)',
          'Avoid spaces or special characters',
          'Use a pattern that reflects product type or brand',
        ]),
      ],
    }),

    new TextField({
      key: 'name',
      icons: [
        {
          name: '\u{1F524}',
          side: 'right',
          action: 'uppercase', // custom action injected via token
          title: 'Uppercase text',
        },
      ],
    }),

    // Plain icons beside the label, description and hint: \`slot\` says where. Decoration only.
    new TextField({
      key: 'company',
      label: 'Company',
      description: 'Shown on your invoices.',
      hint: 'You can change this later.',
      icons: [
        { name: '\u{1F3E2}', side: 'left', slot: 'label' },
        { name: '\u26A0\uFE0F', side: 'right', slot: 'label', title: 'Required for invoicing' },
        { name: '\u{1F4C4}', side: 'left', slot: 'description' },
        { name: '\u{1F4A1}', side: 'left', slot: 'hint' },
      ],
    }),

    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var P=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldActionContext } from '@preforms/angular/core';
import { providePreformsFieldActions } from '@preforms/angular/core';
import { generatePassword } from './utils/generate-password';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsFieldActions({
      randomize: (ctx: FieldActionContext) => {
        // Example: set a random value
        if (ctx.control && typeof ctx.control.setValue === 'function') {
          ctx.control.setValue(Math.floor(Math.random() * 100));
        }
      },
      uppercase: (ctx: FieldActionContext) => {
        const val = ctx.control.value;
        ctx.control.setValue(typeof val === 'string' ? val.toUpperCase() : val);
      },
      generatePassword: (ctx: FieldActionContext) => {
        const newPwd = generatePassword(12, {
          uppercase: true,
          lowercase: true,
          numbers: true,
          symbols: true,
        });
        ctx.control.setValue(newPwd);
      },
    }),
  ],
};
`;var n=class extends h{options;constructor(t){let e=Array.isArray(t)?{options:t}:t;super(m(l({className:e.className||"preforms-form-list"},e),{component:"list"})),this.options=e.options}};var i=class r{formChange=new p;fields=[new x({hint:"At least 8 characters. Use a mix of letters and numbers.",minLength:8,autocomplete:"off",icons:[{name:"\u{1F3B2}",side:"left",action:"generatePassword",title:"Generate a random password"},{name:"\u{1F511}",side:"left",expressions:["field.type = field.type === 'text' ? 'password' : 'text'","icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'"]}]}),new w({key:"amount",value:0,min:0,icons:[{name:"\u2795",side:"left",expressions:["field.value++"]},{name:"\u2796",side:"right",expressions:["field.value--"]}]}),new o({key:"search",icons:[{name:"\u274C",side:"left",expressions:["field.value = null"],visible:"field.value"}]}),new o({key:"SKU",placeholder:"Enter unique product SKU",icons:[{name:"\u2139\uFE0F",side:"left",command:"show-modal",commandfor:"sku-info"}]}),new C({key:"sku-info",disabled:!0,closeBtn:!0,width:"400px",height:"350px",fields:[new s("What is SKU?",2),new b(`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.`),new s("Tips for creating SKUs:",3),new n(["Keep it short and consistent (e.g., EB-AP-2026)","Avoid spaces or special characters","Use a pattern that reflects product type or brand"])]}),new o({key:"name",icons:[{name:"\u{1F524}",side:"right",action:"uppercase",title:"Uppercase text"}]}),new o({key:"company",label:"Company",description:"Shown on your invoices.",hint:"You can change this later.",icons:[{name:"\u{1F3E2}",side:"left",slot:"label"},{name:"\u26A0\uFE0F",side:"right",slot:"label",title:"Required for invoicing"},{name:"\u{1F4C4}",side:"left",slot:"description"},{name:"\u{1F4A1}",side:"left",slot:"hint"}]}),new y];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=c({type:r,selectors:[["app-icons-form"]],outputs:{formChange:"formChange"},features:[v([k()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,a){e&1&&(f(0,"preforms",0),g("submittedData",function(D){return a.logData(D)}),u()),e&2&&d("fields",a.fields)},dependencies:[F],encapsulation:2})};var S={component:i,assets:[{label:"TS",language:"typescript",content:A},{label:"App Config",language:"typescript",content:P}]},ee=S;export{ee as default};
