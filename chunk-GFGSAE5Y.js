import{a as r}from"./chunk-HHGDY6VM.js";import{a as n}from"./chunk-SGYATUJL.js";import{a}from"./chunk-4K2S3RWE.js";import{a as i}from"./chunk-YONA5T7E.js";import"./chunk-5JIXSV4H.js";import{b}from"./chunk-GBCJCDOT.js";import{a as w}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import"./chunk-NVGB5SCF.js";import{m as D}from"./chunk-T267ECP7.js";import"./chunk-JSSA7HG2.js";import"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as p,Eb as c,Fb as u,Nb as f,eb as d,fa as l,hc as g}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var A=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
