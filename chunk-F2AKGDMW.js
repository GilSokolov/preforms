import{a as S}from"./chunk-4LDHBA6N.js";import{a as P}from"./chunk-K6W7EBGJ.js";import"./chunk-N7VXYKKQ.js";import{b as R}from"./chunk-WOXWHJEG.js";import{a as D}from"./chunk-ZEM5PNB3.js";import"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{d as k,e as N,m as M}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import{N as T,Y as I}from"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as h,Db as w,Eb as b,Gb as d,Hb as v,Ib as F,Lb as C,Mb as E,Pa as p,ac as f,cc as x,db as n,fa as u,gc as y,hb as g,qa as c}from"./chunk-TISHW4DH.js";import{h as a,i as l}from"./chunk-PGHOU3HN.js";var V=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Password } from '@preforms/ts/semantic';
import { PasswordStrengthField } from './password-strength.field';
import { PasswordStenghtFieldComponent } from './password-strength';

@Component({
  selector: 'app-extensible-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms(), PasswordStenghtFieldComponent],
})
export class ExtensibleFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({ key: 'password', hint: 'At least 8 characters' }),
    new PasswordStrengthField({
      key: 'passwordStrength',
      min: 0,
      max: 4,
      low: 1,
      high: 4,
      optimum: 4,
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var A=`import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { PreformsElement, FieldEvent } from '@preforms/angular/core';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FieldEventData, FieldEventType } from '@preforms/ts';
import { PasswordStrengthField } from './password-strength.field';

@PreformsElement({
  component: 'password-strength',
})
@Component({
  selector: 'app-password-strength',
  template: \`
    <div class="small" style="margin-top: 0.4rem">
      Strength:
      <meter
        [min]="field.min"
        [max]="field.max"
        [value]="score"
        [low]="field.low"
        [high]="field.high"
        [optimum]="field.optimum"
      ></meter>
      <span class="hint"> {{ hint }}</span>
    </div>
  \`,
  imports: [ReactiveFormsModule],
})
export class PasswordStenghtFieldComponent extends BaseFieldComponent<
  FormControl<number>,
  PasswordStrengthField
> {
  hint = '-';

  // computed score from control value
  get score(): number {
    return this.control.value ?? 0;
  }

  // Listen to password field changes
  @FieldEvent({ type: FieldEventType.INPUT, field: 'password' })
  handlePasswordChange(e: FieldEventData) {
    const score = this.calculateStrength(e.value);
    this.control.setValue(score, { emitEvent: false }); // reactive, no circular trigger
    this.hint = this.getHint(score);
  }

  private calculateStrength(p: string): number {
    let score = 0;
    if (!p) return 0;
    if (p.length >= 8) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return Math.min(score, 4);
  }

  private getHint(score: number): string {
    const labels = ['Very weak', 'Weak', 'Okay', 'Good', 'Strong'];
    return labels[score];
  }
}
`;var O=`import { FixedTypeInputConfig } from '@preforms/ts';
import { NumberField } from '@preforms/ts/fields';

interface PasswordStrengthFieldConfig extends FixedTypeInputConfig<number> {
  low: number;
  high: number;
  optimum: number;
}

export class PasswordStrengthField extends NumberField {
  override component = 'password-strength';
  low: number;
  high: number;
  optimum: number;

  constructor(config: PasswordStrengthFieldConfig) {
    super(config);
    this.low = config.low;
    this.high = config.high;
    this.optimum = config.optimum;
  }
}
`;var i=class extends S{component="password-strength";low;high;optimum;constructor(e){super(e),this.low=e.low,this.high=e.high,this.optimum=e.optimum}};var r=class extends I{hint="-";get score(){return this.control.value??0}handlePasswordChange(e){let t=this.calculateStrength(e.value);this.control.setValue(t,{emitEvent:!1}),this.hint=this.getHint(t)}calculateStrength(e){let t=0;return e?(e.length>=8&&t++,/[0-9]/.test(e)&&t++,/[A-Z]/.test(e)&&t++,/[^A-Za-z0-9]/.test(e)&&t++,Math.min(t,4)):0}getHint(e){return["Very weak","Weak","Okay","Good","Strong"][e]}};l(r,"\u0275fac",(()=>{let e;return function(o){return(e||(e=c(r)))(o||r)}})()),l(r,"\u0275cmp",n({type:r,selectors:[["app-password-strength"]],features:[g],decls:5,vars:7,consts:[[1,"small",2,"margin-top","0.4rem"],[3,"min","max","value","low","high","optimum"],[1,"hint"]],template:function(t,o){t&1&&(d(0,"div",0),f(1," Strength: "),F(2,"meter",1),d(3,"span",2),f(4),v()()),t&2&&(p(2),C("min",o.field.min)("max",o.field.max)("value",o.score)("low",o.field.low)("high",o.field.high)("optimum",o.field.optimum),p(2),x(" ",o.hint))},dependencies:[T],encapsulation:2})),a([k({type:"input",field:"password"})],r.prototype,"handlePasswordChange",1),r=a([N({component:"password-strength"})],r);var s=class m{formChange=new u;fields=[new P({key:"password",hint:"At least 8 characters"}),new i({key:"passwordStrength",min:0,max:4,low:1,high:4,optimum:4}),new D("Save")];logData(e){this.formChange.emit(e)}static \u0275fac=function(t){return new(t||m)};static \u0275cmp=n({type:m,selectors:[["app-extensible-form"]],outputs:{formChange:"formChange"},features:[y([R(),r])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(t,o){t&1&&(w(0,"preforms",0),E("submittedData",function(B){return o.logData(B)}),b()),t&2&&h("fields",o.fields)},dependencies:[M],encapsulation:2})};var W={component:s,assets:[{label:"TS",language:"typescript",content:V},{label:"Custom Component",language:"typescript",content:A},{label:"Extended Field",language:"typescript",content:O}]},we=W;export{we as default};
