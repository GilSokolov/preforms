import{a,b as N}from"./chunk-NY2KGK2N.js";import{a as P}from"./chunk-A27EFQIW.js";import{a as D}from"./chunk-K4MN44N5.js";import{a as w}from"./chunk-H2KFGSPB.js";import{a as T}from"./chunk-DO2W5A2E.js";import{a as O}from"./chunk-4DQQKQPO.js";import{a as U}from"./chunk-SGYATUJL.js";import{a as I}from"./chunk-4K2S3RWE.js";import{a as R}from"./chunk-YONA5T7E.js";import{a as b}from"./chunk-5JIXSV4H.js";import{b as G}from"./chunk-KKCRQFOS.js";import{a as L}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import{a as n}from"./chunk-NVGB5SCF.js";import{m as M}from"./chunk-JLQ64UDT.js";import"./chunk-JSSA7HG2.js";import{b as l}from"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as h,Eb as v,Fb as k,Nb as S,eb as C,fa as x,hc as E}from"./chunk-27C23TTY.js";import{a as t,b as o}from"./chunk-PGHOU3HN.js";var p=class extends D{constructor(e,i,s){let y=typeof e=="string"?{key:e,value:s,options:i}:e,F=y.options.map(m=>new l(m)).map(m=>new P(m.value,m.value));super(o(t({},y),{fields:F,component:"checkbox-group"}))}};var u=class extends n{defaultCountry;countries;constructor(e){super(o(t({autocomplete:"tel"},e),{value:e.value??"",type:"tel",component:"phone"})),this.defaultCountry=e.defaultCountry,this.countries=e.countries}};var c=class extends n{currency;locale;constructor(e){super(o(t({},e),{value:e.value??"",type:"text",component:"money"})),this.currency=e.currency??"USD",this.locale=e.locale}};var d=class extends n{constructor(e){super(o(t({},e),{value:e.value??null,max:e.max??5,component:"rating"}))}};var f=class extends n{length;numeric;masked;constructor(e){super(o(t({autocomplete:"one-time-code"},e),{value:e.value??"",component:"otp"})),this.length=e.length??6,this.numeric=e.numeric??!0,this.masked=e.masked??!1}};var g=class r{formChange=new x;fields=[new O({key:"username",placeholder:"Username",required:!0}),new U({key:"email",placeholder:"you@example.com"}),new R({key:"password",hint:"At least 8 characters"}),new I({key:"age",min:1,max:120}),new w({key:"language",options:[new l({value:"en",label:"English"}),new l({value:"es",label:"Spanish"})]}),new f({key:"code",label:"Verification code",length:6}),new d({key:"score",label:"Score",max:5}),new c({key:"price",label:"Price",currency:"EUR",min:0}),new u({key:"mobile",label:"Mobile",defaultCountry:"CY"}),new w({key:"interests",label:"Interests",multiple:!0,chips:!0,value:["music"],options:["music","sport","travel"]}),new p("notifications",["email","sms"],["email"]),new b({type:"range",key:"volume",min:0,max:100}),new b({type:"file",key:"upload"}),new T({key:"bio",placeholder:"Short bio",maxLength:280}),new N({subtitle:"4 payments",options:[new a({icon:"\u{1F4B3}",label:"Gross",value:"495.00 USD"}),new a({icon:"%",label:"Fees",value:"\u2212 25.45 USD"}),new a({icon:"\u{1F6E1}\uFE0F",label:"Reserve",value:"\u2212 0.00 USD"}),new a({icon:"\u{1F45B}",label:"Expected net",value:"469.55 USD",prominent:!0})]}),new L("Save")];logData(e){this.formChange.emit(e)}static \u0275fac=function(i){return new(i||r)};static \u0275cmp=C({type:r,selectors:[["app-form-fields"]],outputs:{formChange:"formChange"},features:[E([G()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(i,s){i&1&&(v(0,"preforms",0),S("submittedData",function(F){return s.logData(F)}),k()),i&2&&h("fields",s.fields)},dependencies:[M],encapsulation:2})};var A=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FieldOption } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  CheckboxGroup,
  InputField,
  NumberField,
  Money,
  Otp,
  Phone,
  Rating,
  Select,
  Textarea,
  TextField,
} from '@preforms/ts/fields';
import { List, ListItem } from '@preforms/ts/layout';
import { Email, Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-form-fields',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class FormFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new TextField({ key: 'username', placeholder: 'Username', required: true }),
    new Email({ key: 'email', placeholder: 'you@example.com' }),
    new Password({
      key: 'password',
      hint: 'At least 8 characters',
    }),
    new NumberField({ key: 'age', min: 1, max: 120 }),
    new Select({
      key: 'language',
      options: [
        new FieldOption({ value: 'en', label: 'English' }),
        new FieldOption({ value: 'es', label: 'Spanish' }),
      ],
    }),
    new Otp({ key: 'code', label: 'Verification code', length: 6 }),
    new Rating({ key: 'score', label: 'Score', max: 5 }),
    new Money({ key: 'price', label: 'Price', currency: 'EUR', min: 0 }),
    new Phone({ key: 'mobile', label: 'Mobile', defaultCountry: 'CY' }),
    new Select({
      key: 'interests',
      label: 'Interests',
      multiple: true,
      chips: true,
      // \`value\` is typed as one option; a \`multiple\` select takes an array.
      value: ['music'] as never,
      options: ['music', 'sport', 'travel'],
    }),
    new CheckboxGroup('notifications', ['email', 'sms'], ['email']),
    new InputField({ type: 'range', key: 'volume', min: 0, max: 100 }),
    new InputField({ type: 'file', key: 'upload' }),
    new Textarea({ key: 'bio', placeholder: 'Short bio', maxLength: 280 }),
    new List({
      subtitle: '4 payments',
      options: [
        new ListItem({ icon: '\u{1F4B3}', label: 'Gross', value: '495.00 USD' }),
        new ListItem({ icon: '%', label: 'Fees', value: '\u2212 25.45 USD' }),
        new ListItem({ icon: '\u{1F6E1}\uFE0F', label: 'Reserve', value: '\u2212 0.00 USD' }),
        new ListItem({ icon: '\u{1F45B}', label: 'Expected net', value: '469.55 USD', prominent: true }),
      ],
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var _={component:g,assets:[{label:"TS",language:"typescript",content:A}]},Ee=_;export{Ee as default};
