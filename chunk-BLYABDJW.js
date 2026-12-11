import{a as k}from"./chunk-OZBUMIAN.js";import{b as V}from"./chunk-WOXWHJEG.js";import{m as x}from"./chunk-BITFOEDZ.js";import{a as C}from"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Ab as y,Bb as g,Cb as _,Db as o,Eb as r,Mb as u,Ob as S,Pa as l,ac as i,bc as E,cc as c,db as b,fa as v,gc as w,ka as h,wb as p,xb as d}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var f={fields:[{component:"input",key:"email",id:"email",type:"email",label:"Email",required:!0},{component:"number",key:"age",id:"age",label:"Age",min:18,max:120,required:!0},{component:"select",key:"plan",id:"plan",label:"Plan",required:!0,options:["personal","team"]},{component:"button",type:"submit",id:"submit",label:"Sign up"}]};function R(e){return k(f,e)}var T={email:"not-an-email",age:"12",plan:"enterprise",isAdmin:!0};var O=(e,n)=>n.path+n.code;function A(e,n){e&1&&(o(0,"p")(1,"strong"),i(2,"Accepted."),r(),i(3," The server keeps this typed value."),r())}function M(e,n){if(e&1&&(o(0,"li")(1,"code"),i(2),r(),i(3),r()),e&2){let t=n.$implicit;l(2),E(t.path),l(),c(" ",t.message)}}function N(e,n){if(e&1&&(o(0,"p",3)(1,"strong"),i(2,"Rejected"),r(),i(3),r(),o(4,"ul"),y(5,M,4,2,"li",null,O),r()),e&2){let t=S();l(3),c(" with ",t.errors.length," error(s):"),l(2),g(t.errors)}}function q(e,n){e&1&&(o(0,"section",2),p(1,A,4,0,"p")(2,N,7,1),r()),e&2&&(l(),d(n.valid?1:2))}var m=class e{formChange=new v;fields=C(f).fields;tampered=T;result=h(void 0);send(n){let t=R(n);this.result.set(t),this.formChange.emit(t.valid?t.value:{rejected:t.errors.map(a=>`${a.path}: ${a.code}`)})}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=b({type:e,selectors:[["app-server-validation"]],outputs:{formChange:"formChange"},features:[w([V()])],decls:6,vars:2,consts:[[3,"submittedData","fields"],["type","button",3,"click"],["aria-label","Server answer"],["role","alert"]],template:function(t,a){if(t&1&&(o(0,"preforms",0),u("submittedData",function(D){return a.send(D)}),r(),o(1,"p"),i(2," The form checks the input in the browser. A request does not have to come from the form: "),r(),o(3,"button",1),u("click",function(){return a.send(a.tampered)}),i(4,"Send a tampered request"),r(),p(5,q,3,1,"section",2)),t&2){let s;_("fields",a.fields),l(5),d((s=a.result())?5:-1,s)}},dependencies:[x],encapsulation:2})};var F=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { normalizeForm, type FormElement } from '@preforms/ts';
import type { ValueResult } from '@preforms/ts';
import { handleSignup, SIGNUP_FORM, TAMPERED_BODY } from './server';

@Component({
  selector: 'app-server-validation',
  template: \`
    <preforms (submittedData)="send($event)" [fields]="fields" />

    <p>
      The form checks the input in the browser. A request does not have to come from the form:
    </p>
    <button type="button" (click)="send(tampered)">Send a tampered request</button>

    @if (result(); as result) {
      <section aria-label="Server answer">
        @if (result.valid) {
          <p><strong>Accepted.</strong> The server keeps this typed value.</p>
        } @else {
          <p role="alert"><strong>Rejected</strong> with {{ result.errors.length }} error(s):</p>
          <ul>
            @for (error of result.errors; track error.path + error.code) {
              <li><code>{{ error.path }}</code> {{ error.message }}</li>
            }
          </ul>
        }
      </section>
    }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class ServerValidationComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly fields = normalizeForm(SIGNUP_FORM).fields as FormElement[];
  readonly tampered = TAMPERED_BODY;
  readonly result = signal<ValueResult | undefined>(undefined);

  /** Stands in for a POST: the "server" validates the body and answers. */
  send(body: unknown) {
    const answer = handleSignup(body);
    this.result.set(answer);
    // The result panel shows what the server would keep: the typed value, or the errors.
    this.formChange.emit(
      answer.valid ? answer.value : { rejected: answer.errors.map((e) => \`\${e.path}: \${e.code}\`) },
    );
  }
}
`;var P=`import { validateValue, type ValueResult } from '@preforms/ts';

// The form the server owns. The browser renders it; the server checks what comes back
// against the same definition, so it never has to trust the browser's own checks.
export const SIGNUP_FORM = {
  fields: [
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'number', key: 'age', id: 'age', label: 'Age', min: 18, max: 120, required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      required: true,
      options: ['personal', 'team'],
    },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
};

/** What a request handler does with a submitted body: check it, then trust only \`value\`. */
export function handleSignup(body: unknown): ValueResult {
  return validateValue(SIGNUP_FORM, body);
}

/** A body the form would never send: what someone with a script and your URL can send. */
export const TAMPERED_BODY = { email: 'not-an-email', age: '12', plan: 'enterprise', isAdmin: true };
`;var G={component:m,assets:[{label:"Component",language:"typescript",content:F},{label:"Server",language:"typescript",content:P}]},ie=G;export{ie as default};
