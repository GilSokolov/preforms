import{a as E}from"./chunk-JSSA7HG2.js";import"./chunk-ISCIIWAP.js";import{Gb as r,Hb as n,Lb as x,Nb as h,Ob as v,Pa as a,ac as m,bc as u,db as f,fa as d,ka as c,rc as i,wb as g,xb as y}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";function C(e,o){e&1&&(r(0,"p",2),m(1),n()),e&2&&(a(),u(o))}function b(e,o){if(e&1&&(r(0,"h3"),m(1,"After normalizeForm"),n(),r(2,"pre",3),m(3),n()),e&2){let t=v();a(3),u(t.normalized())}}var O=JSON.stringify([{component:"form-title",label:"Order"},{component:"input",key:"email",type:"email",required:!0},{component:"select",key:"size",options:["small","medium","large"]},{component:"checkbox-group",key:"extras",options:["gift wrap","insurance"]}],null,2),l=class e{formChange=new d;source=c(O);result=i(()=>{try{return{text:JSON.stringify(E(JSON.parse(this.source())),null,2)}}catch(o){return{error:`Not valid JSON: ${o.message}`}}});normalized=i(()=>this.result().text??"");error=i(()=>this.result().error);static \u0275fac=function(t){return new(t||e)};static \u0275cmp=f({type:e,selectors:[["app-normalize-form"]],outputs:{formChange:"formChange"},decls:5,vars:2,consts:[["for","loose-json"],["id","loose-json","rows","10","spellcheck","false",3,"input","value"],["role","alert"],["tabindex","0","aria-label","Normalized form"]],template:function(t,s){if(t&1&&(r(0,"label",0),m(1,"Loose JSON"),n(),r(2,"textarea",1),h("input",function(z){return s.source.set(z.target.value)}),n(),g(3,C,2,1,"p",2)(4,b,4,1)),t&2){let p;a(2),x("value",s.source()),a(),y((p=s.error())?3:4,p)}},styles:["textarea[_ngcontent-%COMP%]{width:100%;font-family:var(--mono)}pre[_ngcontent-%COMP%]{overflow:auto;max-height:22rem}"]})};var N=`import { Component, computed, EventEmitter, Output, signal } from '@angular/core';
import { normalizeForm } from '@preforms/ts';

// A form written by hand, or by a model, in the shortest form that works.
const LOOSE = JSON.stringify(
  [
    { component: 'form-title', label: 'Order' },
    { component: 'input', key: 'email', type: 'email', required: true },
    { component: 'select', key: 'size', options: ['small', 'medium', 'large'] },
    { component: 'checkbox-group', key: 'extras', options: ['gift wrap', 'insurance'] },
  ],
  null,
  2,
);

@Component({
  selector: 'app-normalize-form',
  template: \`
    <label for="loose-json">Loose JSON</label>
    <textarea id="loose-json" rows="10" spellcheck="false" [value]="source()" (input)="source.set($any($event.target).value)"></textarea>

    @if (error(); as error) {
      <p role="alert">{{ error }}</p>
    } @else {
      <h3>After normalizeForm</h3>
      <pre tabindex="0" aria-label="Normalized form">{{ normalized() }}</pre>
    }
  \`,
  styles: \`
    textarea { width: 100%; font-family: var(--mono); }
    pre { overflow: auto; max-height: 22rem; }
  \`,
})
export class NormalizeFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly source = signal(LOOSE);

  private readonly result = computed(() => {
    try {
      return { text: JSON.stringify(normalizeForm(JSON.parse(this.source())), null, 2) };
    } catch (error) {
      return { error: \`Not valid JSON: \${(error as Error).message}\` };
    }
  });
  readonly normalized = computed(() => this.result().text ?? '');
  readonly error = computed(() => this.result().error);
}
`;var _={component:l,assets:[{label:"TS",language:"typescript",content:N}]},$=_;export{$ as default};
