import{b as k}from"./chunk-WOXWHJEG.js";import{m as O}from"./chunk-BITFOEDZ.js";import{a as S}from"./chunk-JSSA7HG2.js";import{p as N}from"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Ab as C,Bb as _,Cb as b,Db as n,Eb as i,Kb as x,Mb as d,Ob as g,Pa as a,Z as h,_ as y,ac as l,bc as J,db as v,fa as F,gc as w,ka as p,wb as f,xb as c,zb as E}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";function R(o){let r;try{r=S(JSON.parse(o))}catch(t){return{problems:[`Not valid JSON: ${t.message}`]}}let e=N(r,{json:!0}).filter(t=>t.severity==="error").map(t=>`${t.path}: ${t.message} ${t.fix}`);return e.length>0?{problems:e}:{fields:r.fields,problems:e}}function D(o,r){if(o&1&&(n(0,"li"),l(1),i()),o&2){let e=r.$implicit;a(),J(e)}}function T(o,r){if(o&1&&(n(0,"section",4)(1,"p",6),l(2,"The form was not rendered:"),i(),n(3,"ul"),C(4,D,2,1,"li",null,E),i()()),o&2){let e=g();a(4),_(e.problems())}}function M(o,r){if(o&1){let e=x();n(0,"preforms",7),d("submittedData",function(s){h(e);let m=g();return y(m.formChange.emit(s))}),i()}o&2&&b("fields",r)}var P=JSON.stringify({fields:[{component:"title",label:"Join the team"},{component:"input",key:"email",type:"email",label:"Email",required:!0},{component:"select",key:"plan",label:"Plan",value:"personal",options:["personal","team"],triggers:[{on:"change",do:"update",target:"company",condition:"team",state:{hidden:!1}},{on:"change",do:"update",target:"company",condition:"personal",state:{hidden:!0}}]},{component:"input",key:"company",label:"Company",hidden:!0},{component:"button",type:"submit",id:"submit",label:"Join"}]},null,2),u=class o{formChange=new F;source=p(P);fields=p(void 0);problems=p([]);constructor(){this.render()}render(){let r=R(this.source());this.fields.set(void 0),this.problems.set(r.problems),queueMicrotask(()=>this.fields.set(r.fields))}static \u0275fac=function(e){return new(e||o)};static \u0275cmp=v({type:o,selectors:[["app-json-form"]],outputs:{formChange:"formChange"},features:[w([k()])],decls:8,vars:3,consts:[[1,"json-source",3,"submit"],["for","json-source"],["id","json-source","rows","12","spellcheck","false",3,"input","value"],["type","submit"],["aria-label","Problems"],[3,"fields"],["role","alert"],[3,"submittedData","fields"]],template:function(e,t){if(e&1&&(n(0,"form",0),d("submit",function(m){return m.preventDefault(),t.render()}),n(1,"label",1),l(2,"Form JSON"),i(),n(3,"textarea",2),d("input",function(m){return t.source.set(m.target.value)}),i(),n(4,"button",3),l(5,"Render form"),i()(),f(6,T,6,0,"section",4),f(7,M,1,1,"preforms",5)),e&2){let s;a(3),b("value",t.source()),a(3),c(t.problems().length?6:-1),a(),c((s=t.fields())?7:-1,s)}},dependencies:[O],encapsulation:2})};var j=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import type { FormElement } from '@preforms/ts';
import { loadForm } from './load-form';

// What a server would send: plain JSON, no code. Edit it and press "Render form".
const FROM_SERVER = JSON.stringify(
  {
    fields: [
      { component: 'title', label: 'Join the team' },
      { component: 'input', key: 'email', type: 'email', label: 'Email', required: true },
      {
        component: 'select',
        key: 'plan',
        label: 'Plan',
        value: 'personal',
        options: ['personal', 'team'],
        triggers: [
          { on: 'change', do: 'update', target: 'company', condition: 'team', state: { hidden: false } },
          { on: 'change', do: 'update', target: 'company', condition: 'personal', state: { hidden: true } },
        ],
      },
      { component: 'input', key: 'company', label: 'Company', hidden: true },
      { component: 'button', type: 'submit', id: 'submit', label: 'Join' },
    ],
  },
  null,
  2,
);

@Component({
  selector: 'app-json-form',
  template: \`
    <form class="json-source" (submit)="$event.preventDefault(); render()">
      <label for="json-source">Form JSON</label>
      <textarea id="json-source" rows="12" spellcheck="false" [value]="source()" (input)="source.set($any($event.target).value)"></textarea>
      <button type="submit">Render form</button>
    </form>

    @if (problems().length) {
      <section aria-label="Problems">
        <p role="alert">The form was not rendered:</p>
        <ul>
          @for (problem of problems(); track problem) {
            <li>{{ problem }}</li>
          }
        </ul>
      </section>
    }

    @if (fields(); as fields) {
      <preforms (submittedData)="formChange.emit($event)" [fields]="fields" />
    }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
})
export class JsonFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly source = signal(FROM_SERVER);
  readonly fields = signal<FormElement[] | undefined>(undefined);
  readonly problems = signal<string[]>([]);

  constructor() {
    this.render();
  }

  render() {
    const loaded = loadForm(this.source());
    // Clear the form first so the renderer starts again for the new one.
    this.fields.set(undefined);
    this.problems.set(loaded.problems);
    queueMicrotask(() => this.fields.set(loaded.fields));
  }
}
`;var $=`import { normalizeForm, validateForm } from '@preforms/ts';
import type { FormElement } from '@preforms/ts';

export interface LoadedForm {
  /** The fields to render; set only when the text is valid JSON with no errors in it. */
  fields?: FormElement[];
  /** What is wrong, one message per problem. Empty when \`fields\` is set. */
  problems: string[];
}

/**
 * Turn the text a server sent into a form: parse it, fill in the defaults with
 * \`normalizeForm\` (so a missing id is not a problem), then check it with \`validateForm\`
 * (\`json: true\`, since a function cannot travel as JSON). Nothing is rendered until the
 * problems list is empty.
 */
export function loadForm(text: string): LoadedForm {
  let form: { fields?: FormElement[] };
  try {
    form = normalizeForm(JSON.parse(text));
  } catch (error) {
    return { problems: [\`Not valid JSON: \${(error as Error).message}\`] };
  }
  const problems = validateForm(form, { json: true })
    .filter((issue) => issue.severity === 'error')
    .map((issue) => \`\${issue.path}: \${issue.message} \${issue.fix}\`);
  if (problems.length > 0) return { problems };
  return { fields: form.fields, problems };
}
`;var q={component:u,assets:[{label:"Component",language:"typescript",content:j},{label:"Loader",language:"typescript",content:$}]},ne=q;export{ne as default};
