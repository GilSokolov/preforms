import{a as P}from"./chunk-VOW5SZU3.js";import{a as T}from"./chunk-NHQLMLCH.js";import{a as C}from"./chunk-YYGN6HJK.js";import{a as S}from"./chunk-MDA6CXIO.js";import{a as E}from"./chunk-SB54JQWR.js";import{a as R}from"./chunk-IVM4HJXG.js";import{a as D}from"./chunk-GILIYHYU.js";import{a as N}from"./chunk-UOBGXFJT.js";import{a as F}from"./chunk-SMQ72Q4A.js";import{b as A}from"./chunk-ZEPQTL5I.js";import{a as M}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import{a as n}from"./chunk-BRBHQZLL.js";import{m as I}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import{b as a}from"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as x,Db as w,Eb as k,Mb as v,db as b,fa as h,gc as O}from"./chunk-TISHW4DH.js";import{a as t,b as o}from"./chunk-PGHOU3HN.js";var m=class extends T{constructor(e,i,l){let g=typeof e=="string"?{key:e,value:l,options:i}:e,y=g.options.map(s=>new a(s)).map(s=>new P(s.value,s.value));super(o(t({},g),{fields:y,component:"checkbox-group"}))}};var p=class extends n{defaultCountry;countries;constructor(e){super(o(t({autocomplete:"tel"},e),{value:e.value??"",type:"tel",component:"phone"})),this.defaultCountry=e.defaultCountry,this.countries=e.countries}};var u=class extends n{currency;locale;constructor(e){super(o(t({},e),{value:e.value??"",type:"text",component:"money"})),this.currency=e.currency??"USD",this.locale=e.locale}};var c=class extends n{constructor(e){super(o(t({},e),{value:e.value??null,max:e.max??5,component:"rating"}))}};var d=class extends n{length;numeric;masked;constructor(e){super(o(t({autocomplete:"one-time-code"},e),{value:e.value??"",component:"otp"})),this.length=e.length??6,this.numeric=e.numeric??!0,this.masked=e.masked??!1}};var f=class r{formChange=new h;fields=[new E({key:"username",placeholder:"Username",required:!0}),new R({key:"email",placeholder:"you@example.com"}),new N({key:"password",hint:"At least 8 characters"}),new D({key:"age",min:1,max:120}),new C({key:"language",options:[new a({value:"en",label:"English"}),new a({value:"es",label:"Spanish"})]}),new d({key:"code",label:"Verification code",length:6}),new c({key:"score",label:"Score",max:5}),new u({key:"price",label:"Price",currency:"EUR",min:0}),new p({key:"mobile",label:"Mobile",defaultCountry:"CY"}),new C({key:"interests",label:"Interests",multiple:!0,chips:!0,value:["music"],options:["music","sport","travel"]}),new m("notifications",["email","sms"],["email"]),new F({type:"range",key:"volume",min:0,max:100}),new F({type:"file",key:"upload"}),new S({key:"bio",placeholder:"Short bio",maxLength:280}),new M("Save")];logData(e){this.formChange.emit(e)}static \u0275fac=function(i){return new(i||r)};static \u0275cmp=b({type:r,selectors:[["app-form-fields"]],outputs:{formChange:"formChange"},features:[O([A()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(i,l){i&1&&(w(0,"preforms",0),v("submittedData",function(y){return l.logData(y)}),k()),i&2&&x("fields",l.fields)},dependencies:[I],encapsulation:2})};var G=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var V={component:f,assets:[{label:"TS",language:"typescript",content:G}]},ke=V;export{ke as default};
