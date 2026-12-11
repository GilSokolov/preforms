import{a as Z}from"./chunk-2LD2SW6R.js";import{a as K}from"./chunk-VOW5SZU3.js";import{a as Y}from"./chunk-LCSCCQOB.js";import{a as re}from"./chunk-AKML6U2T.js";import{a as W}from"./chunk-YSPHE5HI.js";import{a as h}from"./chunk-NF5ILORQ.js";import{a as ee}from"./chunk-VMW7MGLN.js";import{a as H}from"./chunk-MDA6CXIO.js";import"./chunk-UVFE7QMK.js";import{a as D}from"./chunk-GILIYHYU.js";import{b as oe}from"./chunk-ZEPQTL5I.js";import{a as X}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{a as z,b as P,m as te}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import{b}from"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import{l as Q}from"./chunk-3OWDM3B4.js";import{Ab as y,Bb as C,Cb as E,Db as _,Eb as g,Fb as R,Gb as a,Hb as i,Kb as I,Mb as F,Nb as B,Ob as p,Pa as m,Xb as V,Z as O,_ as $,ac as o,bc as c,db as f,dc as L,ec as J,fa as A,gc as j,h as T,ka as u,kc as U,lc as q,rc as G,wb as l,xb as d,yb as M}from"./chunk-TISHW4DH.js";import{a as N,b as k}from"./chunk-PGHOU3HN.js";var x=class extends z{constructor(t={}){super(k(N({},t),{component:"spacer"}))}};var de=(e,t)=>t.id;function pe(e,t){if(e&1&&(a(0,"p",3),o(1),i()),e&2){let r=t.$implicit;m(),L("",r.id,": ",r.message)}}function ce(e,t){e&1&&(a(0,"p",4),o(1,"none"),i())}function ue(e,t){e&1&&(a(0,"details",7)(1,"summary"),o(2,"The JSON"),i(),a(3,"pre",9),o(4),i()()),e&2&&(m(4),c(t))}function fe(e,t){if(e&1&&(a(0,"p",8),o(1),i()),e&2){let r=t.$implicit;m(),c(r)}}function ge(e,t){e&1&&(a(0,"p",4),o(1,"empty (is "),a(2,"code"),o(3,"[debug]"),i(),o(4," on?)"),i())}function be(e,t){if(e&1){let r=I();a(0,"section",0)(1,"h3"),o(2,"State"),i(),a(3,"p",1),o(4),i(),a(5,"h3"),o(6,"Value"),i(),a(7,"pre",2),o(8),U(9,"json"),i(),a(10,"h3"),o(11,"Errors"),i(),y(12,pe,2,2,"p",3,de,!1,ce,2,0,"p",4),a(15,"h3"),o(16,"Form"),i(),a(17,"p")(18,"button",5),B("click",function(){O(r);let s=p();return $(s.exportForm())}),o(19," Copy form as JSON "),i(),a(20,"span",6),o(21),i()(),l(22,ue,5,1,"details",7),a(23,"h3"),o(24,"Trigger log"),i(),y(25,fe,2,1,"p",8,M,!1,ge,5,0,"p",4),i()}if(e&2){let r,n=t,s=p();m(4),J(" valid: ",n.state.valid()," \xB7 dirty: ",n.state.dirty()," \xB7 touched: ",n.state.touched()," \xB7 pending: ",n.state.pending()," "),m(4),c(q(9,9,n.state.value())),m(4),C(n.state.errors()),m(9),c(s.exportStatus()),m(),d((r=s.exported())?22:-1,r),m(3),C(s.log())}}var w=class e{form=u(void 0);set for(t){this.form.set(t)}exported=u("");exportStatus=u("");formJson(){return JSON.stringify(this.form()?.fields??[],null,2)}async exportForm(){let t=this.formJson();this.exported.set(t);try{await navigator.clipboard.writeText(t),this.exportStatus.set("Copied")}catch{this.exportStatus.set("Copy failed: select the JSON below")}}log=G(()=>[...this.form()?.traces()??[]].reverse().map(he));static \u0275fac=function(r){return new(r||e)};static \u0275cmp=f({type:e,selectors:[["preforms-debug"]],inputs:{for:"for"},decls:1,vars:1,consts:[["aria-label","Form debug panel",1,"preforms-debug"],[1,"preforms-debug-state"],[1,"preforms-debug-value"],[1,"preforms-debug-error"],[1,"preforms-debug-none"],["type","button",1,"preforms-debug-export",3,"click"],["role","status",1,"preforms-debug-export-status"],[1,"preforms-debug-export-details"],[1,"preforms-debug-trace"],[1,"preforms-debug-json"]],template:function(r,n){if(r&1&&l(0,be,28,11,"section",0),r&2){let s;d((s=n.form())?0:-1,s)}},dependencies:[Q],styles:[".preforms-debug[_ngcontent-%COMP%]{font:12px/1.4 ui-monospace,monospace;padding:.5rem;border:1px dashed currentColor}.preforms-debug[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:.5rem 0 .25rem;font-size:12px}.preforms-debug[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .preforms-debug[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;white-space:pre-wrap}"],changeDetection:0})};function he(e){let t=e.target?`(${(Array.isArray(e.target)?e.target:[e.target]).join(", ")})`:"";return`${e.fieldId||"(form)"} ${e.event} \u2192 ${e.trigger?`${e.trigger}: `:""}${e.action}${t} \xB7 ${e.outcome}`}function xe(e,t){if(e&1&&R(0,"preforms-debug",4),e&2){p();let r=V(4);E("for",r)}}var v=class e{showDebug=!1;formChange=new A;fields=[new D({key:"id",value:2316,hidden:!0}),new Z({src:"chickengarlic.jpg",width:"400px"}),new P("Garlic Knot Chicken Breasts"),new P("$9.34 \u{1F3F7}\uFE0F",2),new Y("Tender chicken breast with garlic, rosemary, and a hint of lemon."),new h({label:"Sides Dish",className:"preforms-card",icons:[{name:"\u{1F957}",side:"left",slot:"label"}],fields:[new W({key:"side",label:"",options:[new b({value:"na",label:"No Side",description:"$0.00"}),new b({value:"fries",label:"Fries",description:"$5.00"}),new b({value:"rice",label:"Rice",description:"$4.50"})],required:!0})]}),new h({label:"Cutlery",className:"preforms-card",icons:[{name:"\u{1F374}",side:"left",slot:"label"}],fields:[new K({key:"cutlery",label:"Add cutlery"})]}),new h({label:"Notes",className:"preforms-card",icons:[{name:"\u{1F4DD}",side:"left",slot:"label"}],fields:[new H({key:"notes",label:"",aria:{"aria-label":"Notes"},placeholder:"it may not be possible to meet all requests"})]}),new x,new ee({position:"space-between",fields:[new D({key:"amount",label:"",aria:{"aria-label":"Quantity"},value:1,readonly:!0,min:1,max:5,icons:[{name:"\u2795",side:"left",action:"increment"},{name:"\u2796",side:"right",action:"decrement"}],className:"amount-control"}),new X({label:"Add $9.34",className:"order-btn",triggers:[{on:"change",do:"fetch",fetchUrl:"/api/calculate-price?amount={amount}&side={side}",source:["side","amount"],mode:"patch"}]})]})];logData(t){this.formChange.emit(t)}static \u0275fac=function(r){return new(r||e)};static \u0275cmp=f({type:e,selectors:[["app-order-form-demo"]],outputs:{formChange:"formChange"},features:[j([oe(),re(t=>{let r=new URLSearchParams(t.split("?")[1]),n=Number(r.get("amount")??1),s=r.get("side"),me=(9.34+({fries:5,rice:4.5}[s]??0))*n;return T([{label:`Add $${me.toFixed(2)}`}])})])],decls:6,vars:3,consts:[["form",""],[1,"debug-toggle"],["type","checkbox",3,"change"],["className","product-form",3,"submittedData","fields","debug"],[3,"for"]],template:function(r,n){r&1&&(_(0,"label",1)(1,"input",2),F("change",function(){return n.showDebug=!n.showDebug}),g(),o(2," Show the debug panel "),g(),_(3,"preforms",3,0),F("submittedData",function(S){return n.logData(S)}),g(),l(5,xe,1,1,"preforms-debug",4)),r&2&&(m(3),E("fields",n.fields)("debug",n.showDebug),m(2),d(n.showDebug?5:-1))},dependencies:[te,w],styles:[`.product-form{max-width:400px;--preforms-icon-gap: .6rem;--preforms-choice-pad: .4rem .6rem;--preforms-choice-checked: var(--indigo-dim)}.product-form .amount-control{--preforms-focus-outline: none;border:1px solid var(--indigo);border-radius:25px}.product-form .amount-control:focus-within{box-shadow:0 0 0 3px var(--indigo-dim)}.product-form .amount-control .preforms-input{width:50px;border:0;background:none;text-align:center}.product-form .amount-control .preforms-input::-webkit-inner-spin-button{appearance:none}.product-form .amount-control button{height:100%;padding:.4rem}.product-form .amount-control button:active{scale:.8}.product-form .preforms-row-item:has(.order-btn){min-width:10rem}.product-form button.order-btn{width:100%;padding:.6rem 2rem;border-radius:25px;font-weight:700}
`],encapsulation:2})};var ne=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PreformsDebugPanel } from '@preforms/angular/debug';
import { providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { FormElement, FormField, FieldOption } from '@preforms/ts';
import { Confirm, Submit } from '@preforms/ts/buttons';
import { Checkbox, NumberField, Radio, Textarea } from '@preforms/ts/fields';
import {
  Fieldset,
  Caption,
  Divider,
  FormImage,
  FormRow,
  Spacer,
  Title,
  TitleLevel,
} from '@preforms/ts/layout';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-order-form-demo',
  template: \`<label class="debug-toggle">
      <input type="checkbox" (change)="showDebug = !showDebug" /> Show the debug panel
    </label>
    <preforms
      #form
      className="product-form"
      (submittedData)="logData($event)"
      [fields]="fields"
      [debug]="showDebug"
    />
    @if (showDebug) {
      <preforms-debug [for]="form" />
    }\`,
  styleUrl: './order-form-demo.component.scss',
  imports: [Preforms, PreformsDebugPanel],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
    providePreformsFetcher((url: string): Observable<Partial<FormElement>[]> => {
      const params = new URLSearchParams(url.split('?')[1]);

      const amount = Number(params.get('amount') ?? 1);
      const side = params.get('side');

      const base = 9.34;
      const sides = { fries: 5, rice: 4.5 };

      const price = (base + (sides[side as keyof typeof sides] ?? 0)) * amount;

      return of([
        {
          label: \`Add $\${price.toFixed(2)}\`,
        },
      ]);
    }),
  ],
})
export class OrderFormDemoComponent {
  showDebug = false;

  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new NumberField({ key: 'id', value: 2316, hidden: true }),
    new FormImage({
      src: 'chickengarlic.jpg',
      width: '400px',
    }),
    new Title('Garlic Knot Chicken Breasts'),
    new Title('$9.34 \u{1F3F7}\uFE0F', TitleLevel.H2),
    new Caption('Tender chicken breast with garlic, rosemary, and a hint of lemon.'),

    new Fieldset({
      label: 'Sides Dish',
      className: 'preforms-card',
      icons: [{ name: '\u{1F957}', side: 'left', slot: 'label' }],
      fields: [
      new Radio({
        key: 'side',
        label: '',
        options: [
          new FieldOption({ value: 'na', label: 'No Side', description: '$0.00' }),
          new FieldOption({ value: 'fries', label: 'Fries', description: '$5.00' }),
          new FieldOption({ value: 'rice', label: 'Rice', description: '$4.50' }),
        ],
        required: true,
      }),
      ],
    }),

    new Fieldset({
      label: 'Cutlery',
      className: 'preforms-card',
      icons: [{ name: '\u{1F374}', side: 'left', slot: 'label' }],
      fields: [
        new Checkbox({
          key: 'cutlery',
          label: 'Add cutlery',
        }),
      ],
    }),

    new Fieldset({
      label: 'Notes',
      className: 'preforms-card',
      icons: [{ name: '\u{1F4DD}', side: 'left', slot: 'label' }],
      fields: [
        new Textarea({
          key: 'notes',
          label: '',
          aria: { 'aria-label': 'Notes' },
          placeholder: 'it may not be possible to meet all requests',
        }),
      ],
    }),

    new Spacer(),

    new FormRow({
      position: 'space-between',
      fields: [
        new NumberField({
          key: 'amount',
          label: '',
          aria: { 'aria-label': 'Quantity' },
          value: 1,
          readonly: true,
          min: 1,
          max: 5,
          icons: [
            {
              name: '\u2795',
              side: 'left',
              action: 'increment',
            },
            {
              name: '\u2796',
              side: 'right',
              action: 'decrement',
            },
          ],
          className: 'amount-control',
        }),
        new Submit({
          label: 'Add $9.34',
          className: 'order-btn',
          triggers: [
            {
              on: 'change',
              do: 'fetch',
              fetchUrl: '/api/calculate-price?amount={amount}&side={side}',
              source: ['side', 'amount'],
              mode: 'patch',
            },
          ],
        }),
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var ie=`.product-form {
  max-width: 400px;
  --preforms-icon-gap: 0.6rem;
  --preforms-choice-pad: 0.4rem 0.6rem;
  --preforms-choice-checked: var(--indigo-dim);

  // Quantity stepper
  .amount-control {
    // The pill shows focus, not the input inside it.
    --preforms-focus-outline: none;
    border: 1px solid var(--indigo);
    border-radius: 25px;

    &:focus-within {
      box-shadow: 0 0 0 3px var(--indigo-dim);
    }

    .preforms-input {
      width: 50px;
      border: 0;
      background: none;
      text-align: center;

      &::-webkit-inner-spin-button {
        appearance: none;
      }
    }

    button {
      height: 100%;
      padding: 0.4rem;

      &:active {
        scale: 0.8;
      }
    }
  }

  // A fixed width, so the price changing does not resize the row.
  .preforms-row-item:has(.order-btn) {
    min-width: 10rem;
  }

  button.order-btn {
    width: 100%;
    padding: 0.6rem 2rem;
    border-radius: 25px;
    font-weight: 700;
  }
}
`;var ae=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldActionContext } from '@preforms/angular/core';
import { providePreformsFieldActions } from '@preforms/angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsFieldActions({
      increment: (ctx: FieldActionContext) => {
        const val = ctx.control.value;
        ctx.control.setValue(typeof val === 'number' ? Math.min(val + 1, ctx.field.max) : val);
      },
      decrement: (ctx: FieldActionContext) => {
        const val = ctx.control.value;
        ctx.control.setValue(typeof val === 'number' ? Math.max(val - 1, ctx.field.min) : val);
      },
    }),
  ],
};
`;var Ce={component:v,assets:[{label:"TS",language:"typescript",content:ne},{label:"SCSS",language:"css",content:ie},{label:"App Config",language:"typescript",content:ae}]},mt=Ce;export{mt as default};
