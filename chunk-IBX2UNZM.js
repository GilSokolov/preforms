import{a as E}from"./chunk-L2BWHBCZ.js";import{a as k}from"./chunk-7UXM34Y5.js";import{a as T}from"./chunk-L77JRFII.js";import{a as F}from"./chunk-LMYLFDPB.js";import"./chunk-LAF4CZ4O.js";import{a as l}from"./chunk-AZ7VMDQH.js";import{a as w}from"./chunk-23UTUC6S.js";import{b as C}from"./chunk-6G62DUR4.js";import{a as x}from"./chunk-JTHUQ4YU.js";import"./chunk-PVNT3JEC.js";import"./chunk-OHZIVTHE.js";import{b as q,m as S}from"./chunk-TEKRCCFX.js";import"./chunk-BKSEZSOQ.js";import"./chunk-GQKTEE3Z.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as b,Eb as g,Fb as h,Nb as y,P as p,c as u,eb as f,fa as c,hc as v}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var i=class{fields;id;title;action;method;target;autocomplete;novalidate;readonly;disabled;name;rel;enctype;triggers;constructor(e){this.id=e.id,this.title=e.title,this.action=e.action,this.method=e.method,this.fields=e.fields,this.target=e.target,this.autocomplete=e.autocomplete,this.novalidate=e.novalidate,this.readonly=e.readonly,this.disabled=e.disabled,this.name=e.name,this.rel=e.rel,this.enctype=e.enctype,this.triggers=e.triggers}};var n=class t{protocol="websocket";execute(){return new u(e=>{let o=1.085,r=0,m,a=()=>{o+=(Math.random()-.5)*3e-4+(1.085-o)*.02;let d=5e-5+Math.random()*6e-5;e.next({bid:Number((o-d).toFixed(5)),ask:Number((o+d).toFixed(5)),time:Date.now(),id:`q-${Date.now().toString(36)}-${++r}`}),m=setTimeout(a,250+Math.random()*1250)};return a(),()=>clearTimeout(m)})}static \u0275fac=function(o){return new(o||t)};static \u0275prov=p({token:t,factory:t.\u0275fac})};var L=(t,e)=>new l({key:t,label:e,readonly:!0,required:!0,step:1e-5}),M={on:"init",do:"load",protocol:"websocket",url:"wss://quotes.example.com/EURUSD",mode:"values"},A=new i({fields:[new q("EUR/USD",3),new T([L("bid","Sell (bid)"),L("ask","Buy (ask)")],{columns:"1fr 1fr",gap:"12px"}),new w({type:"hidden",key:"id",hidden:!0}),new F({key:"side",label:"Side",value:"buy",required:!0,options:[{value:"buy",label:"Buy"},{value:"sell",label:"Sell"}]}),new l({key:"amount",label:"Amount (EUR)",value:1e4,min:1e3,step:1e3,required:!0}),new k({key:"total",label:"Estimated total",for:["side","amount","bid","ask"],calculation:t=>{let e=t.side==="sell"?t.bid:t.ask;return e&&t.amount?`${(e*t.amount).toFixed(2)} USD`:"Waiting for a quote"}}),new x("Place order")],triggers:[M]});var s=class t{formChange=new c;schema=A;static \u0275fac=function(o){return new(o||t)};static \u0275cmp=f({type:t,selectors:[["app-live-quotes"]],outputs:{formChange:"formChange"},features:[v([C(),E(n)])],decls:1,vars:1,consts:[[3,"submittedData","schema"]],template:function(o,r){o&1&&(g(0,"preforms",0),y("submittedData",function(a){return r.formChange.emit(a)}),h()),o&2&&b("schema",r.schema)},dependencies:[S],encapsulation:2})};var D=`import { FormSchema, LoadTrigger, Submit, TriggerAction } from '@preforms/ts';
import { InputField, NumberField, OutputField, Radio } from '@preforms/ts/fields';
import { FormGrid, Title, TitleLevel } from '@preforms/ts/layout';

const price = (key: string, label: string) =>
  new NumberField({ key, label, readonly: true, required: true, step: 0.00001 });

// The form's own trigger: one subscription, whatever the number of fields.
const quotes: LoadTrigger = {
  on: 'init',
  do: TriggerAction.LOAD,
  protocol: 'websocket',
  url: 'wss://quotes.example.com/EURUSD',
  // Each message sets the fields its keys name. \`time\` names none, so it is ignored.
  mode: 'values',
};

export const quoteForm = new FormSchema({
  fields: [
    new Title('EUR/USD', TitleLevel.H3),
    // You sell at the bid and buy at the ask.
    new FormGrid([price('bid', 'Sell (bid)'), price('ask', 'Buy (ask)')], { columns: '1fr 1fr', gap: '12px' }),
    // The id of the quote on screen goes back with the order.
    new InputField({ type: 'hidden', key: 'id', hidden: true }),
    new Radio({
      key: 'side',
      label: 'Side',
      value: 'buy',
      required: true,
      options: [
        { value: 'buy', label: 'Buy' },
        { value: 'sell', label: 'Sell' },
      ],
    }),
    new NumberField({
      key: 'amount',
      label: 'Amount (EUR)',
      value: 10000,
      min: 1000,
      step: 1000,
      required: true,
    }),
    // Follows both the stream and what the user picks.
    new OutputField({
      key: 'total',
      label: 'Estimated total',
      for: ['side', 'amount', 'bid', 'ask'],
      calculation: (v) => {
        const rate = v.side === 'sell' ? v.bid : v.ask;
        return rate && v.amount ? \`\${(rate * v.amount).toFixed(2)} USD\` : 'Waiting for a quote';
      },
    }),
    new Submit('Place order'),
  ],
  triggers: [quotes],
});
`;var R=`import { Injectable } from '@angular/core';
import { LoadAdapter } from '@preforms/angular/core';
import { Observable } from 'rxjs';

/**
 * Serves \`websocket\` triggers. This one makes its quotes up, so the demo needs no server.
 * A real one opens a \`WebSocket(trigger.url)\` here, passes each parsed message to
 * \`subscriber.next\`, and closes the socket in the returned teardown.
 */
@Injectable()
export class SimulatedQuoteAdapter implements LoadAdapter {
  protocol = 'websocket';

  execute() {
    return new Observable((subscriber) => {
      let mid = 1.085;
      let count = 0;
      let timer: ReturnType<typeof setTimeout>;

      const send = () => {
        // A random walk that drifts back to 1.085, with a spread that widens at times.
        mid += (Math.random() - 0.5) * 0.0003 + (1.085 - mid) * 0.02;
        const half = 0.00005 + Math.random() * 0.00006;
        subscriber.next({
          bid: Number((mid - half).toFixed(5)),
          ask: Number((mid + half).toFixed(5)),
          time: Date.now(),
          id: \`q-\${Date.now().toString(36)}-\${++count}\`,
        });
        // Real ticks arrive unevenly.
        timer = setTimeout(send, 250 + Math.random() * 1250);
      };

      send();
      return () => clearTimeout(timer);
    });
  }
}
`;var N=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms, providePreformsLoadAdapter } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { SimulatedQuoteAdapter } from './quote-adapter';
import { quoteForm } from './quote-form';

@Component({
  selector: 'app-live-quotes',
  template: \`<preforms [schema]="schema" (submittedData)="formChange.emit($event)" />\`,
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsLoadAdapter(SimulatedQuoteAdapter)],
})
export class LiveQuotesComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  schema = quoteForm;
}
`;var I={component:s,assets:[{label:"Form",language:"typescript",content:D},{label:"Adapter",language:"typescript",content:R},{label:"Component",language:"typescript",content:N}]},pe=I;export{pe as default};
