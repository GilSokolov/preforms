import{a as te}from"./chunk-OZBUMIAN.js";import{a as Z}from"./chunk-IVM4HJXG.js";import"./chunk-SMQ72Q4A.js";import{b as ae}from"./chunk-ZEPQTL5I.js";import{a as ee}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import{a as Q}from"./chunk-BRBHQZLL.js";import{c as O,e as re,m as oe}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import{Y as ne}from"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Ab as L,Ac as J,Bb as $,Cb as q,Db as l,Eb as o,Gb as F,Hb as D,Lb as W,Mb as T,Ob as w,Pa as c,S as j,U as b,Ua as U,Zb as Y,ac as i,bc as x,cc as B,da as N,db as S,fa as z,gc as G,hb as H,ka as E,sa as K,wb as g,xb as v}from"./chunk-TISHW4DH.js";import{a as h,b as f,d as X,h as k,i as V}from"./chunk-PGHOU3HN.js";var _=class extends Q{provider;siteKey;theme;language;action;providerOptions;constructor(t){super(f(h({label:"Verification"},t),{key:t.key??"captcha",component:"captcha",required:!0})),this.provider=t.provider,this.siteKey=t.siteKey,this.theme=t.theme,this.language=t.language,this.action=t.action,this.providerOptions=t.providerOptions}};function ge(r,t){if(r&1&&(F(0,"small",0),i(1),D()),r&2){let e=w();c(),x(e.failure())}}function ve(r,t){if(r&1&&(F(0,"small",1),i(1),D()),r&2){let e=w();W("id",e.errorId),c(),x(e.error)}}var p=class extends ne{providers=b(M,{optional:!0});lifetime=b(N);host=b(K).nativeElement;failure=E("");changeDetector=b(J);widget;destroyed=!1;constructor(){super(),this.lifetime.onDestroy(()=>{this.destroyed=!0,this.widget?.destroy()}),U(()=>{let t=this.host.ownerDocument.createElement("div");t.className="preforms-captcha-widget",this.host.prepend(t),this.draw(t)})}onSubmitted(){this.control.setValue(null),this.widget?.reset()}onFormReset(){this.widget?.reset()}async draw(t){let{provider:e,siteKey:n,theme:s,language:a,action:m,providerOptions:P}=this.field,C=this.providers?.[e];if(!C){this.fail(`Captcha provider "${e}" is not registered. Add it with providePreformsCaptcha().`,"The verification could not be loaded.");return}let y=d=>{this.control.setValue(d),this.changeDetector.markForCheck()};try{let d=await C.render(t,{siteKey:n,theme:s,language:a,action:m,extra:P,onToken:u=>y(u),onExpire:()=>y(null),onError:u=>{y(null),this.fail(`Captcha provider "${e}" reported an error.`,"The verification failed. Try again.",u)}});if(this.destroyed){d.destroy();return}this.widget=d}catch(d){this.fail(`Captcha provider "${e}" could not render.`,"The verification could not be loaded. Check your connection or any blocker, then reload.",d)}}fail(t,e,n){console.error(t,n??""),this.failure.set(e)}};V(p,"\u0275fac",function(e){return new(e||p)}),V(p,"\u0275cmp",S({type:p,selectors:[["preforms-captcha"]],features:[H],decls:2,vars:2,consts:[["role","alert",1,"preforms-captcha-error"],[1,"preforms-captcha-error",3,"id"]],template:function(e,n){e&1&&(g(0,ge,2,1,"small",0),g(1,ve,2,2,"small",1)),e&2&&(v(n.failure()?0:-1),c(),v(n.error?1:-1))},styles:["[_nghost-%COMP%]{display:block}.preforms-captcha-error[_ngcontent-%COMP%]{margin:.25rem 0 0;color:var(--preforms-danger, #dc2626)}"],changeDetection:0})),k([O("submit")],p.prototype,"onSubmitted",1),k([O("reset")],p.prototype,"onFormReset",1),p=k([re({component:"captcha"})],p);var M=new j("PREFORMS_CAPTCHA_PROVIDERS");function ie(r){return[{provide:M,useValue:r},p]}var A=new Map;function se(r){let t=A.get(r);if(t)return t;let e=new Promise((n,s)=>{if(typeof document>"u"){s(new Error("Captcha scripts load in the browser only."));return}let a=document.createElement("script");a.src=r,a.async=!0,a.defer=!0,a.onload=()=>n(),a.onerror=()=>s(new Error(`Could not load ${r}.`)),document.head.appendChild(a)});return A.set(r,e),e.catch(()=>A.delete(r)),e}var ye="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";function pe(r={}){return{async render(t,{siteKey:e,theme:n,language:s,action:a,extra:m,onToken:P,onExpire:C,onError:y}){await se(r.scriptUrl??ye);let d=globalThis.turnstile;if(!d)throw new Error("Turnstile loaded but window.turnstile is missing.");let u=d.render(t,f(h({},m),{sitekey:e,theme:n,language:s,action:a,callback:P,"expired-callback":C,"error-callback":y}));return{reset:()=>d.reset(u),destroy:()=>d.remove(u)}}}}var be="1x00000000000000000000AA",I=()=>[new Z({label:"Email",placeholder:"you@example.com",required:!0}),new _({provider:"turnstile",siteKey:be,theme:"dark",providerOptions:{size:"flexible"}}),new ee("Sign up")];async function le(r,t){let e=r?.captcha;if(typeof e!="string"||!e||!await t(e))return{valid:!1,value:{},errors:[{path:"captcha",message:"The verification token is missing or not genuine."}]};let n=te(I(),r),m=n.value,{captcha:s}=m,a=X(m,["captcha"]);return f(h({},n),{value:a})}var we=(r,t)=>t.path;function xe(r,t){r&1&&(l(0,"p")(1,"strong"),i(2,"Accepted."),o(),i(3," The token is genuine."),o())}function Ce(r,t){if(r&1&&(l(0,"li")(1,"code"),i(2),o(),i(3),o()),r&2){let e=t.$implicit;c(2),x(e.path),c(),B(" ",e.message)}}function ke(r,t){if(r&1&&(l(0,"p",6)(1,"strong"),i(2,"Rejected by the server."),o()(),l(3,"ul"),L(4,Ce,4,2,"li",null,we),o()),r&2){let e=w();c(4),$(e.errors)}}function Ee(r,t){if(r&1&&(l(0,"section",5),g(1,xe,4,0,"p")(2,ke,6,0),o()),r&2){let e=t;Y("rejected",!e.valid),c(),v(e.valid?1:2)}}var Se=async r=>r==="XXXX.DUMMY.TOKEN.XXXX",R=class r{formChange=new z;fields=I();result=E(void 0);async send(t){let e=await le(t,Se);this.result.set(e),this.formChange.emit(e.valid?e.value:{rejected:e.errors.map(n=>n.path)})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=S({type:r,selectors:[["app-captcha"]],outputs:{formChange:"formChange"},features:[G([ae(),ie({turnstile:pe()})])],decls:15,vars:2,consts:[[1,"card"],[3,"submittedData","fields"],["aria-label","Server answer",1,"answer",3,"rejected"],[1,"bot"],["type","button",3,"click"],["aria-label","Server answer",1,"answer"],["role","alert"]],template:function(e,n){if(e&1&&(l(0,"div",0)(1,"header")(2,"h3"),i(3,"Create your account"),o(),l(4,"p"),i(5,"Prove you are human, then sign up."),o()(),l(6,"preforms",1),T("submittedData",function(a){return n.send(a)}),o(),g(7,Ee,3,3,"section",2),o(),l(8,"div",3)(9,"p"),i(10,"A script can post to your server without ever showing the widget. Try it:"),o(),l(11,"button",4),T("click",function(){return n.send({email:"bot@example.com"})}),i(12,"Send without a token"),o(),l(13,"button",4),T("click",function(){return n.send({email:"bot@example.com",captcha:"made-up"})}),i(14," Send a made-up token "),o()()),e&2){let s;c(6),q("fields",n.fields),c(),v((s=n.result())?7:-1,s)}},dependencies:[oe],styles:[`app-captcha{display:block;max-width:26rem;--preforms-field-width: 100%}app-captcha .card,app-captcha .bot{border:1px solid var(--preforms-border, #d0d7de);border-radius:.75rem}app-captcha .card{padding:1.5rem;background:var(--preforms-surface, #f6f8fa)}app-captcha header{margin-bottom:1.25rem}app-captcha header h3{margin:0;font-size:1.15rem}app-captcha header p{margin:.25rem 0 0;color:var(--preforms-muted, #656d76);font-size:.875rem}app-captcha preforms .preforms-input,app-captcha preforms button{box-sizing:border-box;width:100%}app-captcha .answer{margin-top:1rem;padding:.75rem 1rem;border-left:3px solid #2da44e;border-radius:.375rem;background:#2da44e1f;font-size:.875rem}app-captcha .answer.rejected{border-color:var(--preforms-danger, #dc2626);background:#dc26261f}app-captcha .answer p,app-captcha .answer ul{margin:0}app-captcha .answer ul{padding-left:1.1rem}app-captcha .bot{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem;padding:1rem 1.5rem;border-style:dashed}app-captcha .bot p{flex-basis:100%;margin:0;color:var(--preforms-muted, #656d76);font-size:.875rem}app-captcha .bot button{flex:1;padding:.5rem .75rem;border:1px solid var(--preforms-border, #d0d7de);border-radius:var(--preforms-radius, .5rem);background:transparent;color:inherit;font:inherit;font-size:.8rem;cursor:pointer}app-captcha .bot button:hover{border-color:var(--preforms-accent, #6552e8)}
`],encapsulation:2})};var de=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { providePreformsCaptcha, turnstile } from '@preforms/angular/captcha';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { handleSignup, signupFields, type SignupResult, type VerifyToken } from './server';

// Stands in for \`turnstileVerify(secret)\`: a secret key must never reach the browser, so this
// demo accepts the one token that Cloudflare's test site key hands out.
const demoVerify: VerifyToken = async (token) => token === 'XXXX.DUMMY.TOKEN.XXXX';

@Component({
  selector: 'app-captcha',
  templateUrl: './captcha.component.html',
  styleUrl: './captcha.component.scss',
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms(), providePreformsCaptcha({ turnstile: turnstile() })],
})
export class CaptchaExampleComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly fields = signupFields();
  readonly result = signal<SignupResult | undefined>(undefined);

  /** Stands in for a POST: the "server" verifies the body and answers. */
  async send(body: unknown) {
    const answer = await handleSignup(body, demoVerify);
    this.result.set(answer);
    this.formChange.emit(
      answer.valid ? answer.value : { rejected: answer.errors.map((e) => e.path) },
    );
  }
}
`;var ce=`import { validateValue, type ValueResult } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Captcha } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

/** Cloudflare's public test site key: the widget always passes. Use your own in production. */
export const SITE_KEY = '1x00000000000000000000AA';

/**
 * The form the server owns. The browser renders it; the server checks what comes back.
 * A function, so each caller gets its own field objects: a rendered form changes them.
 */
export const signupFields = () => [
  new Email({ label: 'Email', placeholder: 'you@example.com', required: true }),
  new Captcha({
    provider: 'turnstile',
    siteKey: SITE_KEY,
    theme: 'dark',
    // Turnstile's own option: stretch the widget to the width of the form.
    providerOptions: { size: 'flexible' },
  }),
  new Submit('Sign up'),
];

/** Asks the captcha service whether a token is genuine. */
export type VerifyToken = (token: string) => Promise<boolean>;

/**
 * Turnstile's check. It needs your secret key, so it runs on the server only. A token is
 * good once and for five minutes: Cloudflare refuses it the second time.
 */
export const turnstileVerify =
  (secret: string): VerifyToken =>
  async (token) => {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success: boolean };
    return result.success;
  };

export interface SignupResult {
  valid: boolean;
  value: ValueResult['value'];
  errors: { path: string; message: string }[];
}

/**
 * What a request handler does with a submitted body: verify the token first, then check the
 * rest against the form, and trust only \`value\`.
 *
 * @example
 * await handleSignup(request.body, turnstileVerify(process.env['TURNSTILE_SECRET']!));
 */
export async function handleSignup(body: unknown, verify: VerifyToken): Promise<SignupResult> {
  const captcha = (body as { captcha?: unknown } | null)?.captcha;

  if (typeof captcha !== 'string' || !captcha || !(await verify(captcha))) {
    return {
      valid: false,
      value: {},
      errors: [{ path: 'captcha', message: 'The verification token is missing or not genuine.' }],
    };
  }
  const result = validateValue(signupFields(), body);
  // The token has done its job: it is not part of the data you keep.
  const { captcha: _token, ...value } = result.value;
  return { ...result, value };
}
`;var me=`<div class="card">
  <header>
    <h3>Create your account</h3>
    <p>Prove you are human, then sign up.</p>
  </header>

  <preforms (submittedData)="send($event)" [fields]="fields" />

  @if (result(); as result) {
    <section class="answer" [class.rejected]="!result.valid" aria-label="Server answer">
      @if (result.valid) {
        <p><strong>Accepted.</strong> The token is genuine.</p>
      } @else {
        <p role="alert"><strong>Rejected by the server.</strong></p>
        <ul>
          @for (error of result.errors; track error.path) {
            <li><code>{{ error.path }}</code> {{ error.message }}</li>
          }
        </ul>
      }
    </section>
  }
</div>

<div class="bot">
  <p>A script can post to your server without ever showing the widget. Try it:</p>
  <button type="button" (click)="send({ email: 'bot@example.com' })">Send without a token</button>
  <button type="button" (click)="send({ email: 'bot@example.com', captcha: 'made-up' })">
    Send a made-up token
  </button>
</div>
`;var ue=`// Not encapsulated, so that the width and button rules reach inside <preforms>.
// Everything is scoped under the component's own element.
app-captcha {
  display: block;
  max-width: 26rem;
  --preforms-field-width: 100%;

  .card,
  .bot {
    border: 1px solid var(--preforms-border, #d0d7de);
    border-radius: 0.75rem;
  }

  .card {
    padding: 1.5rem;
    background: var(--preforms-surface, #f6f8fa);
  }

  header {
    margin-bottom: 1.25rem;

    h3 {
      margin: 0;
      font-size: 1.15rem;
    }

    p {
      margin: 0.25rem 0 0;
      color: var(--preforms-muted, #656d76);
      font-size: 0.875rem;
    }
  }

  preforms .preforms-input,
  preforms button {
    box-sizing: border-box;
    width: 100%;
  }

  .answer {
    margin-top: 1rem;
    padding: 0.75rem 1rem;
    border-left: 3px solid #2da44e;
    border-radius: 0.375rem;
    background: rgb(45 164 78 / 0.12);
    font-size: 0.875rem;

    &.rejected {
      border-color: var(--preforms-danger, #dc2626);
      background: rgb(220 38 38 / 0.12);
    }

    p,
    ul {
      margin: 0;
    }

    ul {
      padding-left: 1.1rem;
    }
  }

  .bot {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
    padding: 1rem 1.5rem;
    border-style: dashed;

    p {
      flex-basis: 100%;
      margin: 0;
      color: var(--preforms-muted, #656d76);
      font-size: 0.875rem;
    }

    button {
      flex: 1;
      padding: 0.5rem 0.75rem;
      border: 1px solid var(--preforms-border, #d0d7de);
      border-radius: var(--preforms-radius, 0.5rem);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 0.8rem;
      cursor: pointer;

      &:hover {
        border-color: var(--preforms-accent, #6552e8);
      }
    }
  }
}
`;var Ve={component:R,assets:[{label:"Component",language:"typescript",content:de},{label:"HTML",language:"html",content:me},{label:"SCSS",language:"css",content:ue},{label:"Server",language:"typescript",content:ce}]},yt=Ve;export{yt as default};
