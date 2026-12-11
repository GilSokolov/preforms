import{a as r}from"./chunk-PKG45PWA.js";import{a as n}from"./chunk-IVM4HJXG.js";import{a}from"./chunk-GILIYHYU.js";import{a as i}from"./chunk-UOBGXFJT.js";import"./chunk-SMQ72Q4A.js";import{b}from"./chunk-ZEPQTL5I.js";import{a as w}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{m as D}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as p,Db as c,Eb as u,Mb as f,db as d,fa as l,gc as g}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var A=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { DateField, NumberField } from '@preforms/ts/fields';
import { Email, Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-cross-validation-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class CrossValidationFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({
      minLength: 8,
      hint: 'At least 8 characters',
    }),

    new Password({
      key: 'confirmPassword',
      label: 'Confirm password',
      triggers: [
        {
          on: 'input',
          do: TriggerAction.VALIDATE,
          validation: {
            operator: 'eq',
            compareTo: 'password',
            message: 'must match password',
          },
        },
      ],
    }),

    new Email({
      placeholder: 'you@example.com',
    }),

    new Email({
      key: 'confirmEmail',
      label: 'Confirm Email',
      triggers: [
        {
          on: 'input',
          do: TriggerAction.VALIDATE,
          validation: {
            operator: 'eq',
            compareTo: 'email',
            message: 'must match email',
          },
        },
      ],
    }),

    new DateField({
      key: 'startDate',
      label: 'Start date',
    }),

    new DateField({
      key: 'endDate',
      label: 'End date',
      triggers: [
        {
          on: 'change',
          do: TriggerAction.VALIDATE,
          validation: {
            operator: 'gt',
            compareTo: 'startDate',
            message: 'must be after start date',
          },
          source: ['startDate', 'endDate'],
        },
      ],
    }),

    new NumberField({
      key: 'orderAmount',
      label: 'Order amount ($)',
      min: 0,
    }),

    new NumberField({
      key: 'discount',
      label: 'Discount ($)',
      triggers: [
        {
          on: 'blur',
          do: TriggerAction.VALIDATE,
          validation: {
            operator: 'lt',
            compareTo: 'orderAmount',
            message: 'cannot exceed order amount',
          },
          source: ['orderAmount', 'discount'],
        },
      ],
    }),

    new Submit('Create Account'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var o=class s{formChange=new l;fields=[new i({minLength:8,hint:"At least 8 characters"}),new i({key:"confirmPassword",label:"Confirm password",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"password",message:"must match password"}}]}),new n({placeholder:"you@example.com"}),new n({key:"confirmEmail",label:"Confirm Email",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"email",message:"must match email"}}]}),new r({key:"startDate",label:"Start date"}),new r({key:"endDate",label:"End date",triggers:[{on:"change",do:"validate",validation:{operator:"gt",compareTo:"startDate",message:"must be after start date"},source:["startDate","endDate"]}]}),new a({key:"orderAmount",label:"Order amount ($)",min:0}),new a({key:"discount",label:"Discount ($)",triggers:[{on:"blur",do:"validate",validation:{operator:"lt",compareTo:"orderAmount",message:"cannot exceed order amount"},source:["orderAmount","discount"]}]}),new w("Create Account")];logData(t){this.formChange.emit(t)}static \u0275fac=function(e){return new(e||s)};static \u0275cmp=d({type:s,selectors:[["app-cross-validation-form"]],outputs:{formChange:"formChange"},features:[g([b()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,m){e&1&&(c(0,"preforms",0),f("submittedData",function(C){return m.logData(C)}),u()),e&2&&p("fields",m.fields)},dependencies:[D],encapsulation:2})};var v={component:o,assets:[{label:"TS",language:"typescript",content:A}]},R=v;export{R as default};
