import{b as v}from"./chunk-CWB4Y257.js";import{a as h}from"./chunk-NMYHLXBR.js";import{a as x}from"./chunk-27LBSQRJ.js";import"./chunk-LI23S5RP.js";import{a as e}from"./chunk-4DQQKQPO.js";import{a as u}from"./chunk-4K2S3RWE.js";import{a as g}from"./chunk-YONA5T7E.js";import"./chunk-5JIXSV4H.js";import{b}from"./chunk-PY7D6YRN.js";import{a as w}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import"./chunk-NVGB5SCF.js";import{b as i,m as y}from"./chunk-YQKXPLDU.js";import"./chunk-JSSA7HG2.js";import"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as m,Eb as p,Fb as c,Nb as d,eb as l,fa as a,hc as f}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var C=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
`;var F=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
`;var o=class r{formChange=new a;fields=[new g({hint:"At least 8 characters. Use a mix of letters and numbers.",minLength:8,autocomplete:"off",icons:[{name:"\u{1F3B2}",side:"left",action:"generatePassword",title:"Generate a random password"},{name:"\u{1F511}",side:"left",expressions:["field.type = field.type === 'text' ? 'password' : 'text'","icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'"]}]}),new u({key:"amount",value:0,min:0,icons:[{name:"\u2795",side:"left",expressions:["field.value++"]},{name:"\u2796",side:"right",expressions:["field.value--"]}]}),new e({key:"search",icons:[{name:"\u274C",side:"left",expressions:["field.value = null"],visible:"field.value"}]}),new e({key:"SKU",placeholder:"Enter unique product SKU",icons:[{name:"\u2139\uFE0F",side:"left",command:"show-modal",commandfor:"sku-info"}]}),new x({key:"sku-info",disabled:!0,closeBtn:!0,width:"400px",height:"350px",fields:[new i("What is SKU?",2),new h(`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.`),new i("Tips for creating SKUs:",3),new v(["Keep it short and consistent (e.g., EB-AP-2026)","Avoid spaces or special characters","Use a pattern that reflects product type or brand"])]}),new e({key:"name",icons:[{name:"\u{1F524}",side:"right",action:"uppercase",title:"Uppercase text"}]}),new e({key:"company",label:"Company",description:"Shown on your invoices.",hint:"You can change this later.",icons:[{name:"\u{1F3E2}",side:"left",slot:"label"},{name:"\u26A0\uFE0F",side:"right",slot:"label",title:"Required for invoicing"},{name:"\u{1F4C4}",side:"left",slot:"description"},{name:"\u{1F4A1}",side:"left",slot:"hint"}]}),new w];logData(n){this.formChange.emit(n)}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=l({type:r,selectors:[["app-icons-form"]],outputs:{formChange:"formChange"},features:[f([b()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(t,s){t&1&&(p(0,"preforms",0),d("submittedData",function(k){return s.logData(k)}),c()),t&2&&m("fields",s.fields)},dependencies:[y],encapsulation:2})};var E={component:o,assets:[{label:"TS",language:"typescript",content:C},{label:"App Config",language:"typescript",content:F}]},z=E;export{z as default};
