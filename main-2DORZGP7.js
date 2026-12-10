import{a as To,c as wl,d as Er,e as St,f as El,g as Fl,h as Ql,i as Bo,j as Tr,k as Zl,l as Sr}from"./chunk-7XXXNMDH.js";import{A as Nl,B as oo,C as Ll,D as $l,E as Bl,F as zl,G as Vl,H as Ze,I as jl,J as Hl,K as No,L as Jl,M as Fr,N as ql,O as kr,P as q,Q as Gl,R as Ul,S as Wl,T as Mr,U as Lo,V as $o,W as Kl,X as Yl,Y as je,Z as A,a as So,b as Io,c as Ye,d as kl,e as Vn,f as Ml,g as Ao,h as Tl,i as Sl,j as Il,k as Al,l as qa,m as Dl,n as Sn,o as ge,p as Pl,q as Do,r as Po,s as In,t as Ol,u as Oo,v as An,x as Rl,y as Qe,z as Ro}from"./chunk-QX3TRKXW.js";import{$ as za,$a as il,$b as Ha,Ab as Z,B as Ra,Ba as s,Bb as sl,Bc as _l,C as Js,Ca as tr,Cb as ll,Cc as Cl,Da as gt,Db as Be,Dc as xl,Ea as nr,Eb as Ge,Ec as Ue,F as qs,Fa as vn,Fb as ie,G as Na,Ga as Xs,Gb as Tn,H as Co,Ha as el,Hb as N,I as kt,Ia as bt,Ib as d,J as eo,Ja as tl,Jb as h,K as ze,Kb as ne,L as fr,Lb as yr,Ma as u,Mb as ml,Na as Le,Nb as dl,O as La,Oa as W,Ob as L,P as te,Pb as X,Q as Re,Qa as C,Qb as no,Ra as Pe,Rb as cl,S as se,Sa as br,Sb as mt,T as Xn,Tb as Cn,U as p,Ua as Va,Ub as Eo,Vb as rr,W as $a,Wa as nl,Xb as pl,Y as j,Ya as ja,Yb as Tt,Z as H,Za as rl,Zb as Ie,_ as Ba,_a as ol,a as st,aa as ft,ab as al,ac as ro,ba as Ne,bb as M,bc as ke,c as Bn,ca as qe,cb as x,cc as ul,d as ce,db as w,dc as fl,e as Xr,ea as I,eb as ue,ec as ht,f as Ls,fa as he,fb as Fe,fc as re,g as $s,ga as xo,gb as P,gc as zn,h as be,hb as O,hc as Ja,i as Bs,ia as Gs,ib as c,ja as $,jb as a,ka as Us,kb as l,l as Ft,la as lt,lb as E,ma as Ws,mb as R,mc as vr,na as Ks,nb as B,nc as Fo,oa as er,ob as _n,oc as gl,pa as F,pb as Ve,pc as _r,q as zs,qb as G,qc as Cr,ra as le,rb as $e,rc as ko,s as Vs,sa as kn,sb as v,sc as xr,t as _o,ta as Ys,tb as hr,tc as Mo,u as Ke,ua as wo,ub as f,v as Oa,va as Qs,vb as Se,vc as bl,w as js,wa as Zs,wb as _e,wc as wr,xa as gr,xb as Mn,xc as hl,y as ur,ya as to,yb as Oe,yc as yl,z as Hs,za as Mt,zb as Q,zc as vl}from"./chunk-3PPLG6ED.js";import{a as g,b as k,d as vo,h as S,i as _}from"./chunk-PGHOU3HN.js";var Xl=[{id:"getting-started",title:"Getting started"},{id:"fields",title:"Fields"},{id:"validation",title:"Validation"},{id:"data-driven",title:"Data-driven forms"},{id:"customising",title:"Customising"},{id:"showcase",title:"Showcase"}],cp="https://github.com/GilSokolov/preforms/blob/main/docs/",ee=(r,n)=>({label:n,href:`/guides/${r}`}),Ae=(r,n)=>({label:n,href:`${cp}${r}.md`});var em=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldArray, FieldButton, Aggregate } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  TextField,
  NumberField,
  OutputField,
  Textarea,
} from '@preforms/ts/fields';
import { FormRow, Divider, Dialog, FormGrid } from '@preforms/ts/layout';

@Component({
  selector: 'app-cart-builder',
  template: \`
    <preforms style="max-width: 900px" className="cart-form" (submittedData)="logData($event)" [fields]="fields" />
  \`,
  styleUrl: './cart-builder.component.scss',
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class CartBuilderComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new FieldArray({
      key: 'items',
      label: 'Shopping Cart',
      minItems: 1,
      maxItems: 8,
      addButton: true,
      removeButton: true,

      value: [{ name: 'Wireless Mouse', price: 25, qty: 1 }],

      fields: [
        new FormGrid({
          className: 'cart-row',
          gap: '1rem',
          alignControls: true,
          fields: [
            new TextField({
              key: 'name',
              placeholder: 'Product name',
              required: true,
            }),

            new NumberField({
              key: 'price',
              label: 'Price',
              min: 1,
              value: 0,
              required: true,
            }),

            new NumberField({
              key: 'qty',
              label: 'Qty',
              min: 1,
              value: 1,
              required: true,
            }),

            new FieldButton({
              type: 'button',
              label: 'Comment',
              command: 'show-modal',
              commandfor: 'comment-dialog[$index]',
              className: 'comment-btn',
            }),

            new OutputField({
              key: 'totalPrice',
              calculation:
                '"$"+(Number(price) * Number(qty)).toFixed(2)',
              for: ['price', 'qty'],
              className: 'subtotal',
            }),

            new Dialog({
              id: 'comment-dialog[$index]',
              width: '420px',
              height: '320px',
              fields: [
                new Textarea({
                  key: 'comment',
                  rows: 5,
                }),

                new FormRow([
                  new Submit('Save'),

                  new FieldButton({
                    label: 'Close',
                    type: 'button',
                    command: 'close',
                    commandfor: 'comment-dialog[$index]',
                  }),
                ]),
              ],
            }),
          ],
          columns: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto 7rem',
        }),
      ],

      aggregates: [
        // Special action: \xCE\xA3(price \xC3\u2014 qty) across all items
        Aggregate.product({
          field: ['price', 'qty'], // Fields to multiply per item
          value: 2000,
          operator: 'lte',
          message: 'total cannot exceed $2000',
        }),

        Aggregate.unique('name'),
      ],
    }),

    new Divider({ label: 'Summary' }),

    new OutputField({
      key: 'total',
      calculation: \`
        "$" + items.reduce(
          (sum, i) => sum + (Number(i.price) * Number(i.qty)),
          0
        )
      \`,
      for: ['price[*]', 'qty[*]', 'items'],
    }),

    new Submit({
      label: 'Checkout',
      className: 'checkout-btn',
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var tm=`// Colours, radii and spacing come from the --preforms-* tokens set in
// styles.scss; only the cart's layout and its secondary buttons live here.
.cart-form {
  max-width: 900px;

  .preforms-array-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .preforms-array-label {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--bright);
  }

  .preforms-array-add {
    padding: 0.5rem 1rem;
    border: 1px solid var(--preforms-accent);
    border-radius: var(--preforms-radius);
    background: var(--indigo-dim);
    color: var(--preforms-accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;

    &:hover:not(:disabled) {
      background: var(--preforms-accent);
      color: var(--preforms-on-accent);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  .preforms-array-item {
    background: var(--surface);
    transition: border-color 0.15s;

    &:hover {
      border-color: var(--preforms-accent);
    }
  }

  // Columns come from the FormGrid in the TS; alignControls lines the controls up.
  // The row sits in a card, so it drops the gap the fields leave under themselves.
  // The dialog's wrapper is an extra grid cell; contents lets it take no space.
  .preforms-array-item .preforms-form-grid {
    --preforms-gap: 0;

    > div:last-child {
      display: contents;
    }
  }

  // Let inputs shrink to their grid cell instead of their intrinsic width.
  .preforms-input {
    width: 100%;
    min-width: 0;
  }

  .preforms-form-field-label {
    display: block;
    margin-bottom: 0.375rem;
    font-weight: 600;
  }

  .preforms-button.comment-btn {
    padding: var(--preforms-control-pad, 0.5rem) 0.875rem;
    border: 1px solid var(--muted);
    border-radius: var(--preforms-radius);
    background: transparent;
    color: var(--body);
    font: inherit;
    cursor: pointer;

    &:hover {
      border-color: var(--preforms-accent);
      color: var(--bright);
    }
  }

  .subtotal {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    font-size: var(--preforms-font-size-sm, 0.85rem);
    color: var(--preforms-muted);
    white-space: nowrap;

    output {
      font-size: 1.125rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--bright);
    }
  }

  .preforms-array-remove {
    margin-left: 0.5rem;
    border: 0;
    background: transparent;
    color: var(--preforms-muted);
    font-size: 1.125rem;
    cursor: pointer;

    &:hover:not(:disabled) {
      color: var(--preforms-danger);
    }
  }

  // Grand total: the OutputField's label sits right-aligned under the items.
  label.output {
    display: flex;
    justify-content: flex-end;
    align-items: baseline;
    gap: 0.75rem;
    margin: 0.5rem 0 1rem;
    color: var(--preforms-muted);

    output {
      font-size: 1.75rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--bright);
    }
  }

  preforms-button:has(.checkout-btn) {
    display: block;
    text-align: right;
  }

  .preforms-button.checkout-btn {
    padding: 0.75rem 1.75rem;
    border: 0;
    border-radius: var(--preforms-radius);
    background: var(--preforms-accent);
    color: var(--preforms-on-accent);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.1s;

    &:active {
      transform: scale(0.97);
    }
  }
}
`;var io=class{static sum(n){return g({action:"sum"},n)}static count(n){return g({action:"count"},n)}static avg(n){return g({action:"avg"},n)}static product(n){return g({action:"product"},n)}static unique(n,e){return g({action:"unique"},typeof n=="string"?{field:n,message:e}:n)}};function Ga({component:r,id:n}){return n||`${r}-${crypto.randomUUID()}`}function Vo(r,n,e){let t=e&&typeof e=="object"?e:void 0;return r.map(o=>{let i=jo(o,n);switch(i.kind){case"group":return k(g({},zo(i,n)),{fields:Vo(i.fields,n,i.key?t?.[i.key]:void 0)});case"array":{let m=i.key?t?.[i.key]:void 0,b=zo(i,n);return Array.isArray(m)?k(g({},b),{value:m}):b}case"field":case"external":case"decorative":case"button":return zo(i,n);case"wrapper":return k(g({},zo(i,n)),{fields:Vo(i.fields,n,t)});default:throw new Error(`Unsupported field kind: ${i.kind}`)}})}function jo(r,n){if(typeof r=="string")return r.replace(/\[\$index\]/g,`[${n}]`);if(Array.isArray(r))return r.map(e=>jo(e,n));if(r&&typeof r=="object"){let e={};for(let t in r)e[t]=jo(r[t],n);return e}return r}function zo(r,n){let e=Ga(r),t=`[${n}]`;return k(g({},r),{id:e.endsWith(t)?e:`${e}${t}`})}function Wa(r,n,e,t){e!==t&&r.forEach((o,i)=>{let m=n[i];m&&fp(o,m,e,t)})}function fp(r,n,e,t){let o=`[${e}]`,i=n.id?.endsWith(o)?n.id.slice(0,-o.length):Ga(r);n.id=`${i}[${t}]`;for(let V in r){if(V==="id"||V==="fields")continue;let oe=r[V];Ua(oe)&&(n[V]=jo(oe,t))}let m=r.fields,b=n.fields;Array.isArray(m)&&Array.isArray(b)&&Wa(m,b,e,t)}function Ua(r){return typeof r=="string"?r.includes("[$index]"):Array.isArray(r)?r.some(Ua):r&&typeof r=="object"?Object.values(r).some(Ua):!1}var Ir=class extends Sn{kind="array";key;fields;aggregates;minItems;maxItems;defaultRows;deferRowsAfter;addButton;removeButton;constructor(n){super(g({component:"array"},n)),this.key=n.key,this.fields=n.fields,this.aggregates=n.aggregates||[],this.value=n.value||[],this.minItems=n.minItems,this.maxItems=n.maxItems,this.defaultRows=n.defaultRows,this.deferRowsAfter=n.deferRowsAfter,this.addButton=n.addButton,this.removeButton=n.removeButton,n.uniqueBy&&this.aggregates.push({field:n.uniqueBy,action:"unique"})}};var Xe=class extends Sn{kind="decorative";constructor(n){super(n)}};var xn=class extends Sn{kind="group";fields;key;constructor(n){super(g({component:"group"},n)),this.fields=n.fields,this.key=n.key}};var et=class extends Sn{kind="wrapper";fields;constructor(n){super(g({component:"wrapper"},n)),this.fields=n.fields}};var tt=class extends Sn{kind="button";type;formaction;formmethod;command;commandfor;constructor(n){super(k(g({},n),{type:n.type??"button",component:"button"})),this.type=n.type,this.formaction=n.formaction,this.formmethod=n.formmethod,this.command=n.command,this.commandfor=n.commandfor}};var Me=class extends ge{type;constructor(n){super(k(g({},n),{component:"input"})),this.type=n.type}};var z=class extends Me{constructor(n,e,t=!1){let o=typeof n=="string"?{key:n,value:e,required:t}:n;super(k(g({},o),{key:o.key,type:"text"}))}};var yt=class extends ge{constructor(n,e,t=!1){let o=typeof n=="string"?{key:n,value:e,required:t}:n;super(k(g({},o),{key:o.key,component:"textarea",type:"text"}))}};var or=class extends Me{constructor(n,e,t=!1){let o=typeof n=="string"?{key:n,value:e,required:t}:n;super(k(g({},o),{key:o.key,type:"date"}))}};var Te=class extends ge{chips;constructor(n,e,t){let o=typeof n=="string"?{key:n,value:t,options:e}:n;super(k(g({},o),{key:o.key,component:"select"})),this.chips=o.chips}};var jn=class extends ge{constructor(n,e){let t=typeof n=="string"?{key:n,value:e}:n;super(k(g({},t),{type:"checkbox",component:"checkbox"}))}};var Ho=class extends Ir{constructor(n,e,t){let o=typeof n=="string"?{key:n,value:t,options:e}:n,i=o.options.map(m=>new Ye(m)).map(m=>new jn(m.value,m.value));super(k(g({},o),{fields:i,component:"checkbox-group"}))}};var Ar=class extends ge{constructor(n,e,t){let o=typeof n=="string"?{key:n,options:e,value:t}:n;super(k(g({},o),{component:"radio"}))}};var Ce=class extends ge{constructor(n,e,t=!1){let o=typeof n=="string"?{key:n,value:e,required:t}:n;super(k(g({},o),{key:o.key,type:"number",component:"number"}))}};var Hn=class extends ge{maxSuggestions;optionsOnly;constructor(n,e,t={}){super(k(g({},t),{key:n,value:t.value??"",options:e,component:"autocomplete"})),this.maxSuggestions=t.maxSuggestions??5,this.optionsOnly=t.optionsOnly}};var Jo=class extends ge{defaultCountry;countries;constructor(n){super(k(g({autocomplete:"tel"},n),{value:n.value??"",type:"tel",component:"phone"})),this.defaultCountry=n.defaultCountry,this.countries=n.countries}};var qo=class extends ge{currency;locale;constructor(n){super(k(g({},n),{value:n.value??"",type:"text",component:"money"})),this.currency=n.currency??"USD",this.locale=n.locale}};var Go=class extends ge{constructor(n){super(k(g({},n),{value:n.value??null,max:n.max??5,component:"rating"}))}};var Uo=class extends ge{length;numeric;masked;constructor(n){super(k(g({autocomplete:"one-time-code"},n),{value:n.value??"",component:"otp"})),this.length=n.length??6,this.numeric=n.numeric??!0,this.masked=n.masked??!1}};var Dr=class extends Hn{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super("country",t.options??Ml,k(g({optionsOnly:!0},t),{key:"country"}))}};var Pr=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"city",autocomplete:"address-level2",aria:{"aria-label":"City"}},t))}};var Or=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"postalCode",autocomplete:"postal-code",aria:{"aria-label":"Postal Code"}},t))}};var Rr=class extends z{constructor(n="",e=!1){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"state",autocomplete:"address-level1",aria:{"aria-label":"State"}},t))}};var Nr=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"street",autocomplete:"street-address",aria:{"aria-label":"Street"}},t))}};var Wo=class extends xn{constructor(n,e=!0,t="address"){let o=n&&"value"in n||n&&"fields"in n?n:{value:n,required:e,key:t},i=o.fields??[new Nr(o.value?.street),new Pr(o.value?.city),new Rr(o.value?.state),new Or(o.value?.postalCode),new Dr(o.value?.country)];super(k(g({fields:i},o),{key:t}))}};var nm=[{code:"AED",name:"UAE Dirham",symbol:"\u062F.\u0625"},{code:"AFN",name:"Afghan Afghani",symbol:"\u060B"},{code:"ALL",name:"Albanian Lek",symbol:"L"},{code:"AMD",name:"Armenian Dram",symbol:"\u058F"},{code:"ANG",name:"Netherlands Antillean Guilder",symbol:"\u0192"},{code:"AOA",name:"Angolan Kwanza",symbol:"Kz"},{code:"ARS",name:"Argentine Peso",symbol:"$"},{code:"AUD",name:"Australian Dollar",symbol:"$"},{code:"AWG",name:"Aruban Florin",symbol:"\u0192"},{code:"AZN",name:"Azerbaijani Manat",symbol:"\u20BC"},{code:"BAM",name:"Bosnia and Herzegovina Convertible Mark",symbol:"KM"},{code:"BBD",name:"Barbadian Dollar",symbol:"$"},{code:"BDT",name:"Bangladeshi Taka",symbol:"\u09F3"},{code:"BGN",name:"Bulgarian Lev",symbol:"\u043B\u0432"},{code:"BHD",name:"Bahraini Dinar",symbol:".\u062F.\u0628"},{code:"BIF",name:"Burundian Franc",symbol:"FBu"},{code:"BMD",name:"Bermudian Dollar",symbol:"$"},{code:"BND",name:"Brunei Dollar",symbol:"$"},{code:"BOB",name:"Bolivian Boliviano",symbol:"Bs."},{code:"BRL",name:"Brazilian Real",symbol:"R$"},{code:"BSD",name:"Bahamian Dollar",symbol:"$"},{code:"BTN",name:"Bhutanese Ngultrum",symbol:"Nu."},{code:"BWP",name:"Botswana Pula",symbol:"P"},{code:"BYN",name:"Belarusian Ruble",symbol:"Br"},{code:"BZD",name:"Belize Dollar",symbol:"$"},{code:"CAD",name:"Canadian Dollar",symbol:"$"},{code:"CDF",name:"Congolese Franc",symbol:"FC"},{code:"CHF",name:"Swiss Franc",symbol:"CHF"},{code:"CLP",name:"Chilean Peso",symbol:"$"},{code:"CNY",name:"Chinese Yuan",symbol:"\xA5"},{code:"COP",name:"Colombian Peso",symbol:"$"},{code:"CRC",name:"Costa Rican Col\xF3n",symbol:"\u20A1"},{code:"CUP",name:"Cuban Peso",symbol:"$"},{code:"CVE",name:"Cape Verdean Escudo",symbol:"$"},{code:"CZK",name:"Czech Koruna",symbol:"K\u010D"},{code:"DJF",name:"Djiboutian Franc",symbol:"Fdj"},{code:"DKK",name:"Danish Krone",symbol:"kr"},{code:"DOP",name:"Dominican Peso",symbol:"$"},{code:"DZD",name:"Algerian Dinar",symbol:"\u062F\u062C"},{code:"EGP",name:"Egyptian Pound",symbol:"\xA3"},{code:"ERN",name:"Eritrean Nakfa",symbol:"Nfk"},{code:"ETB",name:"Ethiopian Birr",symbol:"Br"},{code:"EUR",name:"Euro",symbol:"\u20AC"},{code:"FJD",name:"Fijian Dollar",symbol:"$"},{code:"GBP",name:"British Pound",symbol:"\xA3"},{code:"GEL",name:"Georgian Lari",symbol:"\u20BE"},{code:"GHS",name:"Ghanaian Cedi",symbol:"\u20B5"},{code:"GMD",name:"Gambian Dalasi",symbol:"D"},{code:"GNF",name:"Guinean Franc",symbol:"FG"},{code:"GTQ",name:"Guatemalan Quetzal",symbol:"Q"},{code:"GYD",name:"Guyanese Dollar",symbol:"$"},{code:"HKD",name:"Hong Kong Dollar",symbol:"$"},{code:"HNL",name:"Honduran Lempira",symbol:"L"},{code:"HRK",name:"Croatian Kuna",symbol:"kn"},{code:"HTG",name:"Haitian Gourde",symbol:"G"},{code:"HUF",name:"Hungarian Forint",symbol:"Ft"},{code:"IDR",name:"Indonesian Rupiah",symbol:"Rp"},{code:"ILS",name:"Israeli New Shekel",symbol:"\u20AA"},{code:"INR",name:"Indian Rupee",symbol:"\u20B9"},{code:"IQD",name:"Iraqi Dinar",symbol:"\u0639.\u062F"},{code:"IRR",name:"Iranian Rial",symbol:"\uFDFC"},{code:"ISK",name:"Icelandic Kr\xF3na",symbol:"kr"},{code:"JMD",name:"Jamaican Dollar",symbol:"$"},{code:"JPY",name:"Japanese Yen",symbol:"\xA5"},{code:"JOD",name:"Jordanian Dinar",symbol:"\u062F.\u0627"},{code:"KES",name:"Kenyan Shilling",symbol:"Sh"},{code:"KGS",name:"Kyrgyzstani Som",symbol:"\u0441"},{code:"KHR",name:"Cambodian Riel",symbol:"\u17DB"},{code:"KRW",name:"South Korean Won",symbol:"\u20A9"},{code:"KWD",name:"Kuwaiti Dinar",symbol:"\u062F.\u0643"},{code:"KZT",name:"Kazakhstani Tenge",symbol:"\u20B8"},{code:"LAK",name:"Lao Kip",symbol:"\u20AD"},{code:"LBP",name:"Lebanese Pound",symbol:"\xA3"},{code:"LKR",name:"Sri Lankan Rupee",symbol:"Rs"},{code:"LRD",name:"Liberian Dollar",symbol:"$"},{code:"LYD",name:"Libyan Dinar",symbol:"\u0644.\u062F"},{code:"MAD",name:"Moroccan Dirham",symbol:"\u062F.\u0645."},{code:"MDL",name:"Moldovan Leu",symbol:"L"},{code:"MGA",name:"Malagasy Ariary",symbol:"Ar"},{code:"MKD",name:"Macedonian Denar",symbol:"\u0434\u0435\u043D"},{code:"MMK",name:"Myanmar Kyat",symbol:"Ks"},{code:"MNT",name:"Mongolian T\xF6gr\xF6g",symbol:"\u20AE"},{code:"MOP",name:"Macanese Pataca",symbol:"P"},{code:"MUR",name:"Mauritian Rupee",symbol:"\u20A8"},{code:"MXN",name:"Mexican Peso",symbol:"$"},{code:"MYR",name:"Malaysian Ringgit",symbol:"RM"},{code:"NAD",name:"Namibian Dollar",symbol:"$"},{code:"NGN",name:"Nigerian Naira",symbol:"\u20A6"},{code:"NIO",name:"Nicaraguan C\xF3rdoba",symbol:"C$"},{code:"NOK",name:"Norwegian Krone",symbol:"kr"},{code:"NPR",name:"Nepalese Rupee",symbol:"\u20A8"},{code:"NZD",name:"New Zealand Dollar",symbol:"$"},{code:"OMR",name:"Omani Rial",symbol:"\u0631.\u0639."},{code:"PAB",name:"Panamanian Balboa",symbol:"B/."},{code:"PEN",name:"Peruvian Sol",symbol:"S/"},{code:"PHP",name:"Philippine Peso",symbol:"\u20B1"},{code:"PKR",name:"Pakistani Rupee",symbol:"\u20A8"},{code:"PLN",name:"Polish Z\u0142oty",symbol:"z\u0142"},{code:"PYG",name:"Paraguayan Guaran\xED",symbol:"\u20B2"},{code:"QAR",name:"Qatari Riyal",symbol:"\u0631.\u0642"},{code:"RON",name:"Romanian Leu",symbol:"lei"},{code:"RSD",name:"Serbian Dinar",symbol:"\u0434\u0438\u043D"},{code:"RUB",name:"Russian Ruble",symbol:"\u20BD"},{code:"RWF",name:"Rwandan Franc",symbol:"RF"},{code:"SAR",name:"Saudi Riyal",symbol:"\u0631.\u0633"},{code:"SEK",name:"Swedish Krona",symbol:"kr"},{code:"SGD",name:"Singapore Dollar",symbol:"$"},{code:"SLL",name:"Sierra Leonean Leone",symbol:"Le"},{code:"SOS",name:"Somali Shilling",symbol:"Sh"},{code:"SRD",name:"Surinamese Dollar",symbol:"$"},{code:"SSP",name:"South Sudanese Pound",symbol:"\xA3"},{code:"THB",name:"Thai Baht",symbol:"\u0E3F"},{code:"TND",name:"Tunisian Dinar",symbol:"\u062F.\u062A"},{code:"TRY",name:"Turkish Lira",symbol:"\u20BA"},{code:"TWD",name:"New Taiwan Dollar",symbol:"$"},{code:"UAH",name:"Ukrainian Hryvnia",symbol:"\u20B4"},{code:"UGX",name:"Ugandan Shilling",symbol:"Sh"},{code:"USD",name:"US Dollar",symbol:"$"},{code:"UYU",name:"Uruguayan Peso",symbol:"$"},{code:"UZS",name:"Uzbekistani So\u02BBm",symbol:"so\u02BBm"},{code:"VES",name:"Venezuelan Bol\xEDvar",symbol:"Bs."},{code:"VND",name:"Vietnamese \u0110\u1ED3ng",symbol:"\u20AB"},{code:"XAF",name:"Central African CFA Franc",symbol:"FCFA"},{code:"XOF",name:"West African CFA Franc",symbol:"CFA"},{code:"YER",name:"Yemeni Rial",symbol:"\uFDFC"},{code:"ZAR",name:"South African Rand",symbol:"R"},{code:"ZMW",name:"Zambian Kwacha",symbol:"ZK"},{code:"ZWL",name:"Zimbabwean Dollar",symbol:"$"}];var Ko=class extends Te{constructor(n={}){let m=n,{currencies:e=nm,labelFormat:t="code-name"}=m,o=vo(m,["currencies","labelFormat"]),i=e.map(b=>new Ye(b.code,bp(b,t)));super(g({key:"currency",label:"Currency",options:i},o))}};function bp(r,n){switch(n){case"code":return r.code;case"name":return r.name;case"symbol-code":return r.symbol?`${r.symbol} ${r.code}`:r.code;default:return`${r.code} \u2014 ${r.name}`}}var Yo=class extends or{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"dateOfBirth"},t))}};var Qo=class extends yt{constructor(n="",e=!1){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"description",aria:{"aria-label":"Description"}},t))}};var nt=class extends Me{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(k(g({key:"email",autocomplete:"email"},t),{type:"email"}))}};var Zo=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"firstName",autocomplete:"given-name",aria:{"aria-label":"First Name"}},t))}};var Xo=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"fullName",autocomplete:"name",aria:{"aria-label":"Full Name"}},t))}};var ei=class r extends Ar{static OPTIONS=["male","female"];constructor(n="",e=!1){let t=typeof n=="string"?{value:n,required:e}:n;super(k(g({},t),{key:"gender",options:r.OPTIONS,aria:{"aria-label":"Gender"}}))}};var ti=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"lastName",autocomplete:"family-name",aria:{"aria-label":"Last Name"}},t))}};var ni=class extends z{constructor(n="",e=!1){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"middleName",autocomplete:"additional-name",aria:{"aria-label":"Middle Name"}},t))}};var ri=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"name",autocomplete:"name",aria:{"aria-label":"Name"}},t))}};var vt=class extends Me{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(k(g({key:"password",autocomplete:"current-password"},t),{type:"password"}))}};var oi=class extends Me{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"phoneNumber",autocomplete:"tel",type:"tel"},t))}};var rm=["UTC","Africa/Abidjan","Africa/Accra","Africa/Addis_Ababa","Africa/Algiers","Africa/Asmera","Africa/Bamako","Africa/Bangui","Africa/Banjul","Africa/Bissau","Africa/Blantyre","Africa/Brazzaville","Africa/Bujumbura","Africa/Cairo","Africa/Casablanca","Africa/Ceuta","Africa/Conakry","Africa/Dakar","Africa/Dar_es_Salaam","Africa/Djibouti","Africa/Douala","Africa/El_Aaiun","Africa/Freetown","Africa/Gaborone","Africa/Harare","Africa/Johannesburg","Africa/Juba","Africa/Kampala","Africa/Khartoum","Africa/Kigali","Africa/Kinshasa","Africa/Lagos","Africa/Libreville","Africa/Lome","Africa/Luanda","Africa/Lubumbashi","Africa/Lusaka","Africa/Malabo","Africa/Maputo","Africa/Maseru","Africa/Mbabane","Africa/Mogadishu","Africa/Monrovia","Africa/Nairobi","Africa/Ndjamena","Africa/Niamey","Africa/Nouakchott","Africa/Ouagadougou","Africa/Porto-Novo","Africa/Sao_Tome","Africa/Tripoli","Africa/Tunis","Africa/Windhoek","America/Adak","America/Anchorage","America/Anguilla","America/Antigua","America/Araguaina","America/Argentina/La_Rioja","America/Argentina/Rio_Gallegos","America/Argentina/Salta","America/Argentina/San_Juan","America/Argentina/San_Luis","America/Argentina/Tucuman","America/Argentina/Ushuaia","America/Aruba","America/Asuncion","America/Bahia","America/Bahia_Banderas","America/Barbados","America/Belem","America/Belize","America/Blanc-Sablon","America/Boa_Vista","America/Bogota","America/Boise","America/Buenos_Aires","America/Cambridge_Bay","America/Campo_Grande","America/Cancun","America/Caracas","America/Catamarca","America/Cayenne","America/Cayman","America/Chicago","America/Chihuahua","America/Ciudad_Juarez","America/Coral_Harbour","America/Cordoba","America/Costa_Rica","America/Creston","America/Cuiaba","America/Curacao","America/Danmarkshavn","America/Dawson","America/Dawson_Creek","America/Denver","America/Detroit","America/Dominica","America/Edmonton","America/Eirunepe","America/El_Salvador","America/Fort_Nelson","America/Fortaleza","America/Glace_Bay","America/Godthab","America/Goose_Bay","America/Grand_Turk","America/Grenada","America/Guadeloupe","America/Guatemala","America/Guayaquil","America/Guyana","America/Halifax","America/Havana","America/Hermosillo","America/Indiana/Knox","America/Indiana/Marengo","America/Indiana/Petersburg","America/Indiana/Tell_City","America/Indiana/Vevay","America/Indiana/Vincennes","America/Indiana/Winamac","America/Indianapolis","America/Inuvik","America/Iqaluit","America/Jamaica","America/Jujuy","America/Juneau","America/Kentucky/Monticello","America/Kralendijk","America/La_Paz","America/Lima","America/Los_Angeles","America/Louisville","America/Lower_Princes","America/Maceio","America/Managua","America/Manaus","America/Marigot","America/Martinique","America/Matamoros","America/Mazatlan","America/Mendoza","America/Menominee","America/Merida","America/Metlakatla","America/Mexico_City","America/Miquelon","America/Moncton","America/Monterrey","America/Montevideo","America/Montserrat","America/Nassau","America/New_York","America/Nome","America/Noronha","America/North_Dakota/Beulah","America/North_Dakota/Center","America/North_Dakota/New_Salem","America/Ojinaga","America/Panama","America/Paramaribo","America/Phoenix","America/Port-au-Prince","America/Port_of_Spain","America/Porto_Velho","America/Puerto_Rico","America/Punta_Arenas","America/Rankin_Inlet","America/Recife","America/Regina","America/Resolute","America/Rio_Branco","America/Santarem","America/Santiago","America/Santo_Domingo","America/Sao_Paulo","America/Scoresbysund","America/Sitka","America/St_Barthelemy","America/St_Johns","America/St_Kitts","America/St_Lucia","America/St_Thomas","America/St_Vincent","America/Swift_Current","America/Tegucigalpa","America/Thule","America/Tijuana","America/Toronto","America/Tortola","America/Vancouver","America/Whitehorse","America/Winnipeg","America/Yakutat","Antarctica/Casey","Antarctica/Davis","Antarctica/DumontDUrville","Antarctica/Macquarie","Antarctica/Mawson","Antarctica/McMurdo","Antarctica/Palmer","Antarctica/Rothera","Antarctica/Syowa","Antarctica/Troll","Antarctica/Vostok","Arctic/Longyearbyen","Asia/Aden","Asia/Almaty","Asia/Amman","Asia/Anadyr","Asia/Aqtau","Asia/Aqtobe","Asia/Ashgabat","Asia/Atyrau","Asia/Baghdad","Asia/Bahrain","Asia/Baku","Asia/Bangkok","Asia/Barnaul","Asia/Beirut","Asia/Bishkek","Asia/Brunei","Asia/Calcutta","Asia/Chita","Asia/Colombo","Asia/Damascus","Asia/Dhaka","Asia/Dili","Asia/Dubai","Asia/Dushanbe","Asia/Famagusta","Asia/Gaza","Asia/Hebron","Asia/Hong_Kong","Asia/Hovd","Asia/Irkutsk","Asia/Jakarta","Asia/Jayapura","Asia/Jerusalem","Asia/Kabul","Asia/Kamchatka","Asia/Karachi","Asia/Katmandu","Asia/Khandyga","Asia/Krasnoyarsk","Asia/Kuala_Lumpur","Asia/Kuching","Asia/Kuwait","Asia/Macau","Asia/Magadan","Asia/Makassar","Asia/Manila","Asia/Muscat","Asia/Nicosia","Asia/Novokuznetsk","Asia/Novosibirsk","Asia/Omsk","Asia/Oral","Asia/Phnom_Penh","Asia/Pontianak","Asia/Pyongyang","Asia/Qatar","Asia/Qostanay","Asia/Qyzylorda","Asia/Rangoon","Asia/Riyadh","Asia/Saigon","Asia/Sakhalin","Asia/Samarkand","Asia/Seoul","Asia/Shanghai","Asia/Singapore","Asia/Srednekolymsk","Asia/Taipei","Asia/Tashkent","Asia/Tbilisi","Asia/Tehran","Asia/Thimphu","Asia/Tokyo","Asia/Tomsk","Asia/Ulaanbaatar","Asia/Urumqi","Asia/Ust-Nera","Asia/Vientiane","Asia/Vladivostok","Asia/Yakutsk","Asia/Yekaterinburg","Asia/Yerevan","Atlantic/Azores","Atlantic/Bermuda","Atlantic/Canary","Atlantic/Cape_Verde","Atlantic/Faeroe","Atlantic/Madeira","Atlantic/Reykjavik","Atlantic/South_Georgia","Atlantic/St_Helena","Atlantic/Stanley","Australia/Adelaide","Australia/Brisbane","Australia/Broken_Hill","Australia/Darwin","Australia/Eucla","Australia/Hobart","Australia/Lindeman","Australia/Lord_Howe","Australia/Melbourne","Australia/Perth","Australia/Sydney","Europe/Amsterdam","Europe/Andorra","Europe/Astrakhan","Europe/Athens","Europe/Belgrade","Europe/Berlin","Europe/Bratislava","Europe/Brussels","Europe/Bucharest","Europe/Budapest","Europe/Busingen","Europe/Chisinau","Europe/Copenhagen","Europe/Dublin","Europe/Gibraltar","Europe/Guernsey","Europe/Helsinki","Europe/Isle_of_Man","Europe/Istanbul","Europe/Jersey","Europe/Kaliningrad","Europe/Kiev","Europe/Kirov","Europe/Lisbon","Europe/Ljubljana","Europe/London","Europe/Luxembourg","Europe/Madrid","Europe/Malta","Europe/Mariehamn","Europe/Minsk","Europe/Monaco","Europe/Moscow","Europe/Oslo","Europe/Paris","Europe/Podgorica","Europe/Prague","Europe/Riga","Europe/Rome","Europe/Samara","Europe/San_Marino","Europe/Sarajevo","Europe/Saratov","Europe/Simferopol","Europe/Skopje","Europe/Sofia","Europe/Stockholm","Europe/Tallinn","Europe/Tirane","Europe/Ulyanovsk","Europe/Vaduz","Europe/Vatican","Europe/Vienna","Europe/Vilnius","Europe/Volgograd","Europe/Warsaw","Europe/Zagreb","Europe/Zurich","Indian/Antananarivo","Indian/Chagos","Indian/Christmas","Indian/Cocos","Indian/Comoro","Indian/Kerguelen","Indian/Mahe","Indian/Maldives","Indian/Mauritius","Indian/Mayotte","Indian/Reunion","Pacific/Apia","Pacific/Auckland","Pacific/Bougainville","Pacific/Chatham","Pacific/Easter","Pacific/Efate","Pacific/Enderbury","Pacific/Fakaofo","Pacific/Fiji","Pacific/Funafuti","Pacific/Galapagos","Pacific/Gambier","Pacific/Guadalcanal","Pacific/Guam","Pacific/Honolulu","Pacific/Kiritimati","Pacific/Kosrae","Pacific/Kwajalein","Pacific/Majuro","Pacific/Marquesas","Pacific/Midway","Pacific/Nauru","Pacific/Niue","Pacific/Norfolk","Pacific/Noumea","Pacific/Pago_Pago","Pacific/Palau","Pacific/Pitcairn","Pacific/Ponape","Pacific/Port_Moresby","Pacific/Rarotonga","Pacific/Saipan","Pacific/Tahiti","Pacific/Tarawa","Pacific/Tongatapu","Pacific/Truk","Pacific/Wake","Pacific/Wallis"];var ii=class extends Hn{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(t.key??"timezone",t.options??rm.map(o=>new Ye(o,o.replace(/_/g," "))),g({label:"Time zone",optionsOnly:!0},t))}};var Lr=class extends z{constructor(n="",e=!0){let t=typeof n=="string"?{value:n,required:e}:n;super(g({key:"username",autocomplete:"username",aria:{"aria-label":"User Name"}},t))}};var Dn=class extends ge{for;calculation;constructor(n){super(k(g({},n),{component:"output"})),this.for=n.for,this.calculation=n.calculation}};var ai=class extends tt{constructor(n="Confirm"){let e=typeof n=="string"?{label:n,type:"submit"}:n;super(k(g({},e),{type:e.type??"submit"}))}};var si=class extends tt{constructor(n="Reset"){let e=typeof n=="string"?{label:n,type:"reset"}:n;super(k(g({},e),{type:"reset"}))}};var Y=class extends tt{constructor(n="Submit"){let e=typeof n=="string"?{type:"submit",label:n}:n;super(k(g({},e),{type:"submit"}))}};var It=class extends Xe{constructor(n={}){super(k(g({},n),{component:"divider"}))}};var Pn=class extends Xe{constructor(n){let e=typeof n=="string"?{value:n}:n;super(k(g({},e),{component:"caption"}))}};var $r=(m=>(m[m.H1=1]="H1",m[m.H2=2]="H2",m[m.H3=3]="H3",m[m.H4=4]="H4",m[m.H5=5]="H5",m[m.H6=6]="H6",m))($r||{}),rt=class extends Xe{level;constructor(n,e){let t=typeof n=="string"?{value:n,level:e}:n,o=t.level||1;super(k(g({className:t.className||"preforms-form-title"},t),{component:"title"})),this.level=o}};var li=class extends Xe{options;constructor(n){let e=Array.isArray(n)?{options:n}:n;super(k(g({className:e.className||"preforms-form-list"},e),{component:"list"})),this.options=e.options}};var Br=class extends Xe{src;alt;width;height;constructor(n){let e=typeof n=="string"?{src:n}:n;super(k(g({className:e.className||"preforms-form-image"},e),{component:"form-image"})),this.src=e.src,this.alt=e.alt,this.width=e.width,this.height=e.height}};var mi=class extends Xe{constructor(n={}){super(k(g({},n),{component:"spacer"}))}};var di=class extends et{component="details"};var On=class extends et{closeBtn;width;height;constructor(n){super(k(g({},n),{component:"dialog"})),this.closeBtn=n.closeBtn??!0,this.width=n.width,this.height=n.height}};var _t=class extends et{constructor(n,e){let t=typeof n=="string"?{label:n,fields:e}:n;if(!t.fields)throw new Error("Missing fields");super(k(g({},t),{component:"fieldset",fields:t.fields}))}};var zr=class extends et{columns;rows;gap;alignControls;constructor(n,e={}){let t=Array.isArray(n)?k(g({},e),{fields:n}):n;super(k(g({},t),{component:"form-grid"})),this.columns=t.columns||"1fr",this.rows=t.rows||"1fr",this.gap=t.gap||"1rem",this.alignControls=t.alignControls??!1}};var Ct=class extends et{gap;position;constructor(n,e={}){let t=Array.isArray(n)?k(g({},e),{fields:n}):n;super(k(g({},t),{component:"form-row"})),this.gap=t.gap??"5px",this.position=t.position??"start"}};var ci=class extends Xe{title;constructor(n={}){let e=typeof n=="string"?{title:n}:n;super(k(g({},e),{component:"error-summary"})),this.title=e.title}};var pi=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),yp=r=>{if(!pi(r))return!1;let n=Object.getPrototypeOf(r);return n===Object.prototype||n===null},Jn=r=>typeof r=="string"&&r.length>0,vp=new Set(["group"]),_p=new Set(["array","checkbox-group"]),Cp=new Set(["wrapper","fieldset","form-row","form-grid","form-actions","details","dialog"]),xp=new Set(["title","caption","divider","spacer","list","link","form-image","error-summary"]);function wp(r,n){return vp.has(r)?"group":_p.has(r)?"array":r==="button"?"button":Cp.has(r)?"wrapper":xp.has(r)?"decorative":Jn(n.key)?"field":void 0}function om(r){return typeof r=="string"||typeof r=="number"?{value:r,label:Io(String(r))}:pi(r)?Array.isArray(r.options)&&!("value"in r)?k(g({},r),{options:r.options.map(om)}):"value"in r&&typeof r.label!="string"?k(g({},r),{label:Io(String(r.value))}):r:r}var Ep={email:"email",tel:"tel"};function ot(r){let n=0,e=t=>{if(!yp(t))return t;let o=g({},t),i=o.component,m=Jn(i)?Do(i):void 0;if(m!==void 0&&(o.component=m),m!==void 0&&!Jn(o.className)&&(o.className=m),m!==void 0&&!Jn(o.kind)){let V=wp(m,o);V&&(o.kind=V)}let b=Jn(o.key)?o.key:void 0;if(Jn(o.id)||(b?o.id=b:m&&(o.id=`${m}-${++n}`)),b&&(Jn(o.name)||(o.name=b),typeof o.label!="string"&&(o.label=Io(b))),m==="input"&&!Jn(o.autocomplete)&&typeof o.type=="string"){let V=Ep[o.type];V&&(o.autocomplete=V)}if(Array.isArray(o.options)&&m!=="list"){let V=o.options.map(om);m==="checkbox-group"&&!Array.isArray(o.fields)?(o.fields=V.filter(pi).filter(oe=>"value"in oe).map(oe=>({component:"checkbox",type:"checkbox",key:String(oe.value),value:oe.value})),delete o.options):o.options=V}return Array.isArray(o.fields)&&(o.fields=o.fields.map(e)),o};return Array.isArray(r)?r.map(e):pi(r)&&Array.isArray(r.fields)?k(g({},r),{fields:r.fields.map(e)}):r}var At=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),Fp=new Set(["button","caption","divider","error-summary","form-actions","form-image","iframe","link","list","output","spacer","title","captcha"]),kp=new Set(["number","rating","range"]),im=new Set(["checkbox","toggle"]),Mp=r=>r==null||typeof r=="string"&&r.trim()===""||Array.isArray(r)&&r.length===0;function am(r){return Array.isArray(r)?r.flatMap(n=>At(n)&&Array.isArray(n.options)?am(n.options):At(n)&&"value"in n?[n.value]:[]):[]}function Tp(r,n){let e=o=>(String(o).split(".")[1]??"").length,t=10**Math.max(e(r),e(n));return Math.round(r*t)%Math.round(n*t)===0}function Sp(r){let n=r.pattern;if(n===void 0)return[];let e=Array.isArray(n)&&!(n.length===2&&typeof n[1]=="string"&&typeof n[0]!="object")?n:[n],t=[];for(let o of e)try{let[i,m]=Array.isArray(o)?o:[At(o)?o.rule:o,At(o)?o.message:void 0];t.push({rule:i instanceof RegExp?i:new RegExp(String(i)),message:typeof m=="string"?m:"Does not match the required format."})}catch{}return t}function sm(r,n){let e=ot(r),t=At(e)?e.fields:e,o=[],i=At(n)?n:{};At(n)||o.push({path:"",code:"type",message:"The values must be an object of field key to value."});let m=(U,Ee)=>U?`${U}.${Ee}`:Ee,b=(U,Ee,ae)=>o.push({path:U,code:Ee,message:ae});function V(U,Ee,ae){let de={},De=new Set,We=wt=>{if(Array.isArray(wt))for(let me of wt){if(!At(me))continue;let Et=String(me.component??""),Fn=typeof me.key=="string"?me.key:void 0;if(Fp.has(Et))continue;if(!Fn){We(me.fields);continue}if(De.add(Fn),me.disabled===!0||me.hidden===!0)continue;let ut=m(ae,Fn),it=Ee[Fn];if(Et==="group"&&Array.isArray(me.fields))de[Fn]=V(me.fields,At(it)?it:{},ut);else if(Et==="array"){let Je=it===void 0?[]:it;if(!Array.isArray(Je)){b(ut,"type","Expected a list of rows.");continue}let Qn=me.minItems,Zn=me.maxItems;typeof Qn=="number"&&Je.length<Qn&&b(ut,"minItems",`At least ${Qn} row(s).`),typeof Zn=="number"&&Je.length>Zn&&b(ut,"maxItems",`At most ${Zn} row(s).`),de[Fn]=Je.map((at,dp)=>V(me.fields,At(at)?at:{},`${ut}[${dp}]`))}else if(Et==="checkbox-group"){if(it!==void 0&&!At(it)){b(ut,"type","Expected an object of option value to true/false.");continue}let Je=it??{},Qn=(Array.isArray(me.fields)?me.fields:[]).flatMap(at=>At(at)&&typeof at.key=="string"?[at.key]:[]),Zn={};for(let at of Qn)Zn[at]=Je[at]===!0||Je[at]==="true";for(let at of Object.keys(Je))Qn.includes(at)||b(m(ut,at),"option",`"${at}" is not one of: ${Qn.join(", ")}.`);de[Fn]=Zn,me.required===!0&&!Object.values(Zn).some(Boolean)&&b(ut,"required","Pick at least one.")}else{let Je=oe(me,Et,it,ut);Je!==void 0&&(de[Fn]=Je)}}};We(U);for(let wt of Object.keys(Ee))De.has(wt)||b(m(ae,wt),"unknown-field",`No field with key "${wt}".`);return de}function oe(U,Ee,ae,de){let De=typeof U.label=="string"?U.label:de;if(Mp(ae))return U.required===!0&&b(de,"required",`${De} is required.`),im.has(Ee)&&ae===void 0?!1:void 0;let We=ae,wt=U.type;if(kp.has(Ee)||wt==="number"||wt==="range"){if(We=typeof ae=="number"?ae:typeof ae=="string"&&ae.trim()!==""?Number(ae):NaN,typeof We!="number"||Number.isNaN(We))return b(de,"type",`${De} must be a number.`);typeof U.min=="number"&&We<U.min&&b(de,"min",`${De} must be at least ${U.min}.`),typeof U.max=="number"&&We>U.max&&b(de,"max",`${De} must be at most ${U.max}.`);let me=U.step;return typeof me=="number"&&me>0&&!Tp(We,me)&&b(de,"step",`${De} must be a multiple of ${me}.`),We}if(im.has(Ee))return ae===!0||ae==="true"?!0:ae===!1||ae==="false"?!1:b(de,"type",`${De} must be true or false.`);if(Array.isArray(U.options)&&(Ee!=="autocomplete"||U.optionsOnly===!0)){let me=am(U.options),Et=it=>me.find(Je=>Je===it||String(Je)===String(it)),Fn=U.multiple===!0||Array.isArray(ae)?Array.isArray(ae)?ae:[ae]:[ae],ut=[];for(let it of Fn){let Je=Et(it);Je===void 0?b(de,"option",`${De}: "${String(it)}" is not one of: ${me.map(String).join(", ")}.`):ut.push(Je)}return U.multiple===!0||Array.isArray(ae)?ut:ut[0]}if(typeof ae=="string"){typeof U.minLength=="number"&&ae.length<U.minLength&&b(de,"minLength",`${De} must be at least ${U.minLength} characters.`),typeof U.maxLength=="number"&&ae.length>U.maxLength&&b(de,"maxLength",`${De} must be at most ${U.maxLength} characters.`);for(let{rule:me,message:Et}of Sp(U))me.test(ae)||b(de,"pattern",typeof U.patternMessage=="string"?U.patternMessage:Et)}return We}let pe=V(t,i,"");return{valid:o.length===0,value:pe,errors:o}}function Vr(r){return So([`form:${Pl(r)}`])}function jr(r){let n="form-field:event:keys",t=(Array.isArray(r.field)?r.field:[r.field]).map(o=>`field:${o}.${r.type}`);return So(t)}var ir=class{static registry=new Map;static register(n,e,t={}){let o=this.registry.get(n);o&&o.loader!==e&&console.warn(`PreformsField '${n}' is already registered. Overwriting.`),this.registry.set(n,g({type:n,loader:e},t))}static resolve(n){return this.registry.get(n)??this.registry.get(Do(n))}static clear(){this.registry.clear()}static list(){return Array.from(this.registry.values())}};function D({component:r,asyncValidators:n,validators:e}){return function(t){ir.register(r,()=>Promise.resolve(t),{asyncValidators:n,validators:e})}}var dt=class r{ariaAttributes;el=p(le);renderer=p(vn);ngOnChanges(){this.ariaAttributes&&Object.entries(this.ariaAttributes).forEach(([n,e])=>{e?this.renderer.setAttribute(this.el.nativeElement,n,String(e)):this.renderer.removeAttribute(this.el.nativeElement,n)})}static \u0275fac=function(e){return new(e||r)};static \u0275dir=W({type:r,selectors:[["","preformsAria",""]],inputs:{ariaAttributes:[0,"preformsAria","ariaAttributes"]},features:[er]})};var fe=class r{field;el=p(le);ngAfterViewInit(){this.sync()}ngDoCheck(){this.sync()}mark(n){this.field&&(this.field.focused=n)}sync(){let n=this.field?.focused;if(n===void 0)return;let e=this.el.nativeElement,t=e.contains(e.ownerDocument.activeElement);n&&!t?e.focus():!n&&t&&e.ownerDocument.activeElement.blur()}static \u0275fac=function(e){return new(e||r)};static \u0275dir=W({type:r,selectors:[["","preformsFocused",""]],hostBindings:function(e,t){e&1&&v("focusin",function(){return t.mark(!0)})("focusout",function(){return t.mark(!1)})},inputs:{field:[0,"preformsFocused","field"]}})};var ui=new se("PREFORMS_LAZY_FIELDS");var Hr=new se("PREFORMS_ICON_VIEW");var fi=new se("PREFORMS_FIELD_ACTIONS",{providedIn:"root",factory:()=>({})});var lm=new se("PREFORMS_FORM_TRANSLATION");var Jr=class r{cache=new Map;pending=new Map;lazy=p(ui,{optional:!0});constructor(){this.lazy?.forEach(o=>{var i=o,{loader:n,type:e}=i,t=vo(i,["loader","type"]);ir.register(e,n,t)})}resolve(n){let e=this.cache.get(n);if(e)return Promise.resolve(e);let t=this.pending.get(n);return t||(t=this.load(n).finally(()=>this.pending.delete(n)),this.pending.set(n,t)),t}async load(n){let e=ir.resolve(n);if(!e)return{type:n,component:null};let t;try{t=await e.loader()}catch(i){return console.warn(`Failed to load lazy field: ${n}`,i),{type:n,component:null}}let o={component:t,type:n,validators:e.validators??[],asyncValidators:e.asyncValidators??[]};return this.cache.set(n,o),o}static \u0275fac=function(e){return new(e||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})};var gi=class r{field;control;events=new I;ref;destroyed=!1;vcr=p(bt);loaderService=p(Jr);pendingTasks=p(Us);async ngOnInit(){let n=this.pendingTasks.add();try{await this.render()}finally{n()}}async render(){let{component:n,asyncValidators:e,validators:t}=await this.loaderService.resolve(this.field.component);if(!this.destroyed){if(!n)throw new Error(`Unknown field type: ${this.field.component}`);e&&this.control.addAsyncValidators(e),t&&this.control.addValidators(t),this.ref=this.vcr.createComponent(n),this.ref.instance.field=this.field,this.ref.instance.control=this.control}}ngOnDestroy(){this.destroyed=!0,this.ref?.destroy()}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-field"]],inputs:{field:"field",control:"control"},outputs:{events:"events"},decls:0,vars:0,template:function(e,t){},encapsulation:2})};function Ka(r,n){if(Object.is(r,n))return!0;if(typeof r!="object"||typeof n!="object"||r===null||n===null)return!1;if(r instanceof Date||n instanceof Date)return r instanceof Date&&n instanceof Date&&r.getTime()===n.getTime();if(Array.isArray(r)!==Array.isArray(n))return!1;let e=Object.keys(r);return e.length!==Object.keys(n).length?!1:e.every(t=>Object.prototype.hasOwnProperty.call(n,t)&&Ka(r[t],n[t]))}function Ip(r,n){if(r&1&&(a(0,"div",1),E(1,"preforms-field",2),l()),r&2){let e=n.$implicit,t=f();N(t.className),ie("preforms-row-item",t.rowLayout)("preforms-aligned-cell",t.alignControls),c("hidden",e.hidden),M("data-preforms-field",t.rowLayout?e.id:null)("data-preforms-row-size",t.rowLayout?t.rowSize(e):null),s(),c("field",e)("control",t.getControl(e))}}var ve=class r{className="";rowLayout=!1;alignControls=!1;fields=[];control;get columns(){return this.fields.filter(n=>!n.hidden).map(n=>{switch(this.rowSize(n)){case"compact":return"auto";case"select":return"minmax(0, var(--preforms-row-select-width, 11rem))";default:return"minmax(0, 1fr)"}}).join(" ")}rowSize(n){return n.kind==="button"||["button","checkbox","toggle"].includes(n.component)?"compact":n.component==="select"?"select":"grow"}getControl(n){if(n.kind==="button")return this.control;if("key"in n&&n.key){let e=this.control.get(n.key);if(!e)throw new Error(`Missing control for key: ${n.key}. Every keyed field needs a control in the form group. Buttons don't take one; use \`name\` or \`id\` for a button's identity.`);return e}return this.control}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-field-group"]],hostVars:6,hostBindings:function(e,t){e&2&&(Ge("grid-template-columns",t.rowLayout&&t.alignControls?t.columns:null),ie("preforms-row-layout",t.rowLayout)("preforms-row-aligned",t.alignControls))},inputs:{className:"className",rowLayout:"rowLayout",alignControls:"alignControls",fields:"fields",control:"control"},decls:2,vars:0,consts:[[3,"hidden","class","preforms-row-item","preforms-aligned-cell"],[3,"hidden"],[3,"field","control"]],template:function(e,t){e&1&&P(0,Ip,2,11,"div",0,Fe),e&2&&O(t.fields)},dependencies:[q,gi],styles:[`preforms-field-group>div[hidden]{display:none}preforms-field-group.preforms-row-layout{min-width:0;flex-wrap:wrap}preforms-field-group.preforms-row-layout>.preforms-row-item{flex:var(--preforms-row-field-flex, 1 1 0);min-width:0;max-width:100%;overflow-wrap:anywhere}preforms-field-group.preforms-row-layout>[data-preforms-row-size=select]{flex:var(--preforms-row-select-flex, 0 1 11rem)}preforms-field-group.preforms-row-layout>[data-preforms-row-size=compact]{flex:none}preforms-field-group.preforms-row-layout>.preforms-row-item>*{display:block;min-width:0;max-width:100%}preforms-field-group.preforms-row-aligned{display:grid;align-items:start}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell:not([hidden]){display:grid;grid-row:span 5;grid-template-rows:subgrid;align-items:start}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>preforms-field,preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>*:has(>preforms-form-field),preforms-field-group.preforms-row-aligned preforms-form-field{display:contents}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>*:not(preforms-field,preforms-dialog,preforms-mat-dialog):not(:has(>preforms-form-field)){display:block;grid-row:3}preforms-field-group.preforms-row-aligned .preforms-form-field{display:grid;grid-row:1 / span 5;grid-template-rows:subgrid;align-self:stretch}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-form-field-label{grid-row:1}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-description{grid-row:2}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-form-field-row{grid-row:3}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-hint{grid-row:4}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-live{grid-row:5}preforms-field-group.preforms-row-layout .preforms-form-field,preforms-field-group.preforms-row-layout mat-form-field{width:100%;min-width:0;max-width:100%;box-sizing:border-box}preforms-field-group.preforms-row-layout .preforms-form-field-row{display:flex;min-width:0}preforms-field-group.preforms-row-layout .preforms-form-field-row>input,preforms-field-group.preforms-row-layout .preforms-form-field-row>select,preforms-field-group.preforms-row-layout .preforms-form-field-row>textarea{flex:1 1 0;width:100%;min-width:0;max-width:100%;box-sizing:border-box}
`],encapsulation:2})};var xe=class extends Error{constructor(n){super(n),this.name="ExpressionError"}},mm=2e3,Ap=50,Dp=2e4,Pp=1e5,um=new Set(["__proto__","constructor","prototype"]),Op=new Set(["at","charAt","endsWith","includes","indexOf","localeCompare","replace","replaceAll","slice","split","startsWith","substring","toLowerCase","toString","toUpperCase","trim","trimEnd","trimStart"]),Rp=new Set(["toFixed","toLocaleString","toPrecision","toString"]),Np=new Set(["toString"]),Lp=new Set(["at","every","filter","find","findIndex","includes","indexOf","join","map","reduce","reduceRight","slice","some"]),Qa=new WeakSet;function Dt(r){return Qa.add(r),r}var $p=["abs","ceil","floor","max","min","pow","round","sign","sqrt","trunc"],vi=Object.create(null);for(let r of $p)vi[r]=Dt(Math[r]);vi.PI=Math.PI;vi.E=Math.E;var Bp=Dt(Object.assign(r=>Number(r),{isFinite:Dt(Number.isFinite),isInteger:Dt(Number.isInteger),isNaN:Dt(Number.isNaN)})),dm=Object.assign(Object.create(null),{Math:Object.freeze(vi),Number:Bp,String:Dt(r=>String(r)),Boolean:Dt(r=>!!r),parseInt:Dt((r,n)=>parseInt(String(r),n)),parseFloat:Dt(r=>parseFloat(String(r))),isNaN:Dt(r=>Number.isNaN(Number(r))),Array:Object.freeze({isArray:Dt(Array.isArray)}),NaN:NaN,Infinity:1/0}),zp=["===","!==","**","=>","==","!=","<=",">=","&&","||","??","?.","++","--","+=","-=","*=","/=","+","-","*","/","%","<",">","!","?",":",".",",","(",")","[","]","="],Vp={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"};function jp(r){let n=[],e=0;for(;e<r.length;){let t=r[e];if(/\s/.test(t)){e++;continue}if(/[0-9]/.test(t)||t==="."&&/[0-9]/.test(r[e+1]??"")){let i=/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(r.slice(e));n.push({type:"num",value:Number(i[0])}),e+=i[0].length;continue}if(t==='"'||t==="'"){let i="",m=e+1;for(;;){if(m>=r.length)throw new xe("Unterminated string");let b=r[m];if(b===t)break;if(b==="\\"){if(m++,m>=r.length)throw new xe("Unterminated string");i+=Vp[r[m]]??r[m]}else i+=b;m++}n.push({type:"str",value:i}),e=m+1;continue}if(/[A-Za-z_$]/.test(t)){let i=/^[A-Za-z_$][\w$]*/.exec(r.slice(e));n.push({type:"id",value:i[0]}),e+=i[0].length;continue}let o=zp.find(i=>r.startsWith(i,e));if(o&&!(o==="?."&&/[0-9]/.test(r[e+2]??""))){n.push({type:"op",value:o}),e+=o.length;continue}if(t==="?"){n.push({type:"op",value:"?"}),e++;continue}throw new xe(`Unexpected character '${t}' at position ${e}`)}return n.push({type:"eof"}),n}var Hp={"??":1,"||":2,"&&":3,"==":4,"!=":4,"===":4,"!==":4,"<":5,">":5,"<=":5,">=":5,"+":6,"-":6,"*":7,"/":7,"%":7,"**":8},Jp=new Set(["=","+=","-=","*=","/="]),Ya=class{constructor(n){this.tokens=n}pos=0;depth=0;parse(){let n=this.assign();if(this.peek().type!=="eof")throw new xe(`Unexpected token ${bi(this.peek())}`);return n}peek(n=0){return this.tokens[Math.min(this.pos+n,this.tokens.length-1)]}isOp(n,e=0){let t=this.peek(e);return t.type==="op"&&t.value===n}eat(n){return this.isOp(n)?(this.pos++,!0):!1}expect(n){if(!this.eat(n))throw new xe(`Expected '${n}' but found ${bi(this.peek())}`)}nested(n){if(++this.depth>Ap)throw new xe("Expression is nested too deeply");try{return n()}finally{this.depth--}}arrowParams(){let n=this.peek();if(n.type==="id"&&this.isOp("=>",1))return[n.value];if(!this.isOp("("))return null;let e=[],t=1;for(;;){let o=this.peek(t);if(o.type==="op"&&o.value===")")break;if(o.type!=="id")return null;if(e.push(o.value),t++,this.isOp(",",t))t++;else if(!this.isOp(")",t))return null}return this.isOp("=>",t+1)?e:null}assign(){return this.nested(()=>{let n=this.arrowParams();if(n){for(;!this.isOp("=>");)this.pos++;return this.pos++,{t:"arrow",params:n,body:this.assign()}}let e=this.ternary(),t=this.peek();return t.type==="op"&&Jp.has(t.value)?(this.pos++,{t:"assign",op:t.value,target:e,value:this.assign()}):e})}ternary(){let n=this.binary(0);if(!this.eat("?"))return n;let e=this.assign();this.expect(":");let t=this.assign();return{t:"cond",test:n,a:e,b:t}}binary(n){let e=this.unary();for(;;){let t=this.peek();if(t.type!=="op")return e;let o=Hp[t.value];if(o===void 0||o<=n)return e;this.pos++;let i=this.binary(t.value==="**"?o-1:o);e={t:"bin",op:t.value,l:e,r:i}}}unary(){return this.nested(()=>{let n=this.peek();return n.type==="op"&&(n.value==="!"||n.value==="-"||n.value==="+")?(this.pos++,{t:"unary",op:n.value,arg:this.unary()}):n.type==="id"&&n.value==="typeof"?(this.pos++,{t:"unary",op:"typeof",arg:this.unary()}):n.type==="op"&&(n.value==="++"||n.value==="--")?(this.pos++,{t:"update",op:n.value,prefix:!0,target:this.unary()}):this.postfix()})}postfix(){let n=this.primary(),e=!1;for(;;)if(this.eat("."))n={t:"member",obj:n,key:this.propertyName(),optional:!1};else if(this.eat("?."))if(e=!0,this.eat("[")){let t=this.assign();this.expect("]"),n={t:"member",obj:n,key:t,optional:!0}}else this.eat("(")?n={t:"call",callee:n,args:this.args(),optional:!0}:n={t:"member",obj:n,key:this.propertyName(),optional:!0};else if(this.eat("[")){let t=this.assign();this.expect("]"),n={t:"member",obj:n,key:t,optional:!1}}else if(this.eat("("))n={t:"call",callee:n,args:this.args(),optional:!1};else if(this.isOp("++")||this.isOp("--")){let t=this.peek().value;this.pos++,n={t:"update",op:t,prefix:!1,target:n}}else break;return e?{t:"chain",e:n}:n}propertyName(){let n=this.peek();if(n.type!=="id")throw new xe(`Expected a property name but found ${bi(n)}`);return this.pos++,{t:"lit",v:n.value}}args(){let n=[];if(this.eat(")"))return n;do n.push(this.assign());while(this.eat(","));return this.expect(")"),n}primary(){let n=this.peek();switch(this.pos++,n.type){case"num":case"str":return{t:"lit",v:n.value};case"id":return n.value==="true"?{t:"lit",v:!0}:n.value==="false"?{t:"lit",v:!1}:n.value==="null"?{t:"lit",v:null}:n.value==="undefined"?{t:"lit",v:void 0}:{t:"id",name:n.value};case"op":if(n.value==="("){let e=this.assign();return this.expect(")"),e}if(n.value==="["){let e=[];if(!this.eat("]")){do e.push(this.assign());while(this.eat(","));this.expect("]")}return{t:"arr",items:e}}}throw new xe(`Unexpected token ${bi(n)}`)}};function bi(r){return r.type==="eof"?"end of expression":`'${String(r.value)}'`}var hi=Symbol("short-circuit");function fm(r){if(typeof r=="number")return r;let n=String(r);if(um.has(n))throw new xe(`Access to '${n}' is not allowed`);return n}function gm(r){return typeof r=="string"?Op:typeof r=="number"?Rp:typeof r=="boolean"?Np:Array.isArray(r)?Lp:null}function cm(r,n){if(r==null)throw new xe(`Cannot read '${String(n)}' of ${r===null?"null":"undefined"}`);let e=fm(n),t=r[e];if(typeof t=="function"&&!(Qa.has(t)||gm(r)?.has(String(e))))throw new xe(`'${String(e)}' is not a function you can use`);return t}function pm(r,n,e){for(let t=n;t;t=t.parent)if(r in t.vars)return t.vars[r];if(!um.has(r)&&Object.prototype.hasOwnProperty.call(e.root,r))return e.root[r];if(r in dm)return dm[r];throw new xe(`Unknown name '${r}'`)}function bm(r,n,e){switch(r){case"+":{let t=n+e;if(typeof t=="string"&&t.length>Pp)throw new xe("String is too long");return t}case"-":return n-e;case"*":return n*e;case"/":return n/e;case"%":return n%e;case"**":return n**e;case"<":return n<e;case">":return n>e;case"<=":return n<=e;case">=":return n>=e;case"==":return n==e;case"!=":return n!=e;case"===":return n===e;case"!==":return n!==e}throw new xe(`Unknown operator '${r}'`)}function ye(r,n,e){if(++e.steps>Dp)throw new xe("Expression is too expensive to evaluate");switch(r.t){case"lit":return r.v;case"id":return pm(r.name,n,e);case"arr":return r.items.map(t=>ye(t,n,e));case"chain":try{return ye(r.e,n,e)}catch(t){if(t===hi)return;throw t}case"member":{let t=ye(r.obj,n,e);if(r.optional&&t==null)throw hi;return cm(t,ye(r.key,n,e))}case"call":{let t,o;if(r.callee.t==="member"){if(o=ye(r.callee.obj,n,e),r.callee.optional&&o==null)throw hi;t=cm(o,ye(r.callee.key,n,e))}else t=ye(r.callee,n,e);if(r.optional&&t==null)throw hi;if(typeof t!="function")throw new xe("Not a function");if(!Qa.has(t)&&!gm(o))throw new xe("This function cannot be called");let i=r.args.map(m=>ye(m,n,e));return t.apply(o,i)}case"unary":{if(r.op==="typeof"&&r.arg.t==="id")try{return typeof pm(r.arg.name,n,e)}catch{return"undefined"}let t=ye(r.arg,n,e);switch(r.op){case"!":return!t;case"-":return-t;case"+":return+t;default:return typeof t}}case"bin":{if(r.op==="&&"){let t=ye(r.l,n,e);return t&&ye(r.r,n,e)}if(r.op==="||"){let t=ye(r.l,n,e);return t||ye(r.r,n,e)}return r.op==="??"?ye(r.l,n,e)??ye(r.r,n,e):bm(r.op,ye(r.l,n,e),ye(r.r,n,e))}case"cond":return ye(r.test,n,e)?ye(r.a,n,e):ye(r.b,n,e);case"arrow":return Dt((...o)=>{let i=Object.create(null);return r.params.forEach((m,b)=>i[m]=o[b]),ye(r.body,{vars:i,parent:n},e)});case"assign":case"update":return qp(r,n,e)}}function qp(r,n,e){if(!e.allowAssignment)throw new xe("Assignment is not allowed in this expression");if(r.target.t!=="member")throw new xe("Only properties can be assigned");let t=ye(r.target.obj,n,e);if(t===null||typeof t!="object")throw new xe("Cannot assign to a property of a non-object");let o=fm(ye(r.target.key,n,e));if(r.t==="update"){let b=Number(t[o]),V=r.op==="++"?b+1:b-1;return t[o]=V,r.prefix?V:b}let i=ye(r.value,n,e),m=r.op==="="?i:bm(r.op[0],t[o],i);return t[o]=m,m}var Gp=500,yi=new Map;function Up(r){let n=yi.get(r);if(n)return n;if(r.length>mm)throw new xe(`Expression is longer than ${mm} characters`);let e=new Ya(jp(r)).parse();return yi.size>=Gp&&yi.clear(),yi.set(r,e),e}function _i(r,n,e={}){let t={root:n,allowAssignment:e.allowAssignment??!1,steps:0};return ye(Up(r),null,t)}function Za(r,n,e,t){let o=new Proxy(r,{set(i,m,b){return m==="value"&&(e.setValue(b,{emitEvent:!1}),e.markAllAsTouched(),e.updateValueAndValidity()),i[m]=b,!0},get(i,m){return m==="value"?e.value:i[m]}});return _i(t,{field:o,icon:n},{allowAssignment:!0})}var Ci=class r{customActions=p(fi,{optional:!0});execute(n,e){if(this.customActions&&this.customActions[n]){this.customActions[n](e);return}switch(n){case"clear":e.control.setValue(null);break;case"copy":navigator.clipboard.writeText(e.control.value??"");break;case"togglePassword":e.field.type=e.field.type==="password"?"text":"password";break;default:console.warn(`Unknown action: ${n}`);break}}static \u0275fac=function(e){return new(e||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})};var xi=class{#e=p(Mr,{optional:!0});destroyRef=p(qe);get __eventService(){if(!this.#e)throw new Error(`

        [FormHost Error] PreformsEventService not found!

        This usually happens if you did NOT add:
        providers: [PreformsEventService]
        to this component or any parent component.
        
        Quick Fix:
          1. Add 'providers: [PreformsEventService]' to this component, or
          2. Make sure a parent component provides PreformsEventService.

        Without PreformsEventService, @FormEvent and @FieldEvent decorators and form events will NOT work.
          `);return this.#e}constructor(){this.__eventService.bindDecoratedHandlers(this,this.destroyRef)}};var Kp=()=>[_r],Yp=r=>["preforms-array",r],hm=(r,n)=>({i:r,formGroup:n});function Qp(r,n){if(r&1&&(a(0,"p",3),d(1),l()),r&2){let e=f();s(),h(e.field.label)}}function Zp(r,n){if(r&1&&(a(0,"p",4),d(1),l()),r&2){let e=f();s(),h(e.field.description)}}function Xp(r,n){if(r&1){let e=G();a(0,"button",9),v("click",function(){j(e);let o=f();return H(o.add())}),d(1," + Add Item "),l()}if(r&2){let e=f();c("disabled",e.addBtnDisabled)}}function eu(r,n){if(r&1){let e=G();a(0,"button",19),v("click",function(){j(e);let o=f().i,i=f();return H(i.remove(o))}),d(1," \u2715 "),l()}if(r&2){let e=f().i,t=f();c("disabled",t.removeBtnDisabled),M("aria-label","Remove item "+(e+1))}}function tu(r,n){if(r&1){let e=G();a(0,"div",10)(1,"div",11)(2,"button",12),v("click",function(){let o=j(e).i,i=f();return H(i.move(o,o-1))}),Ba(),a(3,"svg",13),E(4,"path",14),l()(),za(),a(5,"button",15),v("click",function(){let o=j(e).i,i=f();return H(i.move(o,o+1))}),Ba(),a(6,"svg",13),E(7,"path",16),l()()(),za(),E(8,"preforms-field-group",17),x(9,eu,2,2,"button",18),l()}if(r&2){let e=n.i,t=n.formGroup,o=f();c("formGroupName",e),s(2),c("disabled",!o.canMove(e,-1)),M("aria-label","Move item "+(e+1)+" up"),s(3),c("disabled",!o.canMove(e,1)),M("aria-label","Move item "+(e+1)+" down"),s(3),c("fields",o.fields(e))("control",t),s(),w(o.field.removeButton?9:-1)}}function nu(r,n){r&1&&Ve(0)}function ru(r,n){if(r&1&&Pe(0,nu,1,0,"ng-container",20),r&2){let e=f(2),t=e.$implicit,o=e.$index;f();let i=Be(8);c("ngTemplateOutlet",i)("ngTemplateOutletContext",no(2,hm,o,t))}}function ou(r,n){if(r&1&&E(0,"div",21),r&2){let e=f(3);Ge("min-height",e.rowHeight,"px")}}function iu(r,n){if(r&1&&(br(0,ru,1,5)(1,ou,1,2),rl(2,0,Kp,null,1),il(0,-1)),r&2){let e=f(2);s(2),ol(e.showAllRows())}}function au(r,n){r&1&&Ve(0)}function su(r,n){if(r&1&&Pe(0,au,1,0,"ng-container",20),r&2){let e=f(),t=e.$implicit,o=e.$index;f();let i=Be(8);c("ngTemplateOutlet",i)("ngTemplateOutletContext",no(2,hm,o,t))}}function lu(r,n){if(r&1&&x(0,iu,4,1)(1,su,1,5,"ng-container"),r&2){let e=n.$index,t=f();w(t.isDeferred(e)?0:1)}}function Xa(r,n,e){r.splice(e,0,...r.splice(n,1))}var Pt=class extends A{factoryService=p($o);stateService=p(Lo);formService=p(je);cd=p(ht);unregisterRows;rows=[];get deferFrom(){return this.field.deferRowsAfter}isDeferred(n){return this.deferFrom!==void 0&&n>=this.deferFrom}showAllRows(){return this.formService.submitted()&&this.array.invalid}rowHeight=56;get group(){return this.control.parent}get array(){return this.control}get addBtnDisabled(){return this.array.disabled?!0:this.field.maxItems===void 0?!1:this.array.length>=this.field.maxItems}get removeBtnDisabled(){return this.array.disabled?!0:this.field.minItems===void 0?!1:this.array.length<=this.field.minItems}ngOnInit(){this.field.value=Array.isArray(this.field.value)?this.field.value:[],this.field.value.forEach(o=>this.add(o));let n=Math.min(this.field.defaultRows??this.field.minItems??0,this.field.maxItems??1/0);for(;this.rows.length<n;)this.add();this.array.patchValue(this.field.value);let{pending:e,unregister:t}=this.formService.registerRows(this.array,o=>this.syncRows(o));this.unregisterRows=t,e&&this.syncRows(e),this.formService.rowsSeeded(this.array)}syncRows(n){for(;this.rows.length>n.length;)this.remove(this.rows.length-1,!1);for(;this.rows.length<n.length;)this.add(n[this.rows.length],!1);this.array.patchValue(n),this.cd.markForCheck()}ngOnDestroy(){this.unregisterRows?.(),this.rows.forEach(n=>this.unregister(n))}add(n,e=!0){if(!this.field.fields)throw new Error("Missing template configuration");let t=this.rows.length,o=Vo(this.field.fields,t,n),{group:i,registrations:m}=this.factoryService.buildRow(o);this.array.disabled&&i.disable({emitEvent:!1}),this.rows.push({fields:o,registrations:m,index:t}),this.array.push(i),this.array.markAsTouched(),e&&this.emit("input")}remove(n,e=!0){this.array.removeAt(n);let[t]=this.rows.splice(n,1);t&&this.unregister(t),this.syncIndices(),e&&this.emit("input")}fields(n){return this.rows[n]?.fields??[]}canMove(n,e){if(this.array.disabled)return!1;let t=n+e;return t>=0&&t<this.array.length}move(n,e){n!==e&&(Xa(this.array.controls,n,e),Xa(this.array.value,n,e),Xa(this.rows,n,e),this.syncIndices(),this.emit("input"))}syncIndices(){let n=this.rows.filter((e,t)=>e.index!==t);n.length&&(n.forEach(e=>this.unregister(e)),n.forEach(e=>{let t=this.rows.indexOf(e);Wa(this.field.fields,e.fields,e.index,t),e.index=t,e.registrations.forEach(({field:o,control:i})=>this.stateService.set(o,i))}))}unregister(n){n.registrations.forEach(({field:e})=>this.stateService.unregister(e))}};_(Pt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Pt)))(t||Pt)}})()),_(Pt,"\u0275cmp",u({type:Pt,selectors:[["preforms-array"]],features:[C],decls:15,vars:11,consts:[["rowTpl",""],[1,"preforms-array-container",3,"formGroup"],[1,"preforms-array-header"],[1,"preforms-array-label"],[1,"preforms-array-description"],["type","button",1,"preforms-array-add",3,"disabled"],[3,"formArrayName"],[1,"preforms-field-hint"],[1,"preforms-field-error"],["type","button",1,"preforms-array-add",3,"click","disabled"],[1,"preforms-array-item",3,"formGroupName"],[1,"preforms-array-move"],["type","button",1,"preforms-array-move-up",3,"click","disabled"],["viewBox","0 0 16 16","width","14","height","14","aria-hidden","true"],["d","M3.5 10 8 5.5 12.5 10","fill","none","stroke","currentColor","stroke-width","1.5","stroke-linecap","round","stroke-linejoin","round"],["type","button",1,"preforms-array-move-down",3,"click","disabled"],["d","M3.5 6 8 10.5 12.5 6","fill","none","stroke","currentColor","stroke-width","1.5","stroke-linecap","round","stroke-linejoin","round"],[1,"preforms-array-group",3,"fields","control"],["type","button",1,"preforms-array-remove",3,"disabled"],["type","button",1,"preforms-array-remove",3,"click","disabled"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"preforms-array-item","preforms-array-item-pending"]],template:function(e,t){e&1&&(a(0,"section",1)(1,"header",2)(2,"div"),x(3,Qp,2,1,"p",3),x(4,Zp,2,1,"p",4),l(),x(5,Xp,2,1,"button",5),l(),a(6,"div",6),Pe(7,tu,10,8,"ng-template",null,0,rr),P(9,lu,2,1,null,null,Fe),a(11,"div",7),d(12),l(),a(13,"div",8),d(14),l()()()),e&2&&(c("formGroup",t.group),s(3),w(t.field.label?3:-1),s(),w(t.field.description?4:-1),s(),w(t.field.addButton?5:-1),s(),N(X(9,Yp,t.field.className)),c("formArrayName",t.field.key),s(3),O(t.array.controls),s(3),h(t.field.hint),s(2),h(t.error))},dependencies:[xr,_r,q,Ro,No,jl,Hl,ve],styles:[".preforms-array-label[_ngcontent-%COMP%]{margin:var(--preforms-gap, 1rem) 0;display:block}.preforms-array-item[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--preforms-gap, 1rem);min-width:0;padding:var(--preforms-array-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}.preforms-array-group[_ngcontent-%COMP%]{flex:1 1 0;min-width:0}.preforms-array-header[_ngcontent-%COMP%]{display:flex;gap:var(--preforms-gap, 1rem);align-items:center}.preforms-array-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-array-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}.preforms-array-move[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;margin-inline-end:.5rem}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:grid;place-items:center;width:1.75rem;height:1.5rem;padding:0;border:1px solid transparent;border-radius:var(--preforms-radius, .5rem);background:transparent;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));cursor:pointer}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled){border-color:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));color:inherit}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:1px;color:inherit}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.3;cursor:default}"]})),Pt=S([D({component:"array"})],Pt);var Ot=class extends A{};_(Ot,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Ot)))(t||Ot)}})()),_(Ot,"\u0275cmp",u({type:Ot,selectors:[["preforms-form-grid"]],features:[C],decls:1,vars:13,consts:[[1,"preforms-form-grid",3,"alignControls","fields","control"]],template:function(e,t){e&1&&E(0,"preforms-field-group",0),e&2&&(Ge("display","grid")("grid-template-columns",t.field.columns)("grid-template-rows",t.field.alignControls?null:t.field.rows)("gap",t.field.alignControls?null:t.field.gap)("column-gap",t.field.alignControls?t.field.gap:null),c("alignControls",t.field.alignControls)("fields",t.field.fields)("control",t.control))},dependencies:[q,ve],encapsulation:2})),Ot=S([D({component:"form-grid"})],Ot);var Rt=class extends A{};_(Rt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Rt)))(t||Rt)}})()),_(Rt,"\u0275cmp",u({type:Rt,selectors:[["preforms-group"]],features:[C],decls:1,vars:2,consts:[[3,"fields","control"]],template:function(e,t){e&1&&E(0,"preforms-field-group",0),e&2&&c("fields",t.field.fields)("control",t.control)},dependencies:[q,ve],encapsulation:2})),Rt=S([D({component:"group"})],Rt);var mu=r=>[r,"preforms-form-actions"],Nt=class extends A{};_(Nt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Nt)))(t||Nt)}})()),_(Nt,"\u0275cmp",u({type:Nt,selectors:[["preforms-form-actions"]],features:[C],decls:1,vars:10,consts:[["role","group",3,"control","fields","rowLayout"]],template:function(e,t){e&1&&E(0,"preforms-field-group",0),e&2&&(Tn(t.field.style),N(X(8,mu,t.field.className)),c("control",t.control)("fields",t.field.fields)("rowLayout",!0),M("aria-label",t.field.label||null))},dependencies:[q,ve],styles:["preforms-field-group.preforms-form-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--preforms-form-actions-gap, 20px)}"]})),Nt=S([D({component:"form-actions"})],Nt);var du=r=>[r,"preforms-form-row"],Lt=class extends A{};_(Lt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Lt)))(t||Lt)}})()),_(Lt,"\u0275cmp",u({type:Lt,selectors:[["preforms-form-row"]],features:[C],decls:1,vars:14,consts:[[3,"control","fields","rowLayout","alignControls"]],template:function(e,t){e&1&&E(0,"preforms-field-group",0),e&2&&(Tn(t.field.style),N(X(12,du,t.field.className)),Ge("column-gap",t.field.gap)("justify-content",t.field.position),c("control",t.control)("fields",t.field.fields)("rowLayout",!0)("alignControls",!0))},dependencies:[q,ve],encapsulation:2})),Lt=S([D({component:"form-row"})],Lt);var cu=r=>[r,"preforms-wrapper"],$t=class extends A{};_($t,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F($t)))(t||$t)}})()),_($t,"\u0275cmp",u({type:$t,selectors:[["preforms-wrapper"]],features:[C],decls:1,vars:6,consts:[[3,"control","fields"]],template:function(e,t){e&1&&E(0,"preforms-field-group",0),e&2&&(N(X(4,cu,t.field.className)),c("control",t.control)("fields",t.field.fields))},dependencies:[q,ve],encapsulation:2})),$t=S([D({component:"wrapper"})],$t);var ym=[Lt,Nt,Ot,Rt,Pt,$t];var pu=["native"],wi=class r extends A{native;lifetime=p(qe);ngOnInit(){this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(()=>{!this.chosen.length&&this.native&&(this.native.nativeElement.value="")})}get chosen(){let n=this.control.value;return Array.isArray(n)?n:n?[n]:[]}choose(n){let e=Array.from(n??[]);this.control.setValue(this.field.multiple?e:e[0]??null),this.control.markAsDirty(),this.control.markAsTouched()}clear(){this.control.setValue(this.field.multiple?[]:null),this.control.markAsDirty()}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-file-base"]],viewQuery:function(e,t){if(e&1&&Oe(pu,5),e&2){let o;Q(o=Z())&&(t.native=o.first)}},features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var Ei=class r extends A{country=$("");national=$("");lifetime=p(qe);composed;get countries(){let n=this.field.countries;return n?Ao.filter(e=>n.includes(e.code)):Ao}ngOnInit(){this.country.set(this.field.defaultCountry??this.field.countries?.[0]??"US"),this.read(this.control.value),this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(n=>{n!==this.composed&&this.read(n)})}pick(n){this.country.set(n),this.write()}type(n){this.national.set(n),this.write()}read(n){let{country:e,national:t}=Sl(n??"",this.country(),this.field.countries);this.country.set(e??this.country()),this.national.set(t),this.composed=void 0}write(){let n=Ao.find(e=>e.code===this.country())?.dial??"";this.composed=Tl(n,this.national()),this.control.setValue(this.composed),this.control.markAsDirty()}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-phone-base"]],features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var Fi=class r extends A{value=$(null);lifetime=p(qe);get stars(){return Array.from({length:this.field.max??5},(n,e)=>e+1)}ngOnInit(){this.value.set(this.control.value),this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(n=>this.value.set(n))}pick(n){this.isReadonly||(this.control.setValue(this.control.value===n?null:n),this.control.markAsDirty())}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-rating-base"]],features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var ki=class r extends A{shown=$("");symbol={symbol:"",before:!0};lifetime=p(qe);focused=!1;composed;ngOnInit(){this.symbol=Dl(this.field.currency,this.field.locale),this.show(this.control.value),this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(n=>{n!==this.composed&&this.show(n),this.composed=void 0})}type(n){this.shown.set(n),this.composed=Il(n,this.field.locale),this.control.setValue(this.composed),this.control.markAsDirty()}focus(){this.focused=!0,this.shown.set(qa(this.control.value??"",this.field.locale))}blur(){this.focused=!1,this.control.errors?.money||this.show(this.control.value)}show(n){let e=n??"";this.shown.set(this.focused?qa(e,this.field.locale):Al(e,this.field.currency,this.field.locale))}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-money-base"]],features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var uu=["box"],Mi=class r extends A{chars=$([]);boxes;lifetime=p(qe);composed;ngOnInit(){this.read(this.control.value),this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(n=>{n!==this.composed&&this.read(n),this.composed=void 0})}type(n,e){let t=this.allowed(e.value);if(!t){this.set(n,""),e.value="";return}let o=this.fill(n,t);e.value=this.chars()[n],this.focus(o)}press(n,e){e.key==="Backspace"&&!this.chars()[n]&&n>0?(e.preventDefault(),this.set(n-1,""),this.focus(n-1)):(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.preventDefault(),this.focus(n+(e.key==="ArrowLeft"?-1:1)))}paste(n,e){if(e.preventDefault(),this.isReadonly)return;let t=this.allowed(e.clipboardData?.getData("text")??"");t&&this.focus(this.fill(t.length>=this.chars().length?0:n,t))}allowed(n){return n.replace(this.field.numeric?/\D/g:/[^0-9a-z]/gi,"")}fill(n,e){let t=[...this.chars()],o=n;for(let i of e){if(o>=t.length)break;t[o++]=i}return this.write(t),Math.min(o,t.length-1)}set(n,e){let t=[...this.chars()];t[n]=e,this.write(t)}focus(n){this.boxes.get(Math.max(0,Math.min(n,this.chars().length-1)))?.nativeElement.focus()}read(n){let e=this.field.length;this.chars.set(Array.from({length:e},(t,o)=>(n??"")[o]??""))}write(n){this.isReadonly||(this.chars.set(n),this.composed=n.join(""),this.control.setValue(this.composed),this.control.markAsDirty())}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-otp-base"]],viewQuery:function(e,t){if(e&1&&Oe(uu,5),e&2){let o;Q(o=Z())&&(t.boxes=o)}},features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};function fu(r,n){if(r===n)return!0;if(r.includes("[*]")){let e=r.replace("[*]","");return n.startsWith(e+"[")}return!1}function vm(r,n){for(let e=r;e;e=e.parent)if(e===n)return!0;return!1}var qr=class qr extends A{output=null;formService=p(je);ngOnInit(){this.calculate()}onInput(n){this.dependsOn(n.id)&&this.calculate()}dependsOn(n){if(this.field.for.some(m=>fu(m,n)))return!0;let e=this.formService.controlOf(n);if(e?this.field.for.some(m=>{let b=m.includes(".")?this.formService.controlAt(m):void 0;return!!b&&vm(e,b)}):!1)return!0;let o=this.row(),i=o&&e;return!o||!i?!1:this.field.for.some(m=>{let b=m.includes("[")?null:o.group.get(m);return!!b&&vm(i,b)})}row(){for(let n=this.control;n?.parent;n=n.parent)if(n.parent instanceof Vl)return{group:n,index:n.parent.controls.indexOf(n)}}calculate(){if(this.field.disabled)return;let n=this.formService.values(),e=this.row(),t=e?.group.value;if(this.field.calculation)try{let o=this.field.calculation,i=typeof o=="function"?o(n,{row:t,index:e?.index}):_i(o,e?g(g({},n),t):n);this.control.setValue(i,{emitEvent:!1}),this.output!==i&&this.emit("change"),this.output=i}catch(o){console.error("Error evaluating output calculation",o),this.output=null}}static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(qr)))(t||qr)}})();static \u0275cmp=u({type:qr,selectors:[["preforms-output-base"]],features:[C],decls:0,vars:0,template:function(e,t){},encapsulation:2})};S([jr({type:"input",field:"*"})],qr.prototype,"onInput",1);var Ti=qr;var ct=class extends A{};_(ct,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(ct)))(t||ct)}})()),_(ct,"\u0275cmp",u({type:ct,selectors:[["preforms-caption"]],features:[C],decls:2,vars:3,consts:[[1,"preforms-description"]],template:function(e,t){e&1&&(R(0,"p",0),d(1),B()),e&2&&(N(t.field.className),s(),ne(" ",t.field.value," "))},styles:[".preforms-description[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));margin:.25rem 0 var(--preforms-gap, 1rem)}"]})),ct=S([D({component:"caption"})],ct);var gu=r=>[r,"preforms-divider"];function bu(r,n){if(r&1&&(R(0,"span",1),d(1),B()),r&2){let e=f();s(),ne(" ",e.field.label," ")}}var Bt=class extends A{};_(Bt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Bt)))(t||Bt)}})()),_(Bt,"\u0275cmp",u({type:Bt,selectors:[["preforms-divider"]],features:[C],decls:2,vars:7,consts:[["role","separator"],[1,"preforms-divider-label"]],template:function(e,t){e&1&&(R(0,"div",0),x(1,bu,2,1,"span",1),B()),e&2&&(N(X(5,gu,t.field.className)),Ge("gap",t.field.label?"0.75rem":""),s(),w(t.field.label?1:-1))},styles:['.preforms-divider[_ngcontent-%COMP%]{display:flex;align-items:center;width:100%}.preforms-divider[_ngcontent-%COMP%]:before, .preforms-divider[_ngcontent-%COMP%]:after{content:"";flex:1;height:1px;background:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent))}.preforms-divider[_ngcontent-%COMP%]   .preforms-divider-label[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));white-space:nowrap}']})),Bt=S([D({component:"divider"})],Bt);var zt=class extends A{};_(zt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(zt)))(t||zt)}})()),_(zt,"\u0275cmp",u({type:zt,selectors:[["preforms-form-image"]],features:[C],decls:2,vars:6,consts:[[1,"preforms-image"],["loading","lazy",3,"src","alt"]],template:function(e,t){e&1&&(R(0,"div",0),_n(1,"img",1),B()),e&2&&(N(t.field.className),s(),$e("src",t.field.src||t.control.value,Mt)("alt",t.field.alt||""),M("width",t.field.width||null)("height",t.field.height||null))},styles:[".preforms-image[_ngcontent-%COMP%]{margin:.5rem 0 var(--preforms-gap, 1rem)}.preforms-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{max-width:100%;height:auto;display:block;border-radius:var(--preforms-radius, .5rem)}"]})),zt=S([D({component:"form-image"})],zt);var Si=class r{name;title;interactive=!1;command;commandFor;static \u0275fac=function(e){return new(e||r)};static \u0275dir=W({type:r,inputs:{name:"name",title:"title",interactive:"interactive",command:"command",commandFor:"commandFor"}})};function hu(r,n){r&1&&Ve(0)}function yu(r,n){if(r&1){let e=G();a(0,"span",1),v("click",function(){j(e);let o=f().$implicit,i=f(2);return H(i.activate(o))}),Pe(1,hu,1,0,"ng-container",2),l()}if(r&2){let e=f().$implicit,t=f(2);s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}function vu(r,n){if(r&1&&x(0,yu,2,2,"span",0),r&2){let e=n.$implicit,t=f(2);w(t.isVisible(e)?0:-1)}}function _u(r,n){if(r&1&&P(0,vu,1,1,null,null,Fe),r&2){let e=f();O(e.list)}}var qn=class r{side;field;control;list=[];lastIcons;lastSide;view=p(Hr,{optional:!0});injector=p(ft);inputs=new WeakMap;fallbackControl=new oo(null);ngDoCheck(){let n=this.field?.icons;(n!==this.lastIcons||this.side!==this.lastSide)&&(this.lastIcons=n,this.lastSide=this.side,this.list=(n??[]).filter(e=>(!e.slot||e.slot==="control")&&e.side===this.side))}isInteractive(n){return!!(n.expressions||n.action||n.emit||n.command)}isVisible(n){if(!n.visible)return!0;try{return!!Za(this.field,n,this.ctrl,n.visible)}catch{return!1}}inputsFor(n){let e=this.inputs.get(n);return e||(e={name:n.name,title:n.title,interactive:this.isInteractive(n),command:n.command,commandFor:n.commandfor},this.inputs.set(n,e)),e}activate(n){if(!this.isInteractive(n))return;let e=this.injector.get(je),t=this.field,o=this.ctrl.value;if(n.emit){e.emitFieldEvent(n.emit,t,o);return}n.action&&this.injector.get(Ci).execute(n.action,{field:t,control:this.ctrl,icon:n});for(let i of n.expressions??[])try{Za(t,n,this.ctrl,i)}catch(m){console.error("Safe expression error:",m)}this.ctrl.value!==o&&e.emitFieldEvent("change",t,this.ctrl)}get ctrl(){return this.control??this.fallbackControl}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-control-icons"]],inputs:{side:"side",field:"field",control:"control"},decls:1,vars:1,consts:[[1,"preforms-icon-host"],[1,"preforms-icon-host",3,"click"],[4,"ngComponentOutlet","ngComponentOutletInputs"]],template:function(e,t){e&1&&x(0,_u,2,0),e&2&&w(t.view?0:-1)},dependencies:[Fo],styles:["preforms-control-icons[_ngcontent-%COMP%], .preforms-icon-host[_ngcontent-%COMP%]{display:contents}"]})};var Cu=["preformsIconSlot",""],xu=["*"];function wu(r,n){r&1&&Ve(0)}function Eu(r,n){if(r&1&&(a(0,"span",0),Pe(1,wu,1,0,"ng-container",2),l()),r&2){let e=n.$implicit,t=f();s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}function Fu(r,n){r&1&&Ve(0)}function ku(r,n){if(r&1&&(a(0,"span",1),Pe(1,Fu,1,0,"ng-container",2),l()),r&2){let e=n.$implicit,t=f();s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}var Vt=class r{slot;field;left=[];right=[];lastIcons;lastSlot;view=p(Hr,{optional:!0});inputs=new WeakMap;ngDoCheck(){let n=this.field?.icons;if(n===this.lastIcons&&this.slot===this.lastSlot)return;this.lastIcons=n,this.lastSlot=this.slot;let e=this.view?(n??[]).filter(t=>t.slot===this.slot):[];this.left=e.filter(t=>t.side==="left"),this.right=e.filter(t=>t.side==="right")}inputsFor(n){let e=this.inputs.get(n);return e||(e={name:n.name,title:n.title,interactive:!1},this.inputs.set(n,e)),e}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["","preformsIconSlot",""]],inputs:{slot:[0,"preformsIconSlot","slot"],field:"field"},attrs:Cu,ngContentSelectors:xu,decls:5,vars:0,consts:[[1,"preforms-icon-slot-host","preforms-icon-slot-left"],[1,"preforms-icon-slot-host","preforms-icon-slot-right"],[4,"ngComponentOutlet","ngComponentOutletInputs"]],template:function(e,t){e&1&&(Se(),P(0,Eu,2,2,"span",0,Fe),_e(2),P(3,ku,2,2,"span",1,Fe)),e&2&&(O(t.left),s(3),O(t.right))},dependencies:[Fo],styles:[".preforms-icon-slot-host[_ngcontent-%COMP%]{display:inline-block}.preforms-icon-slot-left[_ngcontent-%COMP%]{margin-inline-end:var(--preforms-icon-gap, .35em)}.preforms-icon-slot-right[_ngcontent-%COMP%]{margin-inline-start:var(--preforms-icon-gap, .35em)}"]})};var Mu=r=>["preforms-link",r],jt=class extends A{};_(jt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(jt)))(t||jt)}})()),_(jt,"\u0275cmp",u({type:jt,selectors:[["preforms-link"]],features:[C],decls:4,vars:14,consts:[[3,"href"],["side","left",3,"field","control"],["side","right",3,"field","control"]],template:function(e,t){e&1&&(a(0,"a",0),E(1,"preforms-control-icons",1),d(2),E(3,"preforms-control-icons",2),l()),e&2&&(Tn(t.field.style),N(X(12,Mu,t.field.className)),c("href",t.field.href,Mt),M("target",t.field.target)("rel",t.field.rel),s(),c("field",t.field)("control",t.control),s(),ne(" ",t.field.label," "),s(),c("field",t.field)("control",t.control))},dependencies:[qn],encapsulation:2})),jt=S([D({component:"link"})],jt);function Tu(r,n){if(r&1&&(R(0,"li"),d(1),B()),r&2){let e=n.$implicit;s(),h(e)}}var Ht=class extends A{};_(Ht,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Ht)))(t||Ht)}})()),_(Ht,"\u0275cmp",u({type:Ht,selectors:[["preforms-list"]],features:[C],decls:3,vars:0,consts:[[1,"preforms-form-list"]],template:function(e,t){e&1&&(R(0,"ul",0),P(1,Tu,2,1,"li",null,ue),B()),e&2&&(s(),O(t.field.options))},styles:[".preforms-form-list[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));margin:.25rem 0 var(--preforms-gap, 1rem)}"]})),Ht=S([D({component:"list"})],Ht);var Jt=class extends A{};_(Jt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Jt)))(t||Jt)}})()),_(Jt,"\u0275cmp",u({type:Jt,selectors:[["preforms-spacer"]],features:[C],decls:1,vars:0,consts:[[1,"preforms-spacer"]],template:function(e,t){e&1&&_n(0,"div",0)},styles:[".preforms-spacer[_ngcontent-%COMP%]{height:var(--preforms-gap, 1rem)}"],changeDetection:0})),Jt=S([D({component:"spacer"})],Jt);function Su(r,n){if(r&1&&(R(0,"h1"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Iu(r,n){if(r&1&&(R(0,"h2"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Au(r,n){if(r&1&&(R(0,"h3"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Du(r,n){if(r&1&&(R(0,"h4"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Pu(r,n){if(r&1&&(R(0,"h5"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Ou(r,n){if(r&1&&(R(0,"h6"),d(1),B()),r&2){let e=f();N(e.field.className),s(),h(e.field.value)}}function Ru(r,n){if(r&1&&(R(0,"span"),d(1),B()),r&2){let e=f();s(),h(e.field.value)}}var qt=class extends A{TitleLevel=$r};_(qt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(qt)))(t||qt)}})()),_(qt,"\u0275cmp",u({type:qt,selectors:[["preforms-title"]],features:[C],decls:7,vars:1,consts:[[3,"class"]],template:function(e,t){if(e&1&&x(0,Su,2,3,"h1",0)(1,Iu,2,3,"h2",0)(2,Au,2,3,"h3",0)(3,Du,2,3,"h4",0)(4,Pu,2,3,"h5",0)(5,Ou,2,3,"h6",0)(6,Ru,2,1,"span"),e&2){let o;w((o=t.field.level)===t.TitleLevel.H1?0:o===t.TitleLevel.H2?1:o===t.TitleLevel.H3?2:o===t.TitleLevel.H4?3:o===t.TitleLevel.H5?4:o===t.TitleLevel.H6?5:6)}},encapsulation:2})),qt=S([D({component:"title"})],qt);var Ii=[Ht,zt,qt,Jt,Bt,ct,jt];function _m(){return[ym,Ii,je,Lo,$o,Yl,{provide:Mr,useFactory:r=>r??new Mr,deps:[[new Ws,new Ks,Mr]]}]}var Nu=["label","placeholder","description","hint","patternMessage","title"],Cm=new WeakMap;function es(r){let n=Object.assign(Object.create(Object.getPrototypeOf(r)),r);return Cm.set(n,r),n}function ao(r,n,e,t,o,i){if(typeof i!="string"||!i)return i;let m=e.key??e.id;return r(`${m}.${o}`,i,{scope:n,field:e,prop:t})??i}function xm(r,n,e,t,o){for(let m of Nu)m in n&&(r[m]=ao(e,t,o,m,m,n[m]));o.kind==="decorative"&&"value"in n&&(r.value=ao(e,t,o,"value","value",n.value));let i=n.options;Array.isArray(i)&&Array.isArray(r.options)&&i.forEach((m,b)=>{let V=r.options[b];if(typeof m=="string")r.options[b]=ao(e,t,o,"option",`option.${m}`,m);else if(m&&typeof m=="object"&&V&&typeof V=="object"){let oe=m,pe=ao(e,t,o,"option",`option.${String(oe.value??oe.label)}`,oe.label);V.label=pe,Array.isArray(oe.options)&&Array.isArray(V.options)&&oe.options.forEach((U,Ee)=>{V.options[Ee].label=ao(e,t,o,"option",`option.${String(U.value??U.label)}`,U.label)})}})}function wm(r,n,e){let t=es(r),o=r;return Array.isArray(o.options)&&(t.options=o.options.map(i=>{if(!i||typeof i!="object")return i;let m=es(i);return Array.isArray(m.options)&&(m.options=m.options.map(b=>es(b))),m})),Array.isArray(o.fields)&&(t.fields=o.fields.map(i=>wm(i,n,e))),xm(t,o,n,e,r),t}function Em(r,n,e){return r.map(t=>wm(t,n,e))}function ts(r,n,e){for(let t of r){let o=Cm.get(t);if(!o)continue;xm(t,o,n,e,t);let i=t.fields;Array.isArray(i)&&ts(i,n,e)}}function Lu(r,n){if(r&1){let e=G();a(0,"div",2),v("click",function(o){j(e);let i=f();return H(i.onEmbeddedClick(o))}),E(1,"preforms-field-group",3),l()}if(r&2){let e=f();N(e.className()),c("id",e.id())("formGroup",e.form),M("aria-label",e.formSchema().title||null),s(),c("fields",e.fields)("control",e.form)}}function $u(r,n){if(r&1){let e=G();a(0,"form",4),v("reset",function(o){j(e);let i=f();return H(i.onReset(o))})("ngSubmit",function(o){j(e);let i=f();return H(i.onSubmit(o))}),E(1,"preforms-field-group",3),l()}if(r&2){let e=f();N(e.className()),c("id",e.id())("formGroup",e.form),M("aria-label",e.formSchema().title||null)("action",e.formSchema().action||null,Mt)("method",e.methodAttribute)("target",e.formSchema().target||null)("enctype",e.formSchema().enctype||null)("autocomplete",e.formSchema().autocomplete||null)("name",e.formSchema().name||null)("rel",e.formSchema().rel||null),s(),c("fields",e.fields)("control",e.form)}}function ns(r){return r.some(n=>n.component==="error-summary"||ns(n.fields??[]))}var Gn=class Gn extends xi{initialValue;lastValueInput;lastDisabled=!1;ready=!1;builtFrom=[];reportedIssues=new Set;loader=p(Jr);parentForm=p(Gn,{skipSelf:!0,optional:!0});embeddedByControl=$(!1);disabledByControl=$(void 0);window=p(Ne).defaultView;onBeforeUnload=n=>{n.preventDefault(),n.returnValue=""};formId=ke(`preforms-${crypto.randomUUID()}`);className=ke("");embedded=ke(!1,{transform:re});errorSummary=ke(!1,{transform:re});errorTiming=ke("touched");disableSubmitWhilePending=ke(!1,{transform:re});focusFirstInvalid=ke(!1,{transform:re});warnOnUnload=ke(!1,{transform:re});disabled=ke(!1,{transform:re});readonly=ke(!1,{transform:re});debug=ke(void 0,{transform:n=>n===void 0?void 0:re(n)});trusted=ke(!0,{transform:re});errorSummaryTitle=ke("There is a problem");validate=ke(!0,{transform:re});inputFields=ke(void 0,{alias:"fields"});schema=ke(void 0);value=ke(void 0);valueChange=ro();submitted=ro();submittedData=ro();fieldChange=ro();formSchema=Ie(()=>{let n=this.schema(),e=n?ot(n):{fields:ot(this.inputFields()??[])};if(this.trusted())return e;let t=this.formService.effectivePolicy??Gl,o=m=>console.error(m),i=Wl(e.fields??[],o);return k(g({},e),{fields:Ul(i,t,o)})});id=Ie(()=>this.formSchema().id||this.formId());isEmbedded=Ie(()=>this.embedded()||this.embeddedByControl());isDisabled=Ie(()=>this.disabledByControl()??this.disabled());get form(){return this.formService.form}get fields(){return this.formService.fields}get dirty(){return this.form.dirty}get isInvalid(){return this.form.invalid}tick=$(0);read(n,e){return Ie(()=>(this.tick(),this.formService.form?n(this.formService.form):e))}state={value:this.read(()=>this.formService.values(),{}),valid:this.read(n=>n.valid,!0),dirty:this.read(n=>n.dirty,!1),touched:this.read(n=>n.touched,!1),pending:this.read(n=>n.pending,!1),errors:this.read(()=>this.formService.errors(),[])};get traces(){return this.formService.traces.asReadonly()}formService=p(je);destroy=p(qe);statusSub;pristineSub;valueSub;applying=!1;stateSub;translation=p(lm,{optional:!0});changeDetector=p(ht);constructor(){super(),lt(()=>this.applySettings()),lt(()=>{let n=[this.formSchema(),this.errorSummary(),this.errorSummaryTitle()];Tt(()=>{this.ready&&n.some((e,t)=>e!==this.builtFrom[t])&&this.init()})}),lt(()=>{this.value(),Tt(()=>this.takeValueInput())}),lt(()=>{let n=this.isDisabled();Tt(()=>{!this.ready||n===this.lastDisabled||(this.lastDisabled=n,this.formService.setFormDisabled(n))})}),lt(()=>{this.warnOnUnload(),Tt(()=>this.ready&&this.syncUnloadGuard())}),this.destroy.onDestroy(()=>this.window?.removeEventListener("beforeunload",this.onBeforeUnload)),lt(()=>{this.translation?.language?.(),Tt(()=>{!this.ready||!this.translation||(ts(this.formService.fields,this.translation.translate,this.formSchema().id),this.tick.update(n=>n+1),this.changeDetector.markForCheck())})})}applySettings(){let n=this.errorTiming(),e=this.disableSubmitWhilePending(),t=this.readonly(),o=this.debug(),i=!this.trusted();Tt(()=>{this.formService.untrusted=i,this.formService.errorTiming.set(n),this.formService.holdSubmit.set(e),this.formService.readOnly.set(t),this.formService.setDebug(o)})}takeValueInput(){let n=this.value();n!==this.lastValueInput&&(this.lastValueInput=n,this.writeValue(n))}writeValue(n){this.initialValue=n,n&&this.formService.form&&!Ka(n,this.formService.values())&&this.applyInitialValue(n)}embedInControl(){this.embeddedByControl.set(!0)}writeControlValue(n){this.writeValue(n)}setControlDisabled(n){this.disabledByControl.set(n)}syncUnloadGuard(){this.warnOnUnload()&&this.form.dirty?this.window?.addEventListener("beforeunload",this.onBeforeUnload):this.window?.removeEventListener("beforeunload",this.onBeforeUnload)}setErrors(n){let e=this.formService.setServerErrors(n);return e.length<Object.keys(n).length&&(this.showSummary(),this.focusFirstError(),this.tick.update(t=>t+1)),e}clearErrors(){this.formService.clearServerErrors(),this.summary().length&&this.summary.set(this.formService.errors())}touchAll(){this.formService.touchAll(),this.tick.update(n=>n+1)}fieldState(n){return this.formService.fieldState(n)}summary=this.formService.summary;onEmbeddedClick(n){let e=n.target instanceof Element?n.target.closest("button"):null;!e||e.formMethod==="dialog"||(e.type==="submit"?(n.preventDefault(),this.formService.submitted.set(!0),this.touchAll()):e.type==="reset"&&this.onReset(n))}get methodAttribute(){let n=this.formSchema().method;return n==="get"||n==="post"||n==="dialog"?n:null}keepDialogOpen(n){this.formSchema().method==="dialog"&&n instanceof Event&&n.preventDefault()}onReset(n){n?.preventDefault(),this.formService.reset(),this.formService.submitted.set(!1),this.summary.set([]),this.__eventService.emitFormEvent("reset",{type:"reset"})}onSubmit(n){let e=n&&"submitter"in n?n.submitter:null,t=e instanceof HTMLButtonElement&&e.formNoValidate,o=t||!!n&&"skipValidation"in n&&!!n.skipValidation;if(this.formService.submitBlocked()){this.keepDialogOpen(n);return}if(!o&&(this.formService.submitted.set(!0),this.formService.touchAll(),this.form.updateValueAndValidity(),this.isInvalid)){this.keepDialogOpen(n),this.showSummary(),this.focusFirstError();return}this.summary.set([]);let i=this.formService.getMetadata(n),m=k(g({},i),{action:i.action??this.formSchema().action??null,method:i.method??this.formSchema().method??null,enctype:i.enctype??this.formSchema().enctype??null,target:i.target??this.formSchema().target??null});i.method==="dialog"&&e instanceof HTMLButtonElement&&e.closest("dialog")?.close(e.value),!(t&&m.method==="dialog")&&(this.formService.markSaved(),this.submitted.emit(g(g({},this.formService.getEventPayload(m)),o?{validated:!1}:{})),this.submittedData.emit(this.formService.values(m.buttonData)),this.__eventService.emitFormEvent("submit",{type:"submit"}))}onFieldChange(n){this.fieldChange.emit(n)}focusFirstError(){if(!this.focusFirstInvalid()||ns(this.formService.fields))return;let n=this.formService.errors()[0];n&&this.formService.update(n.id,{focused:!0})}showSummary(){this.summary.set(this.formService.errors()),this.formService.summaryFocus.update(n=>n+1)}ngOnInit(){this.ready=!0,this.applySettings(),this.takeValueInput(),this.init()}applyInitialValue(n){this.applying=!0;try{this.formService.setInitialValue(n)}finally{this.applying=!1}}init(){let n=this.formSchema(),e=this.errorSummary(),t=this.errorSummaryTitle();this.builtFrom=[n,e,t],this.validate()&&this.parentForm;let o=n.fields;e&&!ns(o)&&(o=[new ci({title:t}),...o]),this.translation&&(o=Em(o,this.translation.translate,n.id)),this.formService.init(o),this.formService.setFormTriggers(n.triggers),this.statusSub?.unsubscribe(),this.summary.set([]),this.statusSub=this.form.statusChanges.pipe(Ue(this.destroy)).subscribe(()=>{this.summary().length&&this.summary.set(this.formService.errors())}),this.pristineSub?.unsubscribe();let i=this.form.pristine;this.pristineSub=this.form.events.pipe(Ke(m=>m instanceof Nl),Ue(this.destroy)).subscribe(()=>{if(this.form.pristine!==i){i=this.form.pristine;let m=i?"becomePristine":"becomeDirty";this.__eventService.emitFormEvent(m,{type:m})}this.syncUnloadGuard()}),this.stateSub?.unsubscribe(),this.stateSub=this.form.events.pipe(Ue(this.destroy)).subscribe(()=>this.tick.update(m=>m+1)),this.lastDisabled=this.isDisabled(),this.lastDisabled&&this.formService.setFormDisabled(!0),this.valueSub?.unsubscribe(),this.valueSub=this.form.valueChanges.pipe(Ue(this.destroy)).subscribe(()=>{this.applying||this.valueChange.emit(this.formService.values())}),this.initialValue&&this.applyInitialValue(this.initialValue),this.tick.update(m=>m+1),this.syncUnloadGuard()}static \u0275fac=function(e){return new(e||Gn)};static \u0275cmp=u({type:Gn,selectors:[["preforms"]],inputs:{formId:[1,"formId"],className:[1,"className"],embedded:[1,"embedded"],errorSummary:[1,"errorSummary"],errorTiming:[1,"errorTiming"],disableSubmitWhilePending:[1,"disableSubmitWhilePending"],focusFirstInvalid:[1,"focusFirstInvalid"],warnOnUnload:[1,"warnOnUnload"],disabled:[1,"disabled"],readonly:[1,"readonly"],debug:[1,"debug"],trusted:[1,"trusted"],errorSummaryTitle:[1,"errorSummaryTitle"],validate:[1,"validate"],inputFields:[1,"fields","inputFields"],schema:[1,"schema"],value:[1,"value"]},outputs:{valueChange:"valueChange",submitted:"submitted",submittedData:"submittedData",fieldChange:"fieldChange"},exportAs:["preforms"],features:[L([_m()]),C],decls:2,vars:1,consts:[["role","group",3,"id","formGroup","class"],[3,"id","formGroup","class"],["role","group",3,"click","id","formGroup"],[3,"fields","control"],[3,"reset","ngSubmit","id","formGroup"]],template:function(e,t){e&1&&x(0,Lu,2,7,"div",0)(1,$u,2,14,"form",1),e&2&&w(t.isEmbedded()?0:1)},dependencies:[q,Ll,Ro,No,ve],encapsulation:2,changeDetection:0})};S([Vr("request:reset")],Gn.prototype,"onReset",1),S([Vr("request:submit")],Gn.prototype,"onSubmit",1),S([jr({field:"*",type:"change"})],Gn.prototype,"onFieldChange",1);var J=Gn;function km(r){return{provide:ui,useValue:r}}function Mm(r){return{provide:Kl,useClass:r,multi:!0}}var Bu=(r,n)=>n.id;function zu(r,n){if(r&1){let e=G();R(0,"li")(1,"a",2),hr("click",function(o){let i=j(e).$implicit,m=f();return H(m.focusField(o,i.id))}),d(2),B()()}if(r&2){let e=n.$implicit;s(),$e("href","#"+e.id,Mt),s(),ne(" ",e.message," ")}}var Vu=0,Ai=class r{errors=[];title="There is a problem";titleId=`preforms-error-summary-title-${Vu++}`;host=p(le).nativeElement;service=p(je,{optional:!0});constructor(){tr(()=>this.focus()),lt(()=>{this.service?.summaryFocus(),Tt(()=>this.focus())})}focus(){this.host.focus()}focusField(n,e){n.preventDefault(),this.service?.update(e,{focused:!0})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-error-summary-panel"]],hostAttrs:["role","alert","tabindex","-1",1,"preforms-error-summary"],hostVars:1,hostBindings:function(e,t){e&2&&M("aria-labelledby",t.titleId)},inputs:{errors:"errors",title:"title"},decls:5,vars:2,consts:[[1,"preforms-error-summary-title",3,"id"],[1,"preforms-error-summary-list"],[3,"click","href"]],template:function(e,t){e&1&&(R(0,"h2",0),d(1),B(),R(2,"ul",1),P(3,zu,3,2,"li",null,Bu),B()),e&2&&($e("id",t.titleId),s(),h(t.title),s(2),O(t.errors))},styles:["[_nghost-%COMP%]{display:block;margin-bottom:1rem;padding:.75rem 1rem;border:2px solid var(--preforms-danger, #dc2626);border-radius:var(--preforms-radius, .5rem)}[_nghost-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px}h2[_ngcontent-%COMP%]{margin:0 0 .5rem;font-size:1.1em}ul[_ngcontent-%COMP%]{margin:0;padding-inline-start:1.25rem}a[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"],changeDetection:0})};var Tm=r=>r.trim().toLowerCase(),Di=class r{options=$([]);set optionList(n){this.options.set(n??[])}value=$(null);typed=$(null);disabled=$(!1);text=Ie(()=>{let n=this.typed();if(n!==null)return n;let e=this.value(),t=this.options().find(o=>o.value===e);return t?t.label:e==null?"":String(e)});onChange=()=>{};onTouched=()=>{};onInput(n){let e=Tm(n),t=this.options(),o=t.find(m=>Tm(String(m.label))===e)??t.find(m=>String(m.value)===n.trim()),i=o?o.value:n;this.typed.set(n),this.value.set(i),this.onChange(i)}writeValue(n){this.typed.set(null),this.value.set(n)}registerOnChange(n){this.onChange=n}registerOnTouched(n){this.onTouched=n}setDisabledState(n){this.disabled.set(n)}static \u0275fac=function(e){return new(e||r)};static \u0275dir=W({type:r,selectors:[["input","preformsOptionLabels",""]],hostVars:2,hostBindings:function(e,t){e&1&&v("input",function(i){return t.onInput(i.target.value)})("blur",function(){return t.onTouched()}),e&2&&$e("value",t.text())("disabled",t.disabled())},inputs:{optionList:[0,"preformsOptionLabels","optionList"]},features:[L([{provide:Ol,useExisting:La(()=>r),multi:!0}])]})};var ju=["*"],Hu=r=>["preforms-form-field",r];function Ju(r,n){if(r&1&&(a(0,"label",0),d(1),l()),r&2){let e=f();c("for",e.field.id)("field",e.field),s(),h(e.field.label)}}function qu(r,n){if(r&1&&(a(0,"small",1),d(1),l()),r&2){let e=f();c("id",e.descriptionId)("field",e.field),s(),h(e.field.description)}}function Gu(r,n){if(r&1&&(a(0,"small",5),d(1),l()),r&2){let e=f();c("id",e.hintId)("field",e.field),s(),h(e.field.hint)}}function Uu(r,n){if(r&1&&(a(0,"small",7),d(1),l()),r&2){let e=f();c("id",e.errorId),s(),ne(" ",e.error," ")}}function Wu(r,n){if(r&1&&(a(0,"small",8),d(1),l()),r&2){let e=f();s(),h(e.checkingText)}}var Ku="Checking\u2026",we=class r{field;control;error;forms=p(je,{optional:!0});get busy(){return this.forms?.isBusy(this.field.id)??!1}get checking(){return this.forms?.isValidating(this.field.id)??!1}get hasControlIcons(){return!!this.field.icons?.some(n=>!n.slot||n.slot==="control")}checkingText=Ku;get descriptionId(){return`${this.field.id}-description`}get hintId(){return`${this.field.id}-hint`}get errorId(){return`${this.field.id}-error`}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-form-field"]],inputs:{field:"field",control:"control",error:"error"},ngContentSelectors:ju,decls:11,vars:14,consts:[["preformsIconSlot","label",1,"preforms-form-field-label",3,"for","field"],["preformsIconSlot","description",1,"preforms-field-description",3,"id","field"],[1,"preforms-form-field-row"],["side","left",3,"field","control"],["side","right",3,"field","control"],["preformsIconSlot","hint",1,"preforms-field-hint",3,"id","field"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(Se(),a(0,"div"),x(1,Ju,2,3,"label",0),x(2,qu,2,3,"small",1),a(3,"div",2),E(4,"preforms-control-icons",3),_e(5),E(6,"preforms-control-icons",4),l(),x(7,Gu,2,3,"small",5),a(8,"span",6),x(9,Uu,2,2,"small",7)(10,Wu,2,1,"small",8),l()()),e&2&&(N(X(12,Hu,t.field.className)),s(),w(t.field.label?1:-1),s(),w(t.field.description?2:-1),s(),ie("preforms-form-field-row-icons",t.hasControlIcons),s(),c("field",t.field)("control",t.control),s(2),c("field",t.field)("control",t.control),s(),w(t.field.hint?7:-1),s(2),w(t.error?9:t.checking?10:-1))},dependencies:[qn,Vt],styles:[".preforms-form-field[_ngcontent-%COMP%]{margin-bottom:var(--preforms-gap, 1rem)}.preforms-form-field-row-icons[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.35rem}.preforms-form-field-row-icons[_ngcontent-%COMP%] > preforms-control-icons[_ngcontent-%COMP%]{display:flex;flex:none;gap:.35rem}.preforms-form-field-label[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-description[_ngcontent-%COMP%], .preforms-field-checking[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-form-field-label[_ngcontent-%COMP%], .preforms-field-checking[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})},Sm=new Set,Gt=class r{wrapper=p(we,{optional:!0});ngOnInit(){let n=this.wrapper?.field;if(!n||!fl()||n.hidden||Sm.has(n.id))return;let e=n.aria??{};n.label||n.placeholder||e["aria-label"]||e["aria-labelledby"]||(Sm.add(n.id),console.warn(`[preforms] Field "${n.name||n.key||n.id}" has no accessible name: it renders an input with no label, placeholder or aria-label. Set \`label\`, or \`aria: { "aria-label": "..." }\`.`))}get invalid(){let n=this.wrapper?.field.aria;return n&&"aria-invalid"in n?n["aria-invalid"]||null:this.wrapper?.error?"true":null}get busy(){return this.wrapper?.busy?"true":null}get describedBy(){let n=this.wrapper;if(!n)return null;let e=[n.field.aria?.["aria-describedby"],n.field.description?n.descriptionId:void 0,n.field.hint?n.hintId:void 0,n.error?n.errorId:void 0].filter(Boolean);return e.length?e.join(" "):null}static \u0275fac=function(e){return new(e||r)};static \u0275dir=W({type:r,selectors:[["input","formControl",""],["select","formControl",""],["textarea","formControl",""]],hostVars:3,hostBindings:function(e,t){e&2&&M("aria-invalid",t.invalid)("aria-describedby",t.describedBy)("aria-busy",t.busy)}})};function Yu(r,n){if(r&1&&E(0,"option",3),r&2){let e=n.$implicit;c("value",e.label)}}function Qu(r,n){if(r&1&&(a(0,"datalist",2),P(1,Yu,1,1,"option",3,ue),l()),r&2){let e=f();c("id",e.listName),s(),O(e.flatOptions)}}var Ut=class extends A{get flatOptions(){return Vn(this.field.options)}get listName(){return this.field.options?`${this.field.id}-list`:void 0}};_(Ut,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Ut)))(t||Ut)}})()),_(Ut,"\u0275cmp",u({type:Ut,selectors:[["preforms-autocomplete"]],features:[C],decls:3,vars:16,consts:[[3,"field","control","error"],[1,"preforms-input",3,"preformsFocused","id","type","name","preformsAria","formControl","preformsOptionLabels"],[1,"preforms-datalist",3,"id"],[1,"preforms-datalist-option",3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),E(1,"input",1),x(2,Qu,3,1,"datalist",2),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("type",t.field.type||"text")("name",t.field.name)("preformsAria",t.field.aria)("formControl",t.control)("preformsOptionLabels",t.flatOptions),M("list",t.listName)("multiple",t.field.multiple?"":null)("spellcheck",t.field.spellcheck)("placeholder",t.field.placeholder)("autocomplete",t.field.autocomplete),s(),w(t.field.options?2:-1))},dependencies:[we,Gt,q,Fr,kr,An,Qe,Ze,dt,fe,Di],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),Ut=S([D({component:"autocomplete"})],Ut);var Zu=r=>["preforms-button",r],Wt=class extends A{forms=p(je,{optional:!0})};_(Wt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Wt)))(t||Wt)}})()),_(Wt,"\u0275cmp",u({type:Wt,selectors:[["preforms-button"]],features:[C],decls:4,vars:20,consts:[[3,"preformsFocused","type","value","disabled"],["side","left",3,"field","control"],["side","right",3,"field","control"]],template:function(e,t){e&1&&(a(0,"button",0),E(1,"preforms-control-icons",1),d(2),E(3,"preforms-control-icons",2),l()),e&2&&(Tn(t.field.style),N(X(18,Zu,t.field.className)),c("preformsFocused",t.field)("type",t.field.type)("value",t.field.value)("disabled",t.field.disabled||t.field.type==="submit"&&(t.forms==null?null:t.forms.submitBlocked())),M("name",t.field.name)("command",t.field.command)("commandfor",t.field.commandfor)("formaction",t.field.formaction,Mt)("formmethod",t.field.formmethod),s(),c("field",t.field)("control",t.control),s(),ne(" ",t.field.label," "),s(),c("field",t.field)("control",t.control))},dependencies:[q,qn,fe],styles:[".preforms-button[_ngcontent-%COMP%]{padding:var(--preforms-control-pad, .5rem) calc(var(--preforms-control-pad, .5rem) * 2);border:1px solid var(--preforms-accent, AccentColor);border-radius:var(--preforms-radius, .5rem);background:var(--preforms-accent, AccentColor);color:var(--preforms-on-accent, AccentColorText);font:inherit;cursor:pointer}.preforms-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px}.preforms-button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}"]})),Wt=S([D({component:"button"})],Wt);var Xu=r=>["preforms-choice",r];function ef(r,n){if(r&1){let e=G();a(0,"label")(1,"input",7),v("change",function(o){j(e);let i=f();return H(i.update(o.target))}),l(),a(2,"span",8),d(3),l(),a(4,"span",9),d(5),l()()}if(r&2){let e=n.$implicit,t=n.$index,o=f();N(X(9,Xu,o.field.className)),s(),c("preformsFocused",t===0?o.field:null)("value",e.value)("checked",o.isSelected(e.value)),M("aria-invalid",o.error?"true":null)("aria-describedby",o.describedBy),s(2),h(e.label),s(2),h(e.description)}}function tf(r,n){if(r&1&&(a(0,"small",3),d(1),l()),r&2){let e=f();c("id",e.hintId),s(),h(e.field.hint)}}function nf(r,n){if(r&1&&(a(0,"small",5),d(1),l()),r&2){let e=f();c("id",e.errorId),s(),h(e.error)}}function rf(r,n){if(r&1&&(a(0,"small",6),d(1),l()),r&2){let e=f();s(),h(e.checkingText)}}var Kt=class extends A{ngOnInit(){this.field.value&&this.field.value.forEach(n=>this.control.push(new oo(n)))}update(n){n.checked?this.control.push(new oo(n.value)):this.control.removeAt(this.control.value.indexOf(n.value))}isSelected(n){return this.control.value.includes(n)}};_(Kt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Kt)))(t||Kt)}})()),_(Kt,"\u0275cmp",u({type:Kt,selectors:[["preforms-checkbox-group"]],features:[C],decls:9,vars:5,consts:[[1,"preforms-checkbox-group","preforms-choice-group"],["preformsIconSlot","label",1,"preforms-checkbox-group-header",3,"field"],[3,"class"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"],["type","checkbox",3,"change","preformsFocused","value","checked"],[1,"preforms-checkbox-label"],[1,"preforms-checkbox-description"]],template:function(e,t){e&1&&(a(0,"fieldset",0)(1,"legend",1),d(2),l(),P(3,ef,6,11,"label",2,ue),x(5,tf,2,2,"small",3),a(6,"span",4),x(7,nf,2,2,"small",5)(8,rf,2,1,"small",6),l()()),e&2&&(M("aria-busy",t.busy||null),s(),c("field",t.field),s(),ne(" ",t.field.label," "),s(),O(t.field.fields),s(2),w(t.field.hint?5:-1),s(2),w(t.error?7:t.checking?8:-1))},dependencies:[fe,Vt],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),Kt=S([D({component:"checkbox-group"})],Kt);var of=r=>["preforms-date-range",r];function af(r,n){if(r&1&&(a(0,"legend",0),d(1),l()),r&2){let e=f();c("field",e.field),s(),h(e.field.label)}}function sf(r,n){if(r&1&&(a(0,"small",2),d(1),l()),r&2){let e=f();c("id",e.hintId),s(),ne(" ",e.field.hint," ")}}var Yt=class extends A{};_(Yt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Yt)))(t||Yt)}})()),_(Yt,"\u0275cmp",u({type:Yt,selectors:[["preforms-date-range"]],features:[C],decls:4,vars:14,consts:[["preformsIconSlot","label",3,"field"],[3,"control","fields","rowLayout"],[1,"preforms-field-hint","preforms-date-range-hint",3,"id"]],template:function(e,t){e&1&&(a(0,"fieldset"),x(1,af,2,2,"legend",0),E(2,"preforms-field-group",1),x(3,sf,2,2,"small",2),l()),e&2&&(N(X(12,of,t.field.className)),M("aria-describedby",t.field.hint?t.hintId:null),s(),w(t.field.label?1:-1),s(),Ge("display","flex")("gap","var(--preforms-gap, 1rem)"),c("control",t.control)("fields",t.field.fields)("rowLayout",!0),s(),w(t.field.hint?3:-1))},dependencies:[q,ve,Vt],styles:["fieldset[_ngcontent-%COMP%]{margin:0;padding:0;border:0;min-width:0}legend[_ngcontent-%COMP%]{padding:0;margin-bottom:.25rem}.preforms-date-range-hint[_ngcontent-%COMP%]{display:block;margin-top:.25rem;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}"]})),Yt=S([D({component:"date-range"})],Yt);var Qt=class extends A{};_(Qt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Qt)))(t||Qt)}})()),_(Qt,"\u0275cmp",u({type:Qt,selectors:[["preforms-details"]],features:[C],decls:6,vars:4,consts:[[1,"preforms-field-hint"],[3,"fields","control"]],template:function(e,t){e&1&&(a(0,"details")(1,"summary"),d(2),l(),a(3,"div",0),d(4),l(),E(5,"preforms-field-group",1),l()),e&2&&(s(2),h(t.field.label),s(2),h(t.field.hint),s(),c("fields",t.field.fields)("control",t.control))},dependencies:[q,ve],styles:["details[_ngcontent-%COMP%]{border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}summary[_ngcontent-%COMP%]{padding:var(--preforms-control-pad, .5rem);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));cursor:pointer}details[open][_ngcontent-%COMP%] > [_ngcontent-%COMP%]:not(summary){padding:var(--preforms-gap, 1rem);background:var(--preforms-surface, Canvas);border-radius:0 0 var(--preforms-radius, .5rem) var(--preforms-radius, .5rem)}"]})),Qt=S([D({component:"details"})],Qt);var lf=["dialog"],mf=r=>["preforms-dialog",r],df=(r,n)=>({width:r,height:n});function cf(r,n){if(r&1){let e=G();a(0,"div",3)(1,"button",6),v("click",function(){j(e);let o=f();return H(o.closeDialog())}),d(2," \u2715 "),l()()}}var pt=class extends A{dialog;closeDialog(){this.dialog.nativeElement.close()}submit(n){this.control.patchValue(n),this.closeDialog()}handleOpen(n){this.handleDialogEvent(n,"open")}handleClose(n){this.handleDialogEvent(n,"close")}handleDialogEvent(n,e){if(!("target"in n)||n.target!==this.field.id)return;let t=this.dialog.nativeElement;e==="open"&&!t.open&&t.showModal(),e==="close"&&t.open&&t.close()}};_(pt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(pt)))(t||pt)}})()),_(pt,"\u0275cmp",u({type:pt,selectors:[["preforms-dialog"]],viewQuery:function(e,t){if(e&1&&Oe(lf,5),e&2){let o;Q(o=Z())&&(t.dialog=o.first)}},hostAttrs:["ngSkipHydration","true"],features:[C],decls:6,vars:11,consts:[["dialog",""],[3,"id","ngStyle"],[1,"preforms-dialog-panel"],[1,"preforms-dialog-header"],[1,"preforms-dialog-content"],[3,"submittedData","fields"],["type","button","aria-label","Close dialog",1,"preforms-dialog-close-btn",3,"click"]],template:function(e,t){e&1&&(a(0,"dialog",1,0)(2,"div",2),x(3,cf,3,0,"div",3),a(4,"div",4)(5,"preforms",5),v("submittedData",function(i){return t.submit(i)}),l()()()()),e&2&&(N(X(6,mf,t.field.className)),c("id",t.field.id)("ngStyle",no(8,df,t.field.width||"350px",t.field.height||"250px")),s(3),w(t.field.closeBtn?3:-1),s(2),c("fields",t.field.fields))},dependencies:[q,J,xr,gl],styles:[".preforms-dialog[_ngcontent-%COMP%]{border:0;border-radius:var(--preforms-dialog-radius, var(--preforms-radius, .5rem));padding:0;max-width:var(--preforms-dialog-width, min(90vw, 500px));background:var(--preforms-surface, Canvas);color:inherit;box-shadow:var(--preforms-shadow, 0 8px 24px rgba(0, 0, 0, .2));max-height:90vh;overflow:hidden}.preforms-dialog-panel[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%;background:var(--preforms-surface, Canvas)}.preforms-dialog-header[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;padding:var(--preforms-control-pad, .5rem)}.preforms-dialog-close-btn[_ngcontent-%COMP%]{width:2rem;height:2rem;border:0;border-radius:var(--preforms-pill-radius, 999px);background:transparent;cursor:pointer;display:grid;place-items:center;color:inherit;font:inherit;line-height:1}.preforms-dialog-content[_ngcontent-%COMP%]{padding:var(--preforms-gap, 1rem);flex:1;overflow:auto}.preforms-dialog[_ngcontent-%COMP%]::backdrop{background:var(--preforms-backdrop, rgba(0, 0, 0, .45))}@media(forced-colors:active){.preforms-dialog[_ngcontent-%COMP%]{border:1px solid CanvasText}}"]})),S([Vr("openDialog")],pt.prototype,"handleOpen",1),S([Vr("closeDialog")],pt.prototype,"handleClose",1),pt=S([D({component:"dialog"})],pt);function pf(r,n){if(r&1&&E(0,"preforms-error-summary-panel",0),r&2){let e=f();c("errors",e.service.summary())("title",e.field.title??"There is a problem")}}var Zt=class extends A{service=p(je)};_(Zt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Zt)))(t||Zt)}})()),_(Zt,"\u0275cmp",u({type:Zt,selectors:[["preforms-error-summary"]],features:[C],decls:1,vars:1,consts:[[3,"errors","title"]],template:function(e,t){e&1&&x(0,pf,1,2,"preforms-error-summary-panel",0),e&2&&w(t.service.summary().length?0:-1)},dependencies:[Ai],encapsulation:2,changeDetection:0})),Zt=S([D({component:"error-summary"})],Zt);var Xt=class extends A{};_(Xt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(Xt)))(t||Xt)}})()),_(Xt,"\u0275cmp",u({type:Xt,selectors:[["preforms-fieldset"]],features:[C],decls:4,vars:6,consts:[["preformsIconSlot","label",3,"field"],[3,"fields","control"]],template:function(e,t){e&1&&(a(0,"fieldset")(1,"legend",0),d(2),l(),E(3,"preforms-field-group",1),l()),e&2&&(N(t.field.className),s(),c("field",t.field),s(),h(t.field.label),s(),c("fields",t.field.fields)("control",t.control))},dependencies:[q,ve,Vt],styles:["fieldset[_ngcontent-%COMP%]{margin:0;padding:var(--preforms-gap, 1rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}.preforms-card[_ngcontent-%COMP%]{margin-block-end:var(--preforms-gap, 1rem);padding:0}.preforms-card[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{float:inline-start;box-sizing:border-box;width:100%;padding:var(--preforms-card-header-pad, .7rem 1rem);border-block-end:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-start-start-radius:inherit;border-start-end-radius:inherit;background:var(--preforms-card-header, color-mix(in srgb, currentColor 5%, transparent));color:inherit;font-weight:700}.preforms-card[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%] + *[_ngcontent-%COMP%]{display:block;clear:both;padding:var(--preforms-card-body-pad, .75rem)}legend[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}"]})),Xt=S([D({component:"fieldset"})],Xt);function uf(r,n){if(r&1&&(a(0,"li",4),d(1),l()),r&2){let e=n.$implicit;s(),h(e.name)}}function ff(r,n){if(r&1){let e=G();a(0,"button",6),v("click",function(){j(e);let o=f(2);return H(o.clear())}),d(1,"Clear"),l()}}function gf(r,n){if(r&1&&(a(0,"ul",3),P(1,uf,2,1,"li",4,ue),l(),x(3,ff,2,0,"button",5)),r&2){let e=f();s(),O(e.chosen),s(2),w(!e.control.disabled&&!e.isReadonly?3:-1)}}var en=class extends wi{};_(en,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(en)))(t||en)}})()),_(en,"\u0275cmp",u({type:en,selectors:[["preforms-file"]],features:[C],decls:4,vars:11,consts:[["native",""],[3,"field","control","error"],["type","file",1,"preforms-input",3,"change","blur","preformsFocused","id","name","preformsAria","disabled"],[1,"preforms-file-list"],[1,"preforms-file-name"],["type","button",1,"preforms-file-clear"],["type","button",1,"preforms-file-clear",3,"click"]],template:function(e,t){if(e&1){let o=G();a(0,"preforms-form-field",1)(1,"input",2,0),v("change",function(){j(o);let m=Be(2);return H(t.choose(m.files))})("blur",function(){return t.control.markAsTouched()}),l(),x(3,gf,4,1),l()}e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("name",t.field.name)("preformsAria",t.field.aria)("disabled",t.control.disabled||t.isReadonly),M("accept",t.field.accept||null)("multiple",t.field.multiple?"":null),s(2),w(t.chosen.length?3:-1))},dependencies:[we,dt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),en=S([D({component:"file"})],en);function bf(r,n){if(r&1&&(E(0,"input",3),a(1,"output",4),d(2),l()),r&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("name",e.field.name)("preformsAria",e.field.aria)("formControl",e.control),M("min",e.field.min)("max",e.field.max)("step",e.field.step),s(),M("for",e.field.id),s(),h(e.control.value)}}function hf(r,n){if(r&1&&E(0,"input",1),r&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("type",e.field.type||"text")("name",e.field.name)("preformsAria",e.field.aria)("formControl",e.control)("readOnly",e.isReadonly),M("list",e.listName)("multiple",e.field.multiple?"":null)("spellcheck",e.field.spellcheck)("placeholder",e.field.placeholder)("autocomplete",e.field.autocomplete)}}function yf(r,n){if(r&1&&(a(0,"option",5),d(1),l()),r&2){let e=n.$implicit;c("value",e.value),s(),ne(" ",e.label," ")}}function vf(r,n){if(r&1&&(a(0,"datalist",2),P(1,yf,2,2,"option",5,ue),l()),r&2){let e=f();c("id",e.listName),s(),O(e.flatOptions)}}var tn=class extends A{get flatOptions(){return Vn(this.field.options)}get listName(){return this.field.options?`${this.field.id}-list`:void 0}};_(tn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(tn)))(t||tn)}})()),_(tn,"\u0275cmp",u({type:tn,selectors:[["preforms-input"]],features:[C],decls:4,vars:5,consts:[[3,"field","control","error"],[1,"preforms-input",3,"preformsFocused","id","type","name","preformsAria","formControl","readOnly"],[1,"preforms-datalist",3,"id"],["type","range",1,"preforms-input",3,"preformsFocused","id","name","preformsAria","formControl"],[1,"preforms-range-value"],[1,"preforms-datalist-option",3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),x(1,bf,3,10)(2,hf,1,12,"input",1),x(3,vf,3,1,"datalist",2),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),w(t.field.type==="range"?1:2),s(2),w(t.field.options?3:-1))},dependencies:[we,Gt,q,Fr,kr,An,zl,Qe,Ze,dt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),tn=S([D({component:"input"})],tn);function _f(r,n){if(r&1&&(a(0,"span",2),d(1),l()),r&2){let e=f();s(),h(e.symbol.symbol)}}function Cf(r,n){if(r&1&&(a(0,"span",2),d(1),l()),r&2){let e=f();s(),h(e.symbol.symbol)}}var nn=class extends ki{};_(nn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(nn)))(t||nn)}})()),_(nn,"\u0275cmp",u({type:nn,selectors:[["preforms-money"]],features:[C],decls:5,vars:13,consts:[[3,"field","control","error"],[1,"preforms-money"],[1,"preforms-money-symbol"],["type","text","inputmode","decimal","autocomplete","off",1,"preforms-input","preforms-money-input",3,"input","focus","blur","preformsFocused","id","preformsAria","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1),x(2,_f,2,1,"span",2),a(3,"input",3),v("input",function(i){return t.type(i.target.value)})("focus",function(){return t.focus()})("blur",function(){return t.blur()}),l(),x(4,Cf,2,1,"span",2),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(2),w(t.symbol.before?2:-1),s(),c("preformsFocused",t.field)("id",t.field.id)("preformsAria",t.field.aria)("value",t.shown())("disabled",t.control.disabled),M("name",t.field.name)("readonly",t.isReadonly?"":null)("placeholder",t.field.placeholder),s(),w(t.symbol.before?-1:4))},dependencies:[we,dt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-money[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.5rem}.preforms-money-input[_ngcontent-%COMP%]{min-inline-size:0;text-align:end}"]})),nn=S([D({component:"money"})],nn);function xf(r,n){if(r&1){let e=G();a(0,"input",4,0),v("input",function(o){let i=j(e).$index,m=f();return H(m.type(i,o.target))})("keydown",function(o){let i=j(e).$index,m=f();return H(m.press(i,o))})("paste",function(o){let i=j(e).$index,m=f();return H(m.paste(i,o))})("focus",function(o){return o.target.select()}),l()}if(r&2){let e=n.$implicit,t=n.$index,o=f();c("type",o.field.masked?"password":"text")("id",t===0?o.field.id:o.field.id+"-"+t)("value",e)("disabled",o.control.disabled),M("inputmode",o.field.numeric?"numeric":"text")("autocomplete",t===0?"one-time-code":"off")("aria-label",o.field.label+", "+(o.field.numeric?"digit":"character")+" "+(t+1)+" of "+o.chars().length)("readonly",o.isReadonly?"":null)}}var rn=class extends Mi{};_(rn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(rn)))(t||rn)}})()),_(rn,"\u0275cmp",u({type:rn,selectors:[["preforms-otp"]],features:[C],decls:4,vars:4,consts:[["box",""],[3,"field","control","error"],["role","group",1,"preforms-otp"],[1,"preforms-input","preforms-otp-box",3,"type","id","value","disabled"],[1,"preforms-input","preforms-otp-box",3,"input","keydown","paste","focus","type","id","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",1)(1,"div",2),P(2,xf,2,8,"input",3,ue),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),M("aria-label",t.field.label),s(),O(t.chars()))},dependencies:[we],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-otp[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem}.preforms-otp-box[_ngcontent-%COMP%]{inline-size:2.5rem;min-inline-size:0;padding-inline:0;text-align:center}"]})),rn=S([D({component:"otp"})],rn);var wf=(r,n)=>n.code;function Ef(r,n){if(r&1&&(a(0,"option",3),d(1),l()),r&2){let e=n.$implicit,t=f();c("value",e.code)("selected",e.code===t.country()),s(),yr(" ",e.name," (+",e.dial,") ")}}var on=class extends Ei{};_(on,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(on)))(t||on)}})()),_(on,"\u0275cmp",u({type:on,selectors:[["preforms-phone"]],features:[C],decls:6,vars:14,consts:[[3,"field","control","error"],[1,"preforms-phone"],["aria-label","Country calling code",1,"preforms-select-field","preforms-phone-country",3,"change","id","disabled"],[3,"value","selected"],["type","tel",1,"preforms-input","preforms-phone-number",3,"input","preformsFocused","id","preformsAria","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1)(2,"select",2),v("change",function(i){return t.pick(i.target.value)}),P(3,Ef,2,4,"option",3,wf),l(),a(5,"input",4),v("input",function(i){return t.type(i.target.value)}),l()()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(2),c("id",t.field.id+"-country")("disabled",t.control.disabled||t.isReadonly),s(),O(t.countries),s(2),c("preformsFocused",t.field)("id",t.field.id)("preformsAria",t.field.aria)("value",t.national())("disabled",t.control.disabled),M("name",t.field.name)("readonly",t.isReadonly?"":null)("placeholder",t.field.placeholder)("autocomplete","tel-national"))},dependencies:[we,dt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-phone[_ngcontent-%COMP%]{display:inline-flex;gap:var(--preforms-gap, 1rem)}.preforms-phone-country[_ngcontent-%COMP%]{inline-size:11rem;min-inline-size:0}.preforms-phone-number[_ngcontent-%COMP%]{min-inline-size:0}"]})),on=S([D({component:"phone"})],on);var Ff=r=>["preforms-choice",r];function kf(r,n){if(r&1&&(a(0,"label"),E(1,"input",7),a(2,"span",8),d(3),l(),a(4,"span",9),d(5),l()()),r&2){let e=n.$implicit,t=n.$index,o=n.$index,i=f();N(X(11,Ff,i.field.className)),s(),c("preformsFocused",o===0?i.field:null)("id",t===0?i.field.id:i.field.id+"-"+t)("name",i.field.key)("value",e.value)("formControl",i.control),M("aria-invalid",i.error?"true":null)("aria-describedby",i.describedBy),s(2),h(e.label),s(2),h(e.description)}}function Mf(r,n){if(r&1&&(a(0,"small",3),d(1),l()),r&2){let e=f();c("id",e.hintId),s(),ne(" ",e.field.hint," ")}}function Tf(r,n){if(r&1&&(a(0,"small",5),d(1),l()),r&2){let e=f();c("id",e.errorId),s(),ne(" ",e.error," ")}}function Sf(r,n){if(r&1&&(a(0,"small",6),d(1),l()),r&2){let e=f();s(),h(e.checkingText)}}var an=class extends A{get flatOptions(){return Vn(this.field.options)}};_(an,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(an)))(t||an)}})()),_(an,"\u0275cmp",u({type:an,selectors:[["preforms-radio"]],features:[C],decls:9,vars:5,consts:[[1,"preforms-radio-group","preforms-choice-group"],["preformsIconSlot","label",1,"preforms-radio-field-header",3,"field"],[3,"class"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"],["type","radio",3,"preformsFocused","id","name","value","formControl"],[1,"preforms-radio-label"],[1,"preforms-radio-description"]],template:function(e,t){e&1&&(a(0,"fieldset",0)(1,"legend",1),d(2),l(),P(3,kf,6,13,"label",2,ue),x(5,Mf,2,2,"small",3),a(6,"span",4),x(7,Tf,2,2,"small",5)(8,Sf,2,1,"small",6),l()()),e&2&&(M("aria-busy",t.busy||null),s(),c("field",t.field),s(),ne(" ",t.field.label," "),s(),O(t.flatOptions),s(2),w(t.field.hint?5:-1),s(2),w(t.error?7:t.checking?8:-1))},dependencies:[q,An,Bl,Qe,Ze,fe,Vt],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),an=S([D({component:"radio"})],an);function If(r,n){if(r&1){let e=G();a(0,"label",3)(1,"input",4),v("click",function(){let o=j(e).$implicit,i=f();return H(i.pick(o))}),l(),a(2,"span",5),d(3,"\u2605"),l(),a(4,"span",6),d(5),l()()}if(r&2){let e=n.$implicit,t=f();ie("preforms-star-filled",e<=(t.value()??0)),s(),c("name",t.field.id)("value",e)("id",e===1?t.field.id:null)("checked",e===t.value())("disabled",t.control.disabled),s(4),yr("",e," of ",t.field.max)}}var sn=class extends Fi{};_(sn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(sn)))(t||sn)}})()),_(sn,"\u0275cmp",u({type:sn,selectors:[["preforms-rating"]],features:[C],decls:4,vars:4,consts:[[3,"field","control","error"],["role","radiogroup",1,"preforms-rating"],[1,"preforms-star",3,"preforms-star-filled"],[1,"preforms-star"],["type","radio",1,"preforms-star-input",3,"click","name","value","id","checked","disabled"],["aria-hidden","true",1,"preforms-star-glyph"],[1,"preforms-star-text"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1),P(2,If,6,9,"label",2,Fe),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),M("aria-label",t.field.label),s(),O(t.stars))},dependencies:[we],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-rating[_ngcontent-%COMP%]{display:inline-flex;gap:.125rem}.preforms-star[_ngcontent-%COMP%]{position:relative;cursor:pointer;font-size:1.75rem;line-height:1;color:var(--preforms-star-off, #9ca3af)}.preforms-star-filled[_ngcontent-%COMP%]{color:var(--preforms-star-on, #f59e0b)}.preforms-star-input[_ngcontent-%COMP%]{position:absolute;inset:0;margin:0;opacity:0;cursor:inherit}.preforms-star-input[_ngcontent-%COMP%]:focus-visible + .preforms-star-glyph[_ngcontent-%COMP%]{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px;border-radius:2px}.preforms-star-text[_ngcontent-%COMP%]{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)}"]})),sn=S([D({component:"rating"})],sn);var Af=(r,n)=>n.value;function Df(r,n){if(r&1){let e=G();a(0,"button",7),v("click",function(){j(e);let o=f().$implicit,i=f(2);return H(i.remove(o.value))}),d(1," \xD7 "),l()}if(r&2){let e=f().$implicit;M("aria-label","Remove "+e.label)}}function Pf(r,n){if(r&1&&(a(0,"li",4)(1,"span",5),d(2),l(),x(3,Df,2,1,"button",6),l()),r&2){let e=n.$implicit,t=f(2);s(2),h(e.label),s(),w(!t.isReadonly&&t.control.enabled?3:-1)}}function Of(r,n){if(r&1&&(a(0,"ul",1),P(1,Pf,4,2,"li",4,Af),l()),r&2){let e=f();s(),O(e.chips)}}function Rf(r,n){if(r&1&&(a(0,"option",9),d(1),l()),r&2){let e=n.$implicit;c("ngValue",e.value),s(),h(e.label)}}function Nf(r,n){if(r&1&&(a(0,"optgroup",8),P(1,Rf,2,2,"option",9,ue),l()),r&2){let e=f().$implicit;c("label",e.label)("disabled",e.disabled),s(),O(e.options)}}function Lf(r,n){if(r&1&&(a(0,"option",9),d(1),l()),r&2){let e=f().$implicit;c("ngValue",e.value),s(),h(e.label)}}function $f(r,n){if(r&1&&x(0,Nf,3,2,"optgroup",8)(1,Lf,2,2,"option",9),r&2){let e=n.$implicit,t=f(2);w(t.isOptionGroup(e)?0:1)}}function Bf(r,n){if(r&1&&(a(0,"select",2),P(1,$f,2,1,null,null,ue),l()),r&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("formControl",e.control)("autofocus",e.field.autofocus),M("name",e.field.name)("size",e.field.size)("autocomplete",e.field.autocomplete)("aria-readonly",e.isReadonly||null),s(),O(e.field.options)}}function zf(r,n){if(r&1&&(a(0,"option",10),d(1),l()),r&2){let e=n.$implicit;c("value",e.value),s(),h(e.label)}}function Vf(r,n){if(r&1&&(a(0,"optgroup",8),P(1,zf,2,2,"option",10,ue),l()),r&2){let e=f().$implicit;c("label",e.label)("disabled",e.disabled),s(),O(e.options)}}function jf(r,n){if(r&1&&(a(0,"option",10),d(1),l()),r&2){let e=f().$implicit;c("value",e.value),s(),h(e.label)}}function Hf(r,n){if(r&1&&x(0,Vf,3,2,"optgroup",8)(1,jf,2,2,"option",10),r&2){let e=n.$implicit,t=f(2);w(t.isOptionGroup(e)?0:1)}}function Jf(r,n){if(r&1&&(a(0,"select",3),P(1,Hf,2,1,null,null,ue),l()),r&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("formControl",e.control)("autofocus",e.field.autofocus),M("name",e.field.name)("size",e.field.size)("autocomplete",e.field.autocomplete)("aria-readonly",e.isReadonly||null),s(),O(e.field.options)}}var ln=class extends A{changes=$(0);lifetime=p(qe);ngOnInit(){this.control.valueChanges.pipe(Ue(this.lifetime)).subscribe(()=>this.changes.update(n=>n+1))}isOptionGroup=kl;get chips(){this.changes();let n=Array.isArray(this.control.value)?this.control.value:[],e=new Map(Vn(this.field.options).map(t=>[t.value,t.label]));return n.map(t=>({value:t,label:String(e.get(t)??t)}))}remove(n){this.control.setValue(this.chips.filter(e=>e.value!==n).map(e=>e.value)),this.control.markAsDirty(),this.emit("change")}};_(ln,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(ln)))(t||ln)}})()),_(ln,"\u0275cmp",u({type:ln,selectors:[["preforms-select"]],features:[C],decls:4,vars:5,consts:[[3,"field","control","error"],[1,"preforms-chips"],["multiple","",1,"preforms-select-field",3,"preformsFocused","id","formControl","autofocus"],[1,"preforms-select-field",3,"preformsFocused","id","formControl","autofocus"],[1,"preforms-chip"],[1,"preforms-chip-label"],["type","button",1,"preforms-chip-remove"],["type","button",1,"preforms-chip-remove",3,"click"],[3,"label","disabled"],[3,"ngValue"],[3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),x(1,Of,3,0,"ul",1),x(2,Bf,3,8,"select",2)(3,Jf,3,8,"select",3),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),w(t.field.chips&&t.field.multiple&&t.chips.length?1:-1),s(),w(t.field.multiple?2:3))},dependencies:[q,Fr,kr,Jl,ql,Qe,Ze,we,Gt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-chips[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem;margin:0 0 .25rem;padding:0;list-style:none}.preforms-chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.25rem;padding-inline:.5rem;border-radius:1rem;background:var(--preforms-chip-bg, #e8eaf0);color:var(--preforms-chip-color, #1a1a1a)}.preforms-chip-remove[_ngcontent-%COMP%]{border:0;background:none;cursor:pointer;font:inherit;color:inherit}"]})),ln=S([D({component:"select"})],ln);var mn=class extends A{};_(mn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(mn)))(t||mn)}})()),_(mn,"\u0275cmp",u({type:mn,selectors:[["preforms-textarea"]],features:[C],decls:3,vars:15,consts:[[3,"field","control","error"],[1,"preforms-textarea",3,"preformsFocused","id","formControl","readonly","autofocus","spellcheck"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"textarea",1),d(2,"      "),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("formControl",t.control)("readonly",t.isReadonly)("autofocus",t.field.autofocus)("spellcheck",t.field.spellcheck),M("name",t.field.name)("rows",t.field.rows)("cols",t.field.cols)("wrap",t.field.wrap)("placeholder",t.field.placeholder)("autocapitalize",t.field.autocapitalize))},dependencies:[q,An,Qe,Ze,xr,we,Gt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),mn=S([D({component:"textarea"})],mn);var qf=r=>["preforms-choice","preforms-toggle",r];function Gf(r,n){if(r&1&&(a(0,"small",3),d(1),l()),r&2){let e=f();c("id",e.hintId),s(),h(e.field.hint)}}function Uf(r,n){if(r&1&&(a(0,"small",5),d(1),l()),r&2){let e=f();c("id",e.errorId),s(),h(e.error)}}function Wf(r,n){if(r&1&&(a(0,"small",6),d(1),l()),r&2){let e=f();s(),h(e.checkingText)}}var dn=class extends A{};_(dn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(dn)))(t||dn)}})()),_(dn,"\u0275cmp",u({type:dn,selectors:[["preforms-toggle"]],features:[C],decls:10,vars:13,consts:[["type","checkbox","role","switch",1,"preforms-toggle-input",3,"formControl","preformsFocused"],[1,"preforms-toggle-label"],[1,"preforms-toggle-description"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(a(0,"label"),E(1,"input",0),a(2,"span",1),d(3),l(),a(4,"span",2),d(5),l()(),x(6,Gf,2,2,"small",3),a(7,"span",4),x(8,Uf,2,2,"small",5)(9,Wf,2,1,"small",6),l()),e&2&&(N(X(11,qf,t.field.className)),s(),c("formControl",t.control)("preformsFocused",t.field),M("aria-readonly",t.isReadonly||null)("aria-invalid",t.error?"true":null)("aria-describedby",t.describedBy),s(2),h(t.field.label),s(2),h(t.field.description),s(),w(t.field.hint?6:-1),s(2),w(t.error?8:t.checking?9:-1))},dependencies:[q,Oo,Qe,Ze,fe],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}",".preforms-toggle-input[_ngcontent-%COMP%]{appearance:none;flex:none;box-sizing:border-box;inline-size:2.25em;block-size:1.25em;margin:0;border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-pill-radius, 999px);background-color:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));background-image:radial-gradient(circle closest-side,var(--preforms-surface, Canvas) 80%,transparent 85%);background-repeat:no-repeat;background-size:1.1em 1.1em;background-position:left .05em center;cursor:pointer;transition:background-color .15s,background-position .15s}.preforms-toggle-input[_ngcontent-%COMP%]:checked{border-color:var(--preforms-accent, AccentColor);background-color:var(--preforms-accent, AccentColor);background-position:right .05em center}.preforms-toggle-input[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:2px}.preforms-toggle-input[_ngcontent-%COMP%]:disabled{cursor:not-allowed;opacity:.5}.preforms-toggle-input[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}@media(prefers-reduced-motion:reduce){.preforms-toggle-input[_ngcontent-%COMP%]{transition:none}}@media(forced-colors:active){.preforms-toggle-input[_ngcontent-%COMP%]{forced-color-adjust:none;border-color:CanvasText;background-color:Canvas;background-image:radial-gradient(circle closest-side,CanvasText 80%,transparent 85%)}.preforms-toggle-input[_ngcontent-%COMP%]:checked{border-color:Highlight;background-color:Highlight;background-image:radial-gradient(circle closest-side,HighlightText 80%,transparent 85%)}}"]})),dn=S([D({component:"toggle"})],dn);function Kf(r,n){if(r&1&&(R(0,"button",0),d(1),B()),r&2){let e=f();M("title",e.title)("command",e.command)("commandfor",e.commandFor),s(),ne(" ",e.name," ")}}function Yf(r,n){if(r&1&&(R(0,"span",1),d(1),B()),r&2){let e=f();M("title",e.title),s(),h(e.name)}}var Pi=class r extends Si{static \u0275fac=(()=>{let n;return function(t){return(n||(n=F(r)))(t||r)}})();static \u0275cmp=u({type:r,selectors:[["preforms-icon-view"]],features:[C],decls:2,vars:1,consts:[["type","button",1,"preforms-icon"],[1,"preforms-icon"]],template:function(e,t){e&1&&x(0,Kf,2,4,"button",0)(1,Yf,2,2,"span",1),e&2&&w(t.interactive?0:1)},styles:["button.preforms-icon[_ngcontent-%COMP%]{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}"]})};var Qf=r=>["preforms-choice",r];function Zf(r,n){if(r&1&&(a(0,"small",3),d(1),l()),r&2){let e=f();c("id",e.hintId),s(),h(e.field.hint)}}function Xf(r,n){if(r&1&&(a(0,"small",5),d(1),l()),r&2){let e=f();c("id",e.errorId),s(),h(e.error)}}function eg(r,n){if(r&1&&(a(0,"small",6),d(1),l()),r&2){let e=f();s(),h(e.checkingText)}}var cn=class extends A{};_(cn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(cn)))(t||cn)}})()),_(cn,"\u0275cmp",u({type:cn,selectors:[["preforms-checkbox"]],features:[C],decls:10,vars:13,consts:[["type","checkbox",3,"formControl","preformsFocused"],[1,"preforms-checkbox-label"],[1,"preforms-checkbox-description"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(a(0,"label"),E(1,"input",0),a(2,"span",1),d(3),l(),a(4,"span",2),d(5),l()(),x(6,Zf,2,2,"small",3),a(7,"span",4),x(8,Xf,2,2,"small",5)(9,eg,2,1,"small",6),l()),e&2&&(N(X(11,Qf,t.field.className)),s(),c("formControl",t.control)("preformsFocused",t.field),M("aria-readonly",t.isReadonly||null)("aria-invalid",t.error?"true":null)("aria-describedby",t.describedBy),s(2),h(t.field.label),s(2),h(t.field.description),s(),w(t.field.hint?6:-1),s(2),w(t.error?8:t.checking?9:-1))},dependencies:[q,Oo,Qe,Ze,fe],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),cn=S([D({component:"checkbox"})],cn);var pn=class extends A{get listName(){return this.field.options?`${this.field.id}-list`:void 0}};_(pn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(pn)))(t||pn)}})()),_(pn,"\u0275cmp",u({type:pn,selectors:[["preforms-number"]],features:[C],decls:2,vars:14,consts:[[3,"field","control","error"],["type","number",1,"preforms-input",3,"preformsFocused","id","name","preformsAria","formControl","readOnly","autofocus"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),E(1,"input",1),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("name",t.field.name)("preformsAria",t.field.aria)("formControl",t.control)("readOnly",t.isReadonly)("autofocus",!!t.field.autofocus),M("list",t.listName)("step",t.field.step)("placeholder",t.field.placeholder)("autocomplete",t.field.autocomplete))},dependencies:[we,Gt,q,An,$l,Qe,Ze,dt,fe],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),pn=S([D({component:"number"})],pn);var un=class extends Ti{};_(un,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(un)))(t||un)}})()),_(un,"\u0275cmp",u({type:un,selectors:[["preforms-output"]],features:[C],decls:4,vars:5,consts:[["aria-live","polite",3,"for"]],template:function(e,t){e&1&&(R(0,"label"),d(1),R(2,"output",0),d(3),B()()),e&2&&(N(t.field.className),s(),ne(" ",t.field.label," "),s(),$e("htmlFor",t.field.for.join(",")),s(),h(t.output))},dependencies:[q],encapsulation:2})),un=S([D({component:"output"})],un);var K=[cn,dn,Ut,tn,an,un,pt,Wt,ln,pn,Qt,Yt,mn,Xt,en,nn,rn,on,sn,ct,Kt,Zt];function Oi(){return[K,{provide:Hr,useValue:Pi}]}var Ri=class r{formChange=new I;fields=[new Ir({key:"items",label:"Shopping Cart",minItems:1,maxItems:8,addButton:!0,removeButton:!0,value:[{name:"Wireless Mouse",price:25,qty:1}],fields:[new zr({className:"cart-row",gap:"1rem",alignControls:!0,fields:[new z({key:"name",placeholder:"Product name",required:!0}),new Ce({key:"price",label:"Price",min:1,value:0,required:!0}),new Ce({key:"qty",label:"Qty",min:1,value:1,required:!0}),new tt({type:"button",label:"Comment",command:"show-modal",commandfor:"comment-dialog[$index]",className:"comment-btn"}),new Dn({key:"totalPrice",calculation:'"$"+(Number(price) * Number(qty)).toFixed(2)',for:["price","qty"],className:"subtotal"}),new On({id:"comment-dialog[$index]",width:"420px",height:"320px",fields:[new yt({key:"comment",rows:5}),new Ct([new Y("Save"),new tt({label:"Close",type:"button",command:"close",commandfor:"comment-dialog[$index]"})])]})],columns:"minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto 7rem"})],aggregates:[io.product({field:["price","qty"],value:2e3,operator:"lte",message:"total cannot exceed $2000"}),io.unique("name")]}),new It({label:"Summary"}),new Dn({key:"total",calculation:`
        "$" + items.reduce(
          (sum, i) => sum + (Number(i.price) * Number(i.qty)),
          0
        )
      `,for:["price[*]","qty[*]","items"]}),new Y({label:"Checkout",className:"checkout-btn"})];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-cart-builder"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[["className","cart-form",2,"max-width","900px",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],styles:[`.cart-form{max-width:900px}.cart-form .preforms-array-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem}.cart-form .preforms-array-label{margin:0;font-size:1.5rem;font-weight:700;letter-spacing:-.02em;color:var(--bright)}.cart-form .preforms-array-add{padding:.5rem 1rem;border:1px solid var(--preforms-accent);border-radius:var(--preforms-radius);background:var(--indigo-dim);color:var(--preforms-accent);font:inherit;font-weight:600;cursor:pointer;transition:background .15s}.cart-form .preforms-array-add:hover:not(:disabled){background:var(--preforms-accent);color:var(--preforms-on-accent)}.cart-form .preforms-array-add:disabled{opacity:.4;cursor:not-allowed}.cart-form .preforms-array-item{background:var(--surface);transition:border-color .15s}.cart-form .preforms-array-item:hover{border-color:var(--preforms-accent)}.cart-form .preforms-array-item .preforms-form-grid{--preforms-gap: 0}.cart-form .preforms-array-item .preforms-form-grid>div:last-child{display:contents}.cart-form .preforms-input{width:100%;min-width:0}.cart-form .preforms-form-field-label{display:block;margin-bottom:.375rem;font-weight:600}.cart-form .preforms-button.comment-btn{padding:var(--preforms-control-pad, .5rem) .875rem;border:1px solid var(--muted);border-radius:var(--preforms-radius);background:transparent;color:var(--body);font:inherit;cursor:pointer}.cart-form .preforms-button.comment-btn:hover{border-color:var(--preforms-accent);color:var(--bright)}.cart-form .subtotal{display:flex;flex-direction:column;align-items:flex-end;font-size:var(--preforms-font-size-sm, .85rem);color:var(--preforms-muted);white-space:nowrap}.cart-form .subtotal output{font-size:1.125rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--bright)}.cart-form .preforms-array-remove{margin-left:.5rem;border:0;background:transparent;color:var(--preforms-muted);font-size:1.125rem;cursor:pointer}.cart-form .preforms-array-remove:hover:not(:disabled){color:var(--preforms-danger)}.cart-form label.output{display:flex;justify-content:flex-end;align-items:baseline;gap:.75rem;margin:.5rem 0 1rem;color:var(--preforms-muted)}.cart-form label.output output{font-size:1.75rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--bright)}.cart-form preforms-button:has(.checkout-btn){display:block;text-align:right}.cart-form .preforms-button.checkout-btn{padding:.75rem 1.75rem;border:0;border-radius:var(--preforms-radius);background:var(--preforms-accent);color:var(--preforms-on-accent);font:inherit;font-weight:700;cursor:pointer;transition:transform .1s}.cart-form .preforms-button.checkout-btn:active{transform:scale(.97)}
`],encapsulation:2})};var Im={id:"cart-builder",title:"Dynamic FieldArray",description:`
  A realistic **dynamic shopping cart** built entirely with Preforms.

  This example demonstrates how to use **FieldArray**, **FormRow**, **OutputField** for real-time calculations, 
  and the powerful **aggregates** system to enforce business rules all declaratively.

Users can add up to 8 items, remove items, edit product names, prices, and quantities. Subtotals and the grand total update automatically. 
Validation prevents duplicate product names and ensures the cart total does not exceed $2000.
## Features Demonstrated
- Dynamic array of items with **add** and **remove** buttons
- Per-item real-time subtotal calculation
- Grand total calculation using JavaScript expressions
- Cross-item validation using **aggregates**
- Clean tabular layout with **FormRow**
- Initial value seeding
## How It Works
### 1 FieldArray
The FieldArray manages a dynamic list of cart items.
- minItems: 1 and maxItems: 8 enforce limits.
- addButton and removeButton provide built-in UI controls.
- value seeds the array with an initial item.

### 2. Per-Item Row (FormRow)
Each row contains:
- TextField for product name
- NumberField for price and quantity
- OutputField for subtotal (read-only)

Inside a row, the subtotal names the row's own fields directly (\`price\`, \`qty\`), and so does its **for** list.
### 3. Real-Time Calculations
- Subtotal (inside array): Number(price) * Number(qty)
- Grand Total (outside array): Uses .reduce() over all items with the **[*]** wildcard to watch every price and quantity.
The **for** property tells Preforms which fields should trigger recalculation.
### 4. Aggregates (Advanced Validation)
Aggregates let you define rules over the entire array without writing custom validators.
\`\`\`ts
TypeScriptaggregates: [
  {
    action: 'product',           // Special action: \u03A3(price \xD7 qty) across all items
    field: ['price', 'qty'],     // Fields to multiply per item
    value: 2000,
    operator: 'lte',             // \u2264
    message: 'Cart total cannot exceed $2000'
  },
  {
    action: 'unique',
    field: 'name',
    message: 'Product names must be unique'
  }
];
\`\`\`
**Supported Aggregate Actions**:
- "sum", "count", "avg" \u2014 standard numerical aggregations
- "product" \u2014 multiplies two fields per item then aggregates the results (ideal for price \xD7 quantity scenarios)
- "unique" \u2014 ensures all values in the specified field are distinct
`,category:"fields",docs:[ee("cookbook","Cookbook")],component:Ri,assets:[{label:"TS",language:"typescript",content:em},{label:"SCSS",language:"css",content:tm}]};var Am=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { UserName } from '@preforms/ts/semantic';
import { of } from 'rxjs';

@Component({
  selector: 'app-async-validate',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        if (url.includes('/check-username/')) {
          const value = url.split('/').pop();

          const errors = value === 'admin' ? { taken: { message: 'already taken' } } : null;

          return of([{ errors, id: 'username' }]);
        }

        return of([]);
      },
    },
  ],
})
export class AsyncValidationComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new UserName({
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.VALIDATE_ASYNC,
          fetchUrl: '/api/check-username/$value',
        },
      ],
      required: true,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var Ni=class r{formChange=new I;fields=[new Lr({triggers:[{on:"change",do:"validateAsync",fetchUrl:"/api/check-username/$value"}],required:!0}),new Y];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-async-validate"]],outputs:{formChange:"formChange"},features:[L([K,{provide:In,useValue:n=>{if(n.includes("/check-username/")){let t=n.split("/").pop()==="admin"?{taken:{message:"already taken"}}:null;return be([{errors:t,id:"username"}])}return be([])}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Dm={id:"async-validation",title:"Async Validation",description:`
Demonstrates how to use fetch triggers to perform asynchronous validation.
This example shows a username field that checks availability via an API endpoint
and displays validation hints dynamically.
  `,category:"validation",docs:[ee("cookbook","Cookbook")],component:Ni,assets:[{label:"TS",language:"typescript",content:Am}]};var Li=class r{formChange=new I;fields=[new z({key:"name",label:"Full name",placeholder:"John Doe",required:!0}),new nt({placeholder:"you@example.com"}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-basic-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[["errorSummary","",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Pm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

@Component({
  selector: 'app-basic-form',
  template: \` <preforms errorSummary (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class BasicFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [
    new TextField({
      key: 'name',
      label: 'Full name',
      placeholder: 'John Doe',
      required: true,
    }),

    new Email({
      placeholder: 'you@example.com',
    }),

    new Submit('Save'),
  ];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var Om={id:"basic-form",title:"Basic Form Example",description:"Minimal form with text and email fields to get started quickly.",category:"getting-started",docs:[ee("cookbook","Cookbook"),Ae("concepts","Concepts")],component:Li,assets:[{label:"TS",language:"typescript",content:Pm}]};var Rm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Confirm, Reset, Submit } from '@preforms/ts/buttons';
import { Fieldset, FormRow } from '@preforms/ts/layout';
import {
  Address,
  City,
  Country,
  Currency,
  DateOfBirth,
  Description,
  Email,
  FirstName,
  FullName,
  Gender,
  LastName,
  MiddleName,
  Name,
  Password,
  Telephone,
  PostalCode,
  State,
  Street,
  Timezone,
  UserName,
} from '@preforms/ts/semantic';

@Component({
  selector: 'app-common-fields',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class CommonFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new FormRow([new FirstName(), new MiddleName(), new LastName()]),

    new FullName(),
    new Name(),
    new UserName(),
    new Email(),
    new Password(),
    new Telephone(),
    new DateOfBirth(),
    new Gender(),
    new Fieldset({
      label: 'Address',
      fields: [new Address()],
    }),
    new Fieldset({
      label: 'Address composed',
      fields: [
        new Street({ id: 'composed-street' }),
        new City({ id: 'composed-city' }),
        new State({ id: 'composed-state' }),
        new PostalCode({ id: 'composed-postal-code' }),
        new Country({ id: 'composed-country' }),
      ],
    }),
    new Currency(),
    new Timezone('Europe/Oslo'),
    new Description(),

    new FormRow([new Submit(), new Reset(), new Confirm()]),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var $i=class r{formChange=new I;fields=[new Ct([new Zo,new ni,new ti]),new Xo,new ri,new Lr,new nt,new vt,new oi,new Yo,new ei,new _t({label:"Address",fields:[new Wo]}),new _t({label:"Address composed",fields:[new Nr({id:"composed-street"}),new Pr({id:"composed-city"}),new Rr({id:"composed-state"}),new Or({id:"composed-postal-code"}),new Dr({id:"composed-country"})]}),new Ko,new ii("Europe/Oslo"),new Qo,new Ct([new Y,new si,new ai])];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-common-fields"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Nm={id:"common-fields",title:"Common Fields",description:`Displays all the prebuilt common fields available in the library, including
    name, email, address, phone, date of birth, gender, currency, description, and action buttons.
    Ideal for reference and testing.`,category:"fields",docs:[Ae("field-matrix","Field matrix")],component:$i,assets:[{label:"TS",language:"typescript",content:Rm}]};var Lm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { DateField, NumberField } from '@preforms/ts/fields';
import { Email, Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-cross-validation-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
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
`;var Bi=class r{formChange=new I;fields=[new vt({minLength:8,hint:"At least 8 characters"}),new vt({key:"confirmPassword",label:"Confirm password",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"password",message:"must match password"}}]}),new nt({placeholder:"you@example.com"}),new nt({key:"confirmEmail",label:"Confirm Email",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"email",message:"must match email"}}]}),new or({key:"startDate",label:"Start date"}),new or({key:"endDate",label:"End date",triggers:[{on:"change",do:"validate",validation:{operator:"gt",compareTo:"startDate",message:"must be after start date"},source:["startDate","endDate"]}]}),new Ce({key:"orderAmount",label:"Order amount ($)",min:0}),new Ce({key:"discount",label:"Discount ($)",triggers:[{on:"blur",do:"validate",validation:{operator:"lt",compareTo:"orderAmount",message:"cannot exceed order amount"},source:["orderAmount","discount"]}]}),new Y("Create Account")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-cross-validation-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var $m={id:"cross-field-validation",title:"Cross Field Validation",description:"Demonstrates real-world validation scenarios such as password confirmation, email confirmation, date ranges, and order validation.",category:"validation",docs:[ee("cookbook","Cookbook")],component:Bi,assets:[{label:"TS",language:"typescript",content:Lm}]};var Bm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Password } from '@preforms/ts/semantic';
import { PasswordStrengthField } from './password-strength.field';
import { PasswordStenghtFieldComponent } from './password-strength';

@Component({
  selector: 'app-extensible-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS, PasswordStenghtFieldComponent],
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
`;var zm=`import { Component } from '@angular/core';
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
`;var Vm=`import { FixedTypeInputConfig } from '@preforms/ts';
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
`;var zi=class extends Ce{component="password-strength";low;high;optimum;constructor(n){super(n),this.low=n.low,this.high=n.high,this.optimum=n.optimum}};var xt=class extends A{hint="-";get score(){return this.control.value??0}handlePasswordChange(n){let e=this.calculateStrength(n.value);this.control.setValue(e,{emitEvent:!1}),this.hint=this.getHint(e)}calculateStrength(n){let e=0;return n?(n.length>=8&&e++,/[0-9]/.test(n)&&e++,/[A-Z]/.test(n)&&e++,/[^A-Za-z0-9]/.test(n)&&e++,Math.min(e,4)):0}getHint(n){return["Very weak","Weak","Okay","Good","Strong"][n]}};_(xt,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(xt)))(t||xt)}})()),_(xt,"\u0275cmp",u({type:xt,selectors:[["app-password-strength"]],features:[C],decls:5,vars:7,consts:[[1,"small",2,"margin-top","0.4rem"],[3,"min","max","value","low","high","optimum"],[1,"hint"]],template:function(e,t){e&1&&(R(0,"div",0),d(1," Strength: "),_n(2,"meter",1),R(3,"span",2),d(4),B()()),e&2&&(s(2),$e("min",t.field.min)("max",t.field.max)("value",t.score)("low",t.field.low)("high",t.field.high)("optimum",t.field.optimum),s(2),ne(" ",t.hint))},dependencies:[q],encapsulation:2})),S([jr({type:"input",field:"password"})],xt.prototype,"handlePasswordChange",1),xt=S([D({component:"password-strength"})],xt);var Vi=class r{formChange=new I;fields=[new vt({key:"password",hint:"At least 8 characters"}),new zi({key:"passwordStrength",min:0,max:4,low:1,high:4,optimum:4}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-extensible-form"]],outputs:{formChange:"formChange"},features:[L([K,xt])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var jm={id:"extensibility",title:"Custom Fields",description:"Shows custom fields like PasswordStrengthField and how to use the event system.",category:"customising",docs:[ee("cookbook","Cookbook")],component:Vi,assets:[{label:"TS",language:"typescript",content:Bm},{label:"Custom Component",language:"typescript",content:zm},{label:"Extened Field",language:"typescript",content:Vm}]};function so(r){return r.buttons===0||r.detail===0}function lo(r){let n=r.touches&&r.touches[0]||r.changedTouches&&r.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var rs;function Hm(){if(rs==null){let r=typeof document<"u"?document.head:null;rs=!!(r&&(r.createShadowRoot||r.attachShadow))}return rs}function os(r){if(Hm()){let n=r.getRootNode?r.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function is(){let r=typeof document<"u"&&document?document.activeElement:null;for(;r&&r.shadowRoot;){let n=r.shadowRoot.activeElement;if(n===r)break;r=n}return r}function wn(r){return r.composedPath?r.composedPath()[0]:r.target}var as;try{as=typeof Intl<"u"&&Intl.v8BreakIterator}catch{as=!1}var He=(()=>{class r{_platformId=p(wo);isBrowser=this._platformId?Mo(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||as)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var mo;function Jm(){if(mo==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>mo=!0}))}finally{mo=mo||!1}return mo}function Gr(r){return Jm()?r:!!r.capture}function ji(r,n=0){return qm(r)?Number(r):arguments.length===2?n:0}function qm(r){return!isNaN(parseFloat(r))&&!isNaN(Number(r))}function fn(r){return r instanceof le?r.nativeElement:r}var Gm=new se("cdk-input-modality-detector-options"),Um={ignoreKeys:[18,17,224,91,16]},Wm=650,ss={passive:!0,capture:!0},Km=(()=>{class r{_platform=p(He);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Xr(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=wn(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Wm||(this._modality.next(so(e)?"keyboard":"mouse"),this._mostRecentTarget=wn(e))};_onTouchstart=e=>{if(lo(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=wn(e)};constructor(){let e=p(he),t=p(Ne),o=p(Gm,{optional:!0});if(this._options=g(g({},Um),o),this.modalityDetected=this._modality.pipe(Co(1)),this.modalityChanged=this.modalityDetected.pipe(Ra()),this._platform.isBrowser){let i=p(nr).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[i.listen(t,"keydown",this._onKeydown,ss),i.listen(t,"mousedown",this._onMousedown,ss),i.listen(t,"touchstart",this._onTouchstart,ss)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),co=(function(r){return r[r.IMMEDIATE=0]="IMMEDIATE",r[r.EVENTUAL=1]="EVENTUAL",r})(co||{}),Ym=new se("cdk-focus-monitor-default-options"),Hi=Gr({passive:!0,capture:!0}),ar=(()=>{class r{_ngZone=p(he);_platform=p(He);_inputModalityDetector=p(Km);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=p(Ne);_stopInputModalityDetector=new ce;constructor(){let e=p(Ym,{optional:!0});this._detectionMode=e?.detectionMode||co.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=wn(e);for(let o=t;o;o=o.parentElement)e.type==="focus"?this._onFocus(e,o):this._onBlur(e,o)};monitor(e,t=!1){let o=fn(e);if(!this._platform.isBrowser||o.nodeType!==1)return be();let i=os(o)||this._document,m=this._elementInfo.get(o);if(m)return t&&(m.checkChildren=!0),m.subject;let b={checkChildren:t,subject:new ce,rootNode:i};return this._elementInfo.set(o,b),this._registerGlobalListeners(b),b.subject}stopMonitoring(e){let t=fn(e),o=this._elementInfo.get(t);o&&(o.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(o))}focusVia(e,t,o){let i=fn(e),m=this._document.activeElement;i===m?this._getClosestElementsInfo(i).forEach(([b,V])=>this._originChanged(b,t,V)):(this._setOrigin(t),typeof i.focus=="function"&&i.focus(o))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===co.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle("cdk-focused",!!t),e.classList.toggle("cdk-touch-focused",t==="touch"),e.classList.toggle("cdk-keyboard-focused",t==="keyboard"),e.classList.toggle("cdk-mouse-focused",t==="mouse"),e.classList.toggle("cdk-program-focused",t==="program")}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&t,this._detectionMode===co.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?Wm:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(e,t){let o=this._elementInfo.get(t),i=wn(e);!o||!o.checkChildren&&t!==i||this._originChanged(t,this._getFocusOrigin(i),o)}_onBlur(e,t){let o=this._elementInfo.get(t);!o||o.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(o,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,o=this._rootNodeFocusListenerCount.get(t)||0;o||this._ngZone.runOutsideAngular(()=>{t.addEventListener("focus",this._rootNodeFocusAndBlurListener,Hi),t.addEventListener("blur",this._rootNodeFocusAndBlurListener,Hi)}),this._rootNodeFocusListenerCount.set(t,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(ze(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let o=this._rootNodeFocusListenerCount.get(t);o>1?this._rootNodeFocusListenerCount.set(t,o-1):(t.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Hi),t.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Hi),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,o){this._setClasses(e,t),this._emitOrigin(o,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((o,i)=>{(i===e||o.checkChildren&&i.contains(e))&&t.push([i,o])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:o}=this._inputModalityDetector;if(o!=="mouse"||!t||t===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let i=e.labels;if(i){for(let m=0;m<i.length;m++)if(i[m].contains(t))return!0}return!1}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),ls=(()=>{class r{_elementRef=p(le);_focusMonitor=p(ar);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new I;constructor(){}get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let e=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(e,e.nodeType===1&&e.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(t=>{this._focusOrigin=t,this.cdkFocusChange.emit(t)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return r})();var Ji=new WeakMap,Ln=(()=>{class r{_appRef;_injector=p(ft);_environmentInjector=p($a);load(e){let t=this._appRef=this._appRef||this._injector.get(ja),o=Ji.get(t);o||(o={loaders:new Set,refs:[]},Ji.set(t,o),t.onDestroy(()=>{Ji.get(t)?.refs.forEach(i=>i.destroy()),Ji.delete(t)})),o.loaders.has(e)||(o.loaders.add(e),o.refs.push(Ja(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Qm=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(t,o){},styles:[`.cdk-visually-hidden{border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;outline:0;-webkit-appearance:none;-moz-appearance:none;left:0}[dir=rtl] .cdk-visually-hidden{left:auto;right:0}
`],encapsulation:2,changeDetection:0})}return r})(),qi;function lg(){if(qi===void 0&&(qi=null,typeof window<"u")){let r=window;r.trustedTypes!==void 0&&(qi=r.trustedTypes.createPolicy("angular#components",{createHTML:n=>n}))}return qi}function Ur(r){return lg()?.createHTML(r)||r}var Zm=new Set,sr,ms=(()=>{class r{_platform=p(He);_nonce=p(Zs,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):dg}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&mg(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();function mg(r,n){if(!Zm.has(r))try{sr||(sr=document.createElement("style"),n&&sr.setAttribute("nonce",n),sr.setAttribute("type","text/css"),document.head.appendChild(sr)),sr.sheet&&(sr.sheet.insertRule(`@media ${r} {body{ }}`,0),Zm.add(r))}catch(e){console.error(e)}}function dg(r){return{matches:r==="all"||r==="",media:r,addListener:()=>{},removeListener:()=>{}}}function cg(r){if(r.type==="characterData"&&r.target instanceof Comment)return!0;if(r.type==="childList"){for(let n=0;n<r.addedNodes.length;n++)if(!(r.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<r.removedNodes.length;n++)if(!(r.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var pg=(()=>{class r{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),ug=(()=>{class r{_mutationObserverFactory=p(pg);_observedElements=new Map;_ngZone=p(he);constructor(){}ngOnDestroy(){this._observedElements.forEach((e,t)=>this._cleanupObserver(t))}observe(e){let t=fn(e);return new Bn(o=>{let m=this._observeElement(t).pipe(Ft(b=>b.filter(V=>!cg(V))),Ke(b=>!!b.length)).subscribe(b=>{this._ngZone.run(()=>{o.next(b)})});return()=>{m.unsubscribe(),this._unobserveElement(t)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let t=new ce,o=this._mutationObserverFactory.create(i=>t.next(i));o&&o.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:o,stream:t,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:t,stream:o}=this._observedElements.get(e);t&&t.disconnect(),o.complete(),this._observedElements.delete(e)}}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),Xm=(()=>{class r{_contentObserver=p(ug);_elementRef=p(le);event=new I;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=ji(e),this._subscribe()}_debounce;_currentSubscription=null;constructor(){}ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(ur(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",re],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return r})();var ds={},lr=class r{_appId=p(Ys);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){return this._appId!=="ng"&&(n+=this._appId),ds.hasOwnProperty(n)||(ds[n]=0),`${n}${e?r._infix+"-":""}${ds[n]++}`}static \u0275fac=function(e){return new(e||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})};var fg=200,Gi=class{_letterKeyStream=new ce;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new ce;selectedItem=this._selectedItem;constructor(n,e){let t=typeof e?.debounceInterval=="number"?e.debounceInterval:fg;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(fr(e=>this._pressedLetters.push(e)),ur(n),Ke(()=>this._pressedLetters.length>0),Ft(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let o=(this._selectedItemIndex+t)%this._items.length,i=this._items[o];if(!this._skipPredicateFn?.(i)&&i.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(i);break}}this._pressedLetters=[]})}};function Wr(r,...n){return n.length?n.some(e=>r[e]):r.altKey||r.shiftKey||r.ctrlKey||r.metaKey}var Ui=class{_items;_activeItemIndex=$(-1);_activeItem=$(null);_wrap=!1;_typeaheadSubscription=st.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof kn?this._itemChangesSubscription=n.changes.subscribe(t=>this._itemsChanged(t.toArray())):Va(n)&&(this._effectRef=lt(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new ce;change=new ce;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Gi(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,o=["altKey","ctrlKey","metaKey","shiftKey"].every(i=>!n[i]||this._allowedModifierKeys.indexOf(i)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&o){this.setNextItemActive();break}else return;case 38:if(this._vertical&&o){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&o){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&o){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&o){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&o){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(i>0?i:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()+this._pageUpAndDown.delta,m=this._getItemsArray().length;this._setActiveItemByIndex(i<m?i:m-1,-1);break}else return;default:(o||Wr(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),t=typeof n=="number"?n:e.indexOf(n),o=e[t];this._activeItem.set(o??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let o=(this._activeItemIndex()+n*t+e.length)%e.length,i=e[o];if(!this._skipPredicateFn(i)){this.setActiveItem(o);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let t=this._getItemsArray();if(t[n]){for(;this._skipPredicateFn(t[n]);)if(n+=e,!t[n])return;this.setActiveItem(n)}}_getItemsArray(){return Va(this._items)?this._items():this._items instanceof kn?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let t=n.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var mr=class extends Ui{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var En=(function(r){return r[r.NORMAL=0]="NORMAL",r[r.NEGATED=1]="NEGATED",r[r.INVERTED=2]="INVERTED",r})(En||{}),Wi,dr;function ed(){if(dr==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return dr=!1,dr;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)dr=!0;else{let r=Element.prototype.scrollTo;r?dr=!/\{\s*\[native code\]\s*\}/.test(r.toString()):dr=!1}}return dr}function Kr(){if(typeof document!="object"||!document)return En.NORMAL;if(Wi==null){let r=document.createElement("div"),n=r.style;r.dir="rtl",n.width="1px",n.overflow="auto",n.visibility="hidden",n.pointerEvents="none",n.position="absolute";let e=document.createElement("div"),t=e.style;t.width="2px",t.height="1px",r.appendChild(e),document.body.appendChild(r),Wi=En.NORMAL,r.scrollLeft===0&&(r.scrollLeft=1,Wi=r.scrollLeft===0?En.NEGATED:En.INVERTED),r.remove()}return Wi}var gg=new se("MATERIAL_ANIMATIONS"),td=null;function bg(){return p(gg,{optional:!0})?.animationsDisabled||p(Qs,{optional:!0})==="NoopAnimations"?"di-disabled":(td??=p(ms).matchMedia("(prefers-reduced-motion)").matches,td?"reduced-motion":"enabled")}function gn(){return bg()!=="enabled"}var bn=(function(r){return r[r.FADING_IN=0]="FADING_IN",r[r.VISIBLE=1]="VISIBLE",r[r.FADING_OUT=2]="FADING_OUT",r[r.HIDDEN=3]="HIDDEN",r})(bn||{}),cs=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=bn.HIDDEN;constructor(n,e,t,o=!1){this._renderer=n,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}},nd=Gr({passive:!0,capture:!0}),ps=class{_events=new Map;addHandler(n,e,t,o){let i=this._events.get(e);if(i){let m=i.get(t);m?m.add(o):i.set(t,new Set([o]))}else this._events.set(e,new Map([[t,new Set([o])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,nd)})}removeHandler(n,e,t){let o=this._events.get(n);if(!o)return;let i=o.get(e);i&&(i.delete(t),i.size===0&&o.delete(e),o.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,nd)))}_delegateEventHandler=n=>{let e=wn(n);e&&this._events.get(n.type)?.forEach((t,o)=>{(o===e||o.contains(e))&&t.forEach(i=>i.handleEvent(n))})}},po={enterDuration:225,exitDuration:150},hg=800,rd=Gr({passive:!0,capture:!0}),od=["mousedown","touchstart"],id=["mouseup","mouseleave","touchend","touchcancel"],yg=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(t,o){},styles:[`.mat-ripple{overflow:hidden;position:relative}.mat-ripple:not(:empty){transform:translateZ(0)}.mat-ripple.mat-ripple-unbounded{overflow:visible}.mat-ripple-element{position:absolute;border-radius:50%;pointer-events:none;transition:opacity,transform 0ms cubic-bezier(0, 0, 0.2, 1);transform:scale3d(0, 0, 0);background-color:var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent))}@media(forced-colors: active){.mat-ripple-element{display:none}}.cdk-drag-preview .mat-ripple-element,.cdk-drag-placeholder .mat-ripple-element{display:none}
`],encapsulation:2,changeDetection:0})}return r})(),uo=class r{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new ps;constructor(n,e,t,o,i){this._target=n,this._ngZone=e,this._platform=o,o.isBrowser&&(this._containerElement=fn(t)),i&&i.get(Ln).load(yg)}fadeInRipple(n,e,t={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=g(g({},po),t.animation);t.centered&&(n=o.left+o.width/2,e=o.top+o.height/2);let m=t.radius||vg(n,e,o),b=n-o.left,V=e-o.top,oe=i.enterDuration,pe=document.createElement("div");pe.classList.add("mat-ripple-element"),pe.style.left=`${b-m}px`,pe.style.top=`${V-m}px`,pe.style.height=`${m*2}px`,pe.style.width=`${m*2}px`,t.color!=null&&(pe.style.backgroundColor=t.color),pe.style.transitionDuration=`${oe}ms`,this._containerElement.appendChild(pe);let U=window.getComputedStyle(pe),Ee=U.transitionProperty,ae=U.transitionDuration,de=Ee==="none"||ae==="0s"||ae==="0s, 0s"||o.width===0&&o.height===0,De=new cs(this,pe,t,de);pe.style.transform="scale3d(1, 1, 1)",De.state=bn.FADING_IN,t.persistent||(this._mostRecentTransientRipple=De);let We=null;return!de&&(oe||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let wt=()=>{We&&(We.fallbackTimer=null),clearTimeout(Et),this._finishRippleTransition(De)},me=()=>this._destroyRipple(De),Et=setTimeout(me,oe+100);pe.addEventListener("transitionend",wt),pe.addEventListener("transitioncancel",me),We={onTransitionEnd:wt,onTransitionCancel:me,fallbackTimer:Et}}),this._activeRipples.set(De,We),(de||!oe)&&this._finishRippleTransition(De),De}fadeOutRipple(n){if(n.state===bn.FADING_OUT||n.state===bn.HIDDEN)return;let e=n.element,t=g(g({},po),n.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity="0",n.state=bn.FADING_OUT,(n._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=fn(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,od.forEach(t=>{r._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{id.forEach(e=>{this._triggerElement.addEventListener(e,this,rd)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===bn.FADING_IN?this._startFadeOutTransition(n):n.state===bn.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:t}=n.config;n.state=bn.VISIBLE,!t&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=bn.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=so(n),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+hg;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!lo(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===bn.VISIBLE||n.config.terminateOnPointerUp&&n.state===bn.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(od.forEach(e=>r._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(id.forEach(e=>n.removeEventListener(e,this,rd)),this._pointerUpEventsRegistered=!1))}};function vg(r,n,e){let t=Math.max(Math.abs(r-e.left),Math.abs(r-e.right)),o=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(t*t+o*o)}var Ki=new se("mat-ripple-global-options"),fo=(()=>{class r{_elementRef=p(le);_animationsDisabled=gn();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=p(he),t=p(He),o=p(Ki,{optional:!0}),i=p(ft);this._globalOptions=o||{},this._rippleRenderer=new uo(this,e,this._elementRef,t,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,o){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,t,g(g({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(t,o){t&2&&ie("mat-ripple-unbounded",o.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return r})();var _g={capture:!0},Cg=["focus","mousedown","mouseenter","touchstart"],us="mat-ripple-loader-uninitialized",fs="mat-ripple-loader-class-name",ad="mat-ripple-loader-centered",Yi="mat-ripple-loader-disabled",sd=(()=>{class r{_document=p(Ne);_animationsDisabled=gn();_globalRippleOptions=p(Ki,{optional:!0});_platform=p(He);_ngZone=p(he);_injector=p(ft);_eventCleanups;_hosts=new Map;constructor(){let e=p(nr).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Cg.map(t=>e.listen(this._document,t,this._onInteraction,_g)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(us,this._globalRippleOptions?.namespace??""),(t.className||!e.hasAttribute(fs))&&e.setAttribute(fs,t.className||""),t.centered&&e.setAttribute(ad,""),t.disabled&&e.setAttribute(Yi,"")}setDisabled(e,t){let o=this._hosts.get(e);o?(o.target.rippleDisabled=t,!t&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(e))):t?e.setAttribute(Yi,""):e.removeAttribute(Yi)}_onInteraction=e=>{let t=wn(e);if(t instanceof HTMLElement){let o=t.closest(`[${us}="${this._globalRippleOptions?.namespace??""}"]`);o&&this._createRipple(o)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let t=this._document.createElement("span");t.classList.add("mat-ripple",e.getAttribute(fs)),e.append(t);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??po.enterDuration,m=this._animationsDisabled?0:o?.animation?.exitDuration??po.exitDuration,b={rippleDisabled:this._animationsDisabled||o?.disabled||e.hasAttribute(Yi),rippleConfig:{centered:e.hasAttribute(ad),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:m}}},V=new uo(b,this._ngZone,t,this._platform,this._injector),oe=!b.rippleDisabled;oe&&V.setupTriggerEvents(e),this._hosts.set(e,{target:b,renderer:V,hasSetUpEvents:oe}),e.removeAttribute(us)}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Yr=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["structural-styles"]],decls:0,vars:0,template:function(t,o){},styles:[`.mat-focus-indicator{position:relative}.mat-focus-indicator::before{top:0;left:0;right:0;bottom:0;position:absolute;box-sizing:border-box;pointer-events:none;display:var(--mat-focus-indicator-display, none);border-width:var(--mat-focus-indicator-border-width, 3px);border-style:var(--mat-focus-indicator-border-style, solid);border-color:var(--mat-focus-indicator-border-color, transparent);border-radius:var(--mat-focus-indicator-border-radius, 4px)}.mat-focus-indicator:focus-visible::before{content:""}@media(forced-colors: active){html{--mat-focus-indicator-display: block}}
`],encapsulation:2,changeDetection:0})}return r})();var xg=new se("MAT_BUTTON_CONFIG");function ld(r){return r==null?void 0:zn(r)}var md=(()=>{class r{_elementRef=p(le);_ngZone=p(he);_animationsDisabled=gn();_config=p(xg,{optional:!0});_focusMonitor=p(ar);_cleanupClick;_renderer=p(vn);_rippleLoader=p(sd);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){p(Ln).load(Yr);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(t,o){t&2&&(M("disabled",o._getDisabledAttribute())("aria-disabled",o._getAriaDisabled())("tabindex",o._getTabIndex()),N(o.color?"mat-"+o.color:""),ie("mat-mdc-button-disabled",o.disabled)("mat-mdc-button-disabled-interactive",o.disabledInteractive)("mat-unthemed",!o.color)("_mat-animation-noopable",o._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",re],disabled:[2,"disabled","disabled",re],ariaDisabled:[2,"aria-disabled","ariaDisabled",re],disabledInteractive:[2,"disabledInteractive","disabledInteractive",re],tabIndex:[2,"tabIndex","tabIndex",ld],_tabindex:[2,"tabindex","_tabindex",ld]}})}return r})();var wg=new se("cdk-dir-doc",{providedIn:"root",factory:()=>p(Ne)}),Eg=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function dd(r){let n=r?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?Eg.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Un=(()=>{class r{get value(){return this.valueSignal()}valueSignal=$("ltr");change=new I;constructor(){let e=p(wg,{optional:!0});if(e){let t=e.body?e.body.dir:null,o=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(dd(t||o||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var hn=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({})}return r})();var Qi=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({imports:[hn]})}return r})();var Fg=["matButton",""],kg=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],Mg=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var cd=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),pd=(()=>{class r extends md{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=Tg(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,o=this._appearance?cd.get(this._appearance):null,i=cd.get(e);o&&t.remove(...o),t.add(...i),this._appearance=e}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[C],attrs:Fg,ngContentSelectors:Mg,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,o){t&1&&(Se(kg),_n(0,"span",0),_e(1),R(2,"span",1),_e(3,1),B(),_e(4,2),_n(5,"span",2)(6,"span",3)),t&2&&ie("mdc-button__ripple",!o._isFab)("mdc-fab__ripple",o._isFab)},styles:[`.mat-mdc-button-base{text-decoration:none}.mat-mdc-button-base .mat-icon{min-height:fit-content;flex-shrink:0}@media(hover: none){.mat-mdc-button-base:hover>span.mat-mdc-button-persistent-ripple::before{opacity:0}}.mdc-button{-webkit-user-select:none;user-select:none;position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:64px;border:none;outline:none;line-height:inherit;-webkit-appearance:none;overflow:visible;vertical-align:middle;background:rgba(0,0,0,0);padding:0 8px}.mdc-button::-moz-focus-inner{padding:0;border:0}.mdc-button:active{outline:none}.mdc-button:hover{cursor:pointer}.mdc-button:disabled{cursor:default;pointer-events:none}.mdc-button[hidden]{display:none}.mdc-button .mdc-button__label{position:relative}.mat-mdc-button{padding:0 var(--mat-button-text-horizontal-padding, 12px);height:var(--mat-button-text-container-height, 40px);font-family:var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-text-label-text-transform);font-weight:var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight))}.mat-mdc-button,.mat-mdc-button .mdc-button__ripple{border-radius:var(--mat-button-text-container-shape, var(--mat-sys-corner-full))}.mat-mdc-button:not(:disabled){color:var(--mat-button-text-label-text-color, var(--mat-sys-primary))}.mat-mdc-button[disabled],.mat-mdc-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-button:has(.material-icons,mat-icon,[matButtonIcon]){padding:0 var(--mat-button-text-with-icon-horizontal-padding, 16px)}.mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}[dir=rtl] .mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}.mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}[dir=rtl] .mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}.mat-mdc-button .mat-ripple-element{background-color:var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-state-layer-color, var(--mat-sys-primary))}.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-text-touch-target-size, 48px);display:var(--mat-button-text-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-filled-container-height, 40px);font-family:var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-filled-label-text-transform);font-weight:var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-filled-horizontal-padding, 24px)}.mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}[dir=rtl] .mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}.mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}.mat-mdc-unelevated-button .mat-ripple-element{background-color:var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary))}.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-unelevated-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-unelevated-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-unelevated-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-unelevated-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-filled-touch-target-size, 48px);display:var(--mat-button-filled-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button:not(:disabled){color:var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));background-color:var(--mat-button-filled-container-color, var(--mat-sys-primary))}.mat-mdc-unelevated-button,.mat-mdc-unelevated-button .mdc-button__ripple{border-radius:var(--mat-button-filled-container-shape, var(--mat-sys-corner-full))}.mat-mdc-unelevated-button[disabled],.mat-mdc-unelevated-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-raised-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);box-shadow:var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));height:var(--mat-button-protected-container-height, 40px);font-family:var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-protected-label-text-transform);font-weight:var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-protected-horizontal-padding, 24px)}.mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}[dir=rtl] .mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}.mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}[dir=rtl] .mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}.mat-mdc-raised-button .mat-ripple-element{background-color:var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-state-layer-color, var(--mat-sys-primary))}.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-raised-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-raised-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-raised-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-raised-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-protected-touch-target-size, 48px);display:var(--mat-button-protected-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-raised-button:not(:disabled){color:var(--mat-button-protected-label-text-color, var(--mat-sys-primary));background-color:var(--mat-button-protected-container-color, var(--mat-sys-surface))}.mat-mdc-raised-button,.mat-mdc-raised-button .mdc-button__ripple{border-radius:var(--mat-button-protected-container-shape, var(--mat-sys-corner-full))}@media(hover: hover){.mat-mdc-raised-button:hover{box-shadow:var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2))}}.mat-mdc-raised-button:focus{box-shadow:var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button:active,.mat-mdc-raised-button:focus:active{box-shadow:var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button[disabled],.mat-mdc-raised-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-raised-button[disabled].mat-mdc-button-disabled,.mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled{box-shadow:var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0))}.mat-mdc-raised-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-outlined-button{border-style:solid;transition:border 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-outlined-container-height, 40px);font-family:var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-outlined-label-text-transform);font-weight:var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));border-radius:var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));border-width:var(--mat-button-outlined-outline-width, 1px);padding:0 var(--mat-button-outlined-horizontal-padding, 24px)}.mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}[dir=rtl] .mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}.mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}[dir=rtl] .mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}.mat-mdc-outlined-button .mat-ripple-element{background-color:var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary))}.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-outlined-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-outlined-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-outlined-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-outlined-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-outlined-touch-target-size, 48px);display:var(--mat-button-outlined-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-outlined-button:not(:disabled){color:var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));border-color:var(--mat-button-outlined-outline-color, var(--mat-sys-outline))}.mat-mdc-outlined-button[disabled],.mat-mdc-outlined-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));border-color:var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-tonal-container-height, 40px);font-family:var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-tonal-label-text-transform);font-weight:var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-tonal-horizontal-padding, 24px)}.mat-tonal-button:not(:disabled){color:var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));background-color:var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container))}.mat-tonal-button,.mat-tonal-button .mdc-button__ripple{border-radius:var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full))}.mat-tonal-button[disabled],.mat-tonal-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-tonal-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}[dir=rtl] .mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}.mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}[dir=rtl] .mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}.mat-tonal-button .mat-ripple-element{background-color:var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-tonal-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container))}.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-tonal-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-tonal-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-tonal-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-tonal-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-tonal-touch-target-size, 48px);display:var(--mat-button-tonal-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-button,.mat-mdc-unelevated-button,.mat-mdc-raised-button,.mat-mdc-outlined-button,.mat-tonal-button{-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none;border-radius:inherit}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-ripple{overflow:hidden}.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{content:"";opacity:0}.mat-mdc-button .mdc-button__label,.mat-mdc-button .mat-icon,.mat-mdc-unelevated-button .mdc-button__label,.mat-mdc-unelevated-button .mat-icon,.mat-mdc-raised-button .mdc-button__label,.mat-mdc-raised-button .mat-icon,.mat-mdc-outlined-button .mdc-button__label,.mat-mdc-outlined-button .mat-icon,.mat-tonal-button .mdc-button__label,.mat-tonal-button .mat-icon{z-index:1;position:relative}.mat-mdc-button .mat-focus-indicator,.mat-mdc-unelevated-button .mat-focus-indicator,.mat-mdc-raised-button .mat-focus-indicator,.mat-mdc-outlined-button .mat-focus-indicator,.mat-tonal-button .mat-focus-indicator{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:inherit}.mat-mdc-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-unelevated-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-raised-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-outlined-button:focus-visible>.mat-focus-indicator::before,.mat-tonal-button:focus-visible>.mat-focus-indicator::before{content:"";border-radius:inherit}.mat-mdc-button._mat-animation-noopable,.mat-mdc-unelevated-button._mat-animation-noopable,.mat-mdc-raised-button._mat-animation-noopable,.mat-mdc-outlined-button._mat-animation-noopable,.mat-tonal-button._mat-animation-noopable{transition:none !important;animation:none !important}.mat-mdc-button>.mat-icon,.mat-mdc-unelevated-button>.mat-icon,.mat-mdc-raised-button>.mat-icon,.mat-mdc-outlined-button>.mat-icon,.mat-tonal-button>.mat-icon{display:inline-block;position:relative;vertical-align:top;font-size:1.125rem;height:1.125rem;width:1.125rem}.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mdc-button__ripple{top:-1px;left:-1px;bottom:-1px;right:-1px}.mat-mdc-unelevated-button .mat-focus-indicator::before,.mat-tonal-button .mat-focus-indicator::before,.mat-mdc-raised-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px)*-1)}.mat-mdc-outlined-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px)*-1)}
`,`@media(forced-colors: active){.mat-mdc-button:not(.mdc-button--outlined),.mat-mdc-unelevated-button:not(.mdc-button--outlined),.mat-mdc-raised-button:not(.mdc-button--outlined),.mat-mdc-outlined-button:not(.mdc-button--outlined),.mat-mdc-button-base.mat-tonal-button,.mat-mdc-icon-button.mat-mdc-icon-button,.mat-mdc-outlined-button .mdc-button__ripple{outline:solid 1px}}
`],encapsulation:2,changeDetection:0})}return r})();function Tg(r){return r.hasAttribute("mat-raised-button")?"elevated":r.hasAttribute("mat-stroked-button")?"outlined":r.hasAttribute("mat-flat-button")?"filled":r.hasAttribute("mat-button")?"text":null}var ud=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({imports:[Qi,hn]})}return r})();var go=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},gs=class extends go{component;viewContainerRef;injector;projectableNodes;bindings;constructor(n,e,t,o,i){super(),this.component=n,this.viewContainerRef=e,this.injector=t,this.projectableNodes=o,this.bindings=i||null}},Wn=class extends go{templateRef;viewContainerRef;context;injector;constructor(n,e,t,o){super(),this.templateRef=n,this.viewContainerRef=e,this.context=t,this.injector=o}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},bs=class extends go{element;constructor(n){super(),this.element=n instanceof le?n.nativeElement:n}},hs=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof gs)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Wn)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof bs)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var fd=(()=>{class r extends Wn{constructor(){let e=p(gt),t=p(bt);super(e,t)}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkPortal",""]],exportAs:["cdkPortal"],features:[C]})}return r})(),bo=(()=>{class r extends hs{_moduleRef=p(tl,{optional:!0});_document=p(Ne);_viewContainerRef=p(bt);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new I;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,o=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0});return t!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=e,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let o=this._document.createComment("dom-portal");e.setAttachedHost(this),t.parentNode.insertBefore(o,t),this._getRootNode().appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(t,o)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[C]})}return r})(),gd=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({})}return r})();var Ig=["*"];function Ag(r,n){r&1&&_e(0)}var ys=(()=>{class r{_elementRef=p(le);constructor(){}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkStepHeader",""]],hostAttrs:["role","tab"]})}return r})(),vs=(()=>{class r{template=p(gt);constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkStepLabel",""]]})}return r})();var cr={NUMBER:"number",EDIT:"edit",DONE:"done",ERROR:"error"},Dg=new se("STEPPER_GLOBAL_OPTIONS"),Zi=(()=>{class r{_stepperOptions;_stepper=p(Qr);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=$(!1);interactedStream=new I;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=$(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=$(!0);optional=!1;get completed(){let e=this._completedOverride(),t=this._interacted();return e??(t&&(!this.stepControl||this.stepControl.valid))}set completed(e){this._completedOverride.set(e)}_completedOverride=$(null);index=$(-1);isSelected=Ie(()=>this._stepper.selectedIndex===this.index());indicatorType=Ie(()=>{let e=this.isSelected(),t=this.completed,o=this._state()??cr.NUMBER,i=this._editable();return this._showError()&&this.hasError&&!e?cr.ERROR:this._displayDefaultIndicatorType?!t||e?cr.NUMBER:i?cr.EDIT:cr.DONE:t&&!e?cr.DONE:t&&e?o:i&&e?cr.EDIT:o});isNavigable=Ie(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){let e=this._customError();return e??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=$(null);_getDefaultError(){return this.interacted&&!!this.stepControl?.invalid}constructor(){let e=p(Dg,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),this.stepControl.reset())}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["cdk-step"]],contentQueries:function(t,o,i){if(t&1&&Mn(i,vs,5)(i,Rl,5),t&2){let m;Q(m=Z())&&(o.stepLabel=m.first),Q(m=Z())&&(o._childForms=m)}},viewQuery:function(t,o){if(t&1&&Oe(gt,7),t&2){let i;Q(i=Z())&&(o.content=i.first)}},inputs:{stepControl:"stepControl",label:"label",errorMessage:"errorMessage",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],state:"state",editable:[2,"editable","editable",re],optional:[2,"optional","optional",re],completed:[2,"completed","completed",re],hasError:[2,"hasError","hasError",re]},outputs:{interactedStream:"interacted"},exportAs:["cdkStep"],features:[er],ngContentSelectors:Ig,decls:1,vars:0,template:function(t,o){t&1&&(Se(),br(0,Ag,1,0,"ng-template"))},encapsulation:2,changeDetection:0})}return r})(),Qr=(()=>{class r{_dir=p(Un,{optional:!0});_changeDetectorRef=p(ht);_elementRef=p(le);_destroyed=new ce;_keyManager;_steps;steps=new kn;_stepHeader;_sortedHeaders=new kn;linear=!1;get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=$(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new I;selectedIndexChange=new I;_groupId=p(lr).getId("cdk-stepper-");get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e==="vertical")}_orientation="horizontal";constructor(){}ngAfterContentInit(){this._steps.changes.pipe(kt(this._steps),ze(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(t=>t._stepper===this)),this.steps.forEach((t,o)=>t.index.set(o)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(kt(this._stepHeader),ze(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((t,o)=>t._elementRef.nativeElement.compareDocumentPosition(o._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new mr(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation==="vertical"),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:be()).pipe(kt(this._layoutDirection()),ze(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let t of e)t._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let t=e-this._selectedIndex();return t<0?this._layoutDirection()==="rtl"?"next":"previous":t>0?this._layoutDirection()==="rtl"?"previous":"next":"current"}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let t=this.steps.toArray(),o=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:o,selectedStep:t[e],previouslySelectedStep:t[o]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let t=Wr(e),o=e.keyCode,i=this._keyManager;i?.activeItemIndex!=null&&!t&&(o===32||o===13)?(this.selectedIndex=i.activeItemIndex,e.preventDefault()):i?.setFocusOrigin("keyboard").onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(t=>{let o=t.stepControl;return(o?o.invalid||o.pending||!t.interacted:!t.completed)&&!t.optional&&!t._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_containsFocus(){let e=this._elementRef.nativeElement,t=is();return e===t||e.contains(t)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdkStepper",""]],contentQueries:function(t,o,i){if(t&1&&Mn(i,Zi,5)(i,ys,5),t&2){let m;Q(m=Z())&&(o._steps=m),Q(m=Z())&&(o._stepHeader=m)}},inputs:{linear:[2,"linear","linear",re],selectedIndex:[2,"selectedIndex","selectedIndex",zn],selected:"selected",orientation:"orientation"},outputs:{selectionChange:"selectionChange",selectedIndexChange:"selectedIndexChange"},exportAs:["cdkStepper"]})}return r})(),yd=(()=>{class r{_stepper=p(Qr);type="submit";constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["button","cdkStepperNext",""]],hostVars:1,hostBindings:function(t,o){t&1&&v("click",function(){return o._stepper.next()}),t&2&&$e("type",o.type)},inputs:{type:"type"}})}return r})(),vd=(()=>{class r{_stepper=p(Qr);type="button";constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["button","cdkStepperPrevious",""]],hostVars:1,hostBindings:function(t,o){t&1&&v("click",function(){return o._stepper.previous()}),t&2&&$e("type",o.type)},inputs:{type:"type"}})}return r})(),_d=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({imports:[hn]})}return r})();function Cd(r){return Error(`Unable to find icon with the name "${r}"`)}function Og(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function xd(r){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${r}".`)}function wd(r){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${r}".`)}var $n=class{url;svgText;options;svgElement=null;constructor(n,e,t){this.url=n,this.svgText=e,this.options=t}},Fd=(()=>{class r{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,t,o,i){this._httpClient=e,this._sanitizer=t,this._errorHandler=i,this._document=o}addSvgIcon(e,t,o){return this.addSvgIconInNamespace("",e,t,o)}addSvgIconLiteral(e,t,o){return this.addSvgIconLiteralInNamespace("",e,t,o)}addSvgIconInNamespace(e,t,o,i){return this._addSvgIconConfig(e,t,new $n(o,null,i))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,o,i){let m=this._sanitizer.sanitize(gr.HTML,o);if(!m)throw wd(o);let b=Ur(m);return this._addSvgIconConfig(e,t,new $n("",b,i))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,o){return this._addSvgIconSetConfig(e,new $n(t,null,o))}addSvgIconSetLiteralInNamespace(e,t,o){let i=this._sanitizer.sanitize(gr.HTML,t);if(!i)throw wd(t);let m=Ur(i);return this._addSvgIconSetConfig(e,new $n("",m,o))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(gr.RESOURCE_URL,e);if(!t)throw xd(e);let o=this._cachedIconsByUrl.get(t);return o?be(Xi(o)):this._loadSvgIconFromConfig(new $n(e,null)).pipe(fr(i=>this._cachedIconsByUrl.set(t,i)),Ft(i=>Xi(i)))}getNamedSvgIcon(e,t=""){let o=Ed(t,e),i=this._svgIconConfigs.get(o);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(t,e),i)return this._svgIconConfigs.set(o,i),this._getSvgFromConfig(i);let m=this._iconSetConfigs.get(t);return m?this._getSvgFromIconSetConfigs(e,m):Bs(Cd(o))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?be(Xi(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(Ft(t=>Xi(t)))}_getSvgFromIconSetConfigs(e,t){let o=this._extractIconWithNameFromAnySet(e,t);if(o)return be(o);let i=t.filter(m=>!m.svgText).map(m=>this._loadSvgIconSetFromConfig(m).pipe(js(b=>{let oe=`Loading icon set URL: ${this._sanitizer.sanitize(gr.RESOURCE_URL,m.url)} failed: ${b.message}`;return this._errorHandler.handleError(new Error(oe)),be(null)})));return zs(i).pipe(Ft(()=>{let m=this._extractIconWithNameFromAnySet(e,t);if(!m)throw Cd(e);return m}))}_extractIconWithNameFromAnySet(e,t){for(let o=t.length-1;o>=0;o--){let i=t[o];if(i.svgText&&i.svgText.toString().indexOf(e)>-1){let m=this._svgElementFromConfig(i),b=this._extractSvgIconFromSet(m,e,i.options);if(b)return b}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(fr(t=>e.svgText=t),Ft(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?be(null):this._fetchIcon(e).pipe(fr(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,o){let i=e.querySelector(`[id="${t}"]`);if(!i)return null;let m=i.cloneNode(!0);if(m.removeAttribute("id"),m.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(m,o);if(m.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(m),o);let b=this._svgElementFromString(Ur("<svg></svg>"));return b.appendChild(m),this._setSvgAttributes(b,o)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let o=t.querySelector("svg");if(!o)throw Error("<svg> tag not found");return o}_toSvgElement(e){let t=this._svgElementFromString(Ur("<svg></svg>")),o=e.attributes;for(let i=0;i<o.length;i++){let{name:m,value:b}=o[i];m!=="id"&&t.setAttribute(m,b)}for(let i=0;i<e.childNodes.length;i++)e.childNodes[i].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[i].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:o}=e,i=o?.withCredentials??!1;if(!this._httpClient)throw Og();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let m=this._sanitizer.sanitize(gr.RESOURCE_URL,t);if(!m)throw xd(t);let b=this._inProgressUrlFetches.get(m);if(b)return b;let V=this._httpClient.get(m,{responseType:"text",withCredentials:i}).pipe(Ft(oe=>Ur(oe)),Js(()=>this._inProgressUrlFetches.delete(m)),qs());return this._inProgressUrlFetches.set(m,V),V}_addSvgIconConfig(e,t,o){return this._svgIconConfigs.set(Ed(e,t),o),this}_addSvgIconSetConfig(e,t){let o=this._iconSetConfigs.get(e);return o?o.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let o=0;o<this._resolvers.length;o++){let i=this._resolvers[o](t,e);if(i)return Rg(i)?new $n(i.url,null,i.options):new $n(i,null)}}static \u0275fac=function(t){return new(t||r)(Xn(wr,8),Xn(_l),Xn(Ne,8),Xn(xo))};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();function Xi(r){return r.cloneNode(!0)}function Ed(r,n){return r+":"+n}function Rg(r){return!!(r.url&&r.options)}var Ng=["*"],Lg=new se("MAT_ICON_DEFAULT_OPTIONS"),$g=new se("mat-icon-location",{providedIn:"root",factory:()=>{let r=p(Ne),n=r?r.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),kd=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],Bg=kd.map(r=>`[${r}]`).join(", "),zg=/^url\(['"]?#(.*?)['"]?\)$/,Md=(()=>{class r{_elementRef=p(le);_iconRegistry=p(Fd);_location=p($g);_errorHandler=p(xo);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=st.EMPTY;constructor(){let e=p(new Ha("aria-hidden"),{optional:!0}),t=p(Lg,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let o=e.childNodes[t];(o.nodeType!==1||o.nodeName.toLowerCase()==="svg")&&o.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(o=>o.length>0);this._previousFontSetClass.forEach(o=>e.classList.remove(o)),t.forEach(o=>e.classList.add(o)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((o,i)=>{o.forEach(m=>{i.setAttribute(m.name,`url('${e}#${m.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(Bg),o=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let i=0;i<t.length;i++)kd.forEach(m=>{let b=t[i],V=b.getAttribute(m),oe=V?V.match(zg):null;if(oe){let pe=o.get(b);pe||(pe=[],o.set(b,pe)),pe.push({name:m,value:oe[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,o]=this._splitIconName(e);t&&(this._svgNamespace=t),o&&(this._svgName=o),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(o,t).pipe(Hs(1)).subscribe(i=>this._setSvgElement(i),i=>{let m=`Error retrieving icon ${t}:${o}! ${i.message}`;this._errorHandler.handleError(new Error(m))})}}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(t,o){t&2&&(M("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),N(o.color?"mat-"+o.color:""),ie("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",re],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:Ng,decls:1,vars:0,template:function(t,o){t&1&&(Se(),_e(0))},styles:[`mat-icon,mat-icon.mat-primary,mat-icon.mat-accent,mat-icon.mat-warn{color:var(--mat-icon-color, inherit)}.mat-icon{-webkit-user-select:none;user-select:none;background-repeat:no-repeat;display:inline-block;fill:currentColor;height:24px;width:24px;overflow:hidden}.mat-icon.mat-icon-inline{font-size:inherit;height:inherit;line-height:inherit;width:inherit}.mat-icon.mat-ligature-font[fontIcon]::before{content:attr(fontIcon)}[dir=rtl] .mat-icon-rtl-mirror{transform:scale(-1, 1)}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon{display:block}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon{margin:auto}
`],encapsulation:2,changeDetection:0})}return r})(),Td=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({imports:[hn]})}return r})();var ea=(()=>{class r{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Vg=(r,n,e)=>({index:r,active:n,optional:e});function jg(r,n){if(r&1&&Ve(0,2),r&2){let e=f();c("ngTemplateOutlet",e.iconOverrides[e.state])("ngTemplateOutletContext",cl(2,Vg,e.index,e.active,e.optional))}}function Hg(r,n){if(r&1&&(a(0,"span",7),d(1),l()),r&2){let e=f(2);s(),h(e._getDefaultTextForState(e.state))}}function Jg(r,n){if(r&1&&(a(0,"span",8),d(1),l()),r&2){let e=f(3);s(),h(e._intl.completedLabel)}}function qg(r,n){if(r&1&&(a(0,"span",8),d(1),l()),r&2){let e=f(3);s(),h(e._intl.editableLabel)}}function Gg(r,n){if(r&1&&(x(0,Jg,2,1,"span",8)(1,qg,2,1,"span",8),a(2,"mat-icon",7),d(3),l()),r&2){let e=f(2);w(e.state==="done"?0:e.state==="edit"?1:-1),s(3),h(e._getDefaultTextForState(e.state))}}function Ug(r,n){if(r&1&&x(0,Hg,2,1,"span",7)(1,Gg,4,2),r&2){let e,t=f();w((e=t.state)==="number"?0:1)}}function Wg(r,n){r&1&&(a(0,"div",4),Ve(1,9),l()),r&2&&(s(),c("ngTemplateOutlet",n.template))}function Kg(r,n){if(r&1&&(a(0,"div",4),d(1),l()),r&2){let e=f();s(),h(e.label)}}function Yg(r,n){if(r&1&&(a(0,"div",5),d(1),l()),r&2){let e=f();s(),h(e._intl.optionalLabel)}}function Qg(r,n){if(r&1&&(a(0,"div",6),d(1),l()),r&2){let e=f();s(),h(e.errorMessage)}}var Sd=["*"];function Zg(r,n){}function Xg(r,n){if(r&1&&(_e(0),Pe(1,Zg,0,0,"ng-template",0)),r&2){let e=f();s(),c("cdkPortalOutlet",e._portal)}}var eb=["animatedContainer"],Id=r=>({steps:r}),Ad=r=>({step:r});function tb(r,n){r&1&&_e(0)}function nb(r,n){if(r&1&&(a(0,"div",5),Ve(1,9)(2,6),l()),r&2){let e=f(2),t=Be(6);s(),c("ngTemplateOutlet",e.headerPrefix()),s(),c("ngTemplateOutlet",t)("ngTemplateOutletContext",X(3,Id,e.steps))}}function rb(r,n){if(r&1&&Ve(0,6),r&2){let e=f(2),t=Be(6);c("ngTemplateOutlet",t)("ngTemplateOutletContext",X(2,Id,e.steps))}}function ob(r,n){if(r&1&&(a(0,"div",10,2),Ve(2,9),l()),r&2){let e=n.$implicit,t=n.$index,o=f(2);N("mat-horizontal-stepper-content-"+o._getAnimationDirection(t)),c("id",o._getStepContentId(t)),M("aria-labelledby",o._getStepLabelId(t))("inert",o.selectedIndex===t?null:""),s(2),c("ngTemplateOutlet",e.content)}}function ib(r,n){if(r&1&&(a(0,"div",3),x(1,nb,3,5,"div",5)(2,rb,1,4,"ng-container",6),a(3,"div",7),P(4,ob,3,6,"div",8,Fe),l()()),r&2){let e=f();s(),w(e.headerPrefix()?1:2),s(3),O(e.steps)}}function ab(r,n){if(r&1&&Ve(0,9),r&2){let e=f(2);c("ngTemplateOutlet",e.headerPrefix())}}function sb(r,n){if(r&1&&(a(0,"div",11),Ve(1,6),a(2,"div",12,2)(4,"div",13)(5,"div",14),Ve(6,9),l()()()()),r&2){let e=n.$implicit,t=n.$index,o=n.$index,i=n.$count,m=f(2),b=Be(4);s(),c("ngTemplateOutlet",b)("ngTemplateOutletContext",X(10,Ad,e)),s(),ie("mat-stepper-vertical-line",o!==i-1)("mat-vertical-content-container-active",m.selectedIndex===t),M("inert",m.selectedIndex===t?null:""),s(2),c("id",m._getStepContentId(t)),M("aria-labelledby",m._getStepLabelId(t)),s(2),c("ngTemplateOutlet",e.content)}}function lb(r,n){if(r&1&&(a(0,"div",4),x(1,ab,1,1,"ng-container",9),P(2,sb,7,12,"div",11,Fe),l()),r&2){let e=f();s(),w(e.headerPrefix()?1:-1),s(),O(e.steps)}}function mb(r,n){if(r&1){let e=G();a(0,"mat-step-header",15),v("click",function(){let o=j(e).step;return H(o.select())})("keydown",function(o){j(e);let i=f();return H(i._onKeydown(o))}),l()}if(r&2){let e=n.step,t=f();ie("mat-horizontal-stepper-header",t.orientation==="horizontal")("mat-vertical-stepper-header",t.orientation==="vertical"),c("tabIndex",t._getFocusIndex()===e.index()?0:-1)("id",t._getStepLabelId(e.index()))("index",e.index())("state",e.indicatorType())("label",e.stepLabel||e.label)("selected",e.isSelected())("active",e.isNavigable())("optional",e.optional)("errorMessage",e.errorMessage)("iconOverrides",t._iconOverrides)("disableRipple",t.disableRipple||!e.isNavigable())("color",e.color||t.color),M("role",t.orientation==="horizontal"?"tab":"button")("aria-posinset",t.orientation==="horizontal"?e.index()+1:null)("aria-setsize",t.orientation==="horizontal"?t.steps.length:null)("aria-selected",t.orientation==="horizontal"?e.isSelected():null)("aria-current",t.orientation==="vertical"&&e.isSelected()?"step":null)("aria-disabled",t.orientation==="vertical"&&e.isSelected()?"true":null)("aria-expanded",t.orientation==="vertical"?e.isSelected():null)("aria-controls",t._getStepContentId(e.index()))("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null)("aria-disabled",e.isNavigable()?null:!0)}}function db(r,n){r&1&&E(0,"div",17)}function cb(r,n){if(r&1&&(Ve(0,6),x(1,db,1,0,"div",17)),r&2){let e=n.$implicit,t=n.$index,o=n.$count;f(2);let i=Be(4);c("ngTemplateOutlet",i)("ngTemplateOutletContext",X(3,Ad,e)),s(),w(t!==o-1?1:-1)}}function pb(r,n){if(r&1&&(a(0,"div",16),P(1,cb,2,5,null,null,Fe),l()),r&2){let e=n.steps;s(),O(e)}}var ho=(()=>{class r extends vs{static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275dir=W({type:r,selectors:[["","matStepLabel",""]],features:[C]})}return r})(),ub=(()=>{class r{changes=new ce;optionalLabel="Optional";completedLabel="Completed";editableLabel="Editable";static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),_s=(()=>{class r extends ys{_intl=p(ub);_focusMonitor=p(ar);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=p(Ln);e.load(Yr),e.load(Qm);let t=p(ht);this._intlSubscription=this._intl.changes.subscribe(()=>t.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,t){e?this._focusMonitor.focusVia(this._elementRef,e,t):this._elementRef.nativeElement.focus(t)}_stringLabel(){return this.label instanceof ho?null:this.label}_templateLabel(){return this.label instanceof ho?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e=="number"?`${this.index+1}`:e=="edit"?"create":e=="error"?"warning":e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!=="error"}_hasErrorLabel(){return this.state==="error"}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-step-header"]],hostAttrs:["role","",1,"mat-step-header"],hostVars:4,hostBindings:function(t,o){t&2&&(N("mat-"+(o.color||"primary")),ie("mat-step-header-empty-label",o._hasEmptyLabel()))},inputs:{state:"state",label:"label",errorMessage:"errorMessage",iconOverrides:"iconOverrides",index:"index",selected:"selected",active:"active",optional:"optional",disableRipple:"disableRipple",color:"color"},features:[C],decls:10,vars:17,consts:[["matRipple","",1,"mat-step-header-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"],[1,"mat-step-icon-content"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-step-label"],[1,"mat-step-text-label"],[1,"mat-step-optional"],[1,"mat-step-sub-label-error"],["aria-hidden","true"],[1,"cdk-visually-hidden"],[3,"ngTemplateOutlet"]],template:function(t,o){if(t&1&&(E(0,"div",0),a(1,"div")(2,"div",1),x(3,jg,1,6,"ng-container",2)(4,Ug,2,1),l()(),a(5,"div",3),x(6,Wg,2,1,"div",4)(7,Kg,2,1,"div",4),x(8,Yg,2,1,"div",5),x(9,Qg,2,1,"div",6),l()),t&2){let i;c("matRippleTrigger",o._getHostElement())("matRippleDisabled",o.disableRipple),s(),N(dl("mat-step-icon-state-",o.state," mat-step-icon")),ie("mat-step-icon-selected",o.selected),s(2),w(o.iconOverrides&&o.iconOverrides[o.state]?3:4),s(2),ie("mat-step-label-active",o.active)("mat-step-label-selected",o.selected)("mat-step-label-error",o.state=="error"),s(),w((i=o._templateLabel())?6:o._stringLabel()?7:-1,i),s(2),w(o._hasOptionalLabel()?8:-1),s(),w(o._hasErrorLabel()?9:-1)}},dependencies:[fo,_r,Md],styles:[`.mat-step-header{overflow:hidden;outline:none;cursor:pointer;position:relative;box-sizing:content-box;-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-step-header:focus-visible .mat-focus-indicator::before{content:""}.mat-step-header:hover[aria-disabled=true]{cursor:default}.mat-step-header:hover:not([aria-disabled]),.mat-step-header:hover[aria-disabled=false]{background-color:var(--mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));border-radius:var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium))}.mat-step-header.cdk-keyboard-focused,.mat-step-header.cdk-program-focused{background-color:var(--mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));border-radius:var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium))}@media(hover: none){.mat-step-header:hover{background:none}}@media(forced-colors: active){.mat-step-header{outline:solid 1px}.mat-step-header[aria-selected=true] .mat-step-label{text-decoration:underline}.mat-step-header[aria-disabled=true]{outline-color:GrayText}.mat-step-header[aria-disabled=true] .mat-step-label,.mat-step-header[aria-disabled=true] .mat-step-icon,.mat-step-header[aria-disabled=true] .mat-step-optional{color:GrayText}}.mat-step-optional{font-size:12px;color:var(--mat-stepper-header-optional-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-sub-label-error{font-size:12px;font-weight:normal}.mat-step-icon{border-radius:50%;height:24px;width:24px;flex-shrink:0;position:relative;color:var(--mat-stepper-header-icon-foreground-color, var(--mat-sys-surface));background-color:var(--mat-stepper-header-icon-background-color, var(--mat-sys-on-surface-variant))}.mat-step-icon-content{position:absolute;top:50%;left:50%;transform:translate(-50%, -50%);display:flex}.mat-step-icon .mat-icon{font-size:16px;height:16px;width:16px}.mat-step-icon-state-error{background-color:var(--mat-stepper-header-error-state-icon-background-color, transparent);color:var(--mat-stepper-header-error-state-icon-foreground-color, var(--mat-sys-error))}.mat-step-icon-state-error .mat-icon{font-size:24px;height:24px;width:24px}.mat-step-label{display:inline-block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:50px;vertical-align:middle;font-family:var(--mat-stepper-header-label-text-font, var(--mat-sys-title-small-font));font-size:var(--mat-stepper-header-label-text-size, var(--mat-sys-title-small-size));font-weight:var(--mat-stepper-header-label-text-weight, var(--mat-sys-title-small-weight));color:var(--mat-stepper-header-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-label.mat-step-label-active{color:var(--mat-stepper-header-selected-state-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-label.mat-step-label-error{color:var(--mat-stepper-header-error-state-label-text-color, var(--mat-sys-error));font-size:var(--mat-stepper-header-error-state-label-text-size, var(--mat-sys-title-small-size))}.mat-step-label.mat-step-label-selected{font-size:var(--mat-stepper-header-selected-state-label-text-size, var(--mat-sys-title-small-size));font-weight:var(--mat-stepper-header-selected-state-label-text-weight, var(--mat-sys-title-small-weight))}.mat-step-header-empty-label .mat-step-label{min-width:0}.mat-step-text-label{text-overflow:ellipsis;overflow:hidden}.mat-step-header .mat-step-header-ripple{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none}.mat-step-icon-selected{background-color:var(--mat-stepper-header-selected-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-selected-state-icon-foreground-color, var(--mat-sys-on-primary))}.mat-step-icon-state-done{background-color:var(--mat-stepper-header-done-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-done-state-icon-foreground-color, var(--mat-sys-on-primary))}.mat-step-icon-state-edit{background-color:var(--mat-stepper-header-edit-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-edit-state-icon-foreground-color, var(--mat-sys-on-primary))}
`],encapsulation:2,changeDetection:0})}return r})(),fb=(()=>{class r{templateRef=p(gt);name;constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["ng-template","matStepperIcon",""]],inputs:{name:[0,"matStepperIcon","name"]}})}return r})(),gb=(()=>{class r{_template=p(gt);constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["ng-template","matStepContent",""]]})}return r})(),Cs=(()=>{class r extends Zi{_errorStateMatcher=p(ea,{skipSelf:!0});_viewContainerRef=p(bt);_isSelected=st.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(eo(()=>this._stepper.selectionChange.pipe(Ft(e=>e.selectedStep===this),kt(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new Wn(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,t){let o=this._errorStateMatcher.isErrorState(e,t),i=!!(e&&e.invalid&&this.interacted);return o||i}static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275cmp=u({type:r,selectors:[["mat-step"]],contentQueries:function(t,o,i){if(t&1&&Mn(i,ho,5)(i,gb,5),t&2){let m;Q(m=Z())&&(o.stepLabel=m.first),Q(m=Z())&&(o._lazyContent=m.first)}},hostAttrs:["hidden",""],inputs:{color:"color"},exportAs:["matStep"],features:[L([{provide:ea,useExisting:r},{provide:Zi,useExisting:r}]),C],ngContentSelectors:Sd,decls:1,vars:0,consts:[[3,"cdkPortalOutlet"]],template:function(t,o){t&1&&(Se(),Pe(0,Xg,2,1,"ng-template"))},dependencies:[bo],encapsulation:2,changeDetection:0})}return r})(),xs=(()=>{class r extends Qr{_ngZone=p(he);_renderer=p(vn);_animationsDisabled=gn();_cleanupTransition;_isAnimating=$(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new kn;_icons;animationDone=new I;disableRipple=!1;color;labelPosition="end";headerPosition="top";headerPrefix=ke(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){this._animationDuration=/^\d+$/.test(e)?e+"ms":e}_animationDuration="";_isServer=!p(He).isBrowser;constructor(){super();let t=p(le).nativeElement.nodeName.toLowerCase();this.orientation=t==="mat-vertical-stepper"?"vertical":"horizontal"}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:t})=>this._iconOverrides[e]=t),this.steps.changes.pipe(ze(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(ze(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e==="0ms"||e==="0s"?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-stepper-animations-enabled"),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask=="function"){let e=!1;this._animatedContainers.changes.pipe(kt(null),ze(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?"0ms":this.animationDuration?this.animationDuration:this.orientation==="horizontal"?"500ms":"225ms"}_handleTransitionend=e=>{let t=e.target;if(!t)return;let o=this.orientation==="horizontal"&&e.propertyName==="transform"&&t.classList.contains("mat-horizontal-stepper-content-current"),i=this.orientation==="vertical"&&e.propertyName==="grid-template-rows"&&t.classList.contains("mat-vertical-content-container-active");(o||i)&&this._animatedContainers.find(b=>b.nativeElement===t)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-stepper"],["mat-vertical-stepper"],["mat-horizontal-stepper"],["","matStepper",""]],contentQueries:function(t,o,i){if(t&1&&Mn(i,Cs,5)(i,fb,5),t&2){let m;Q(m=Z())&&(o._steps=m),Q(m=Z())&&(o._icons=m)}},viewQuery:function(t,o){if(t&1&&Oe(_s,5)(eb,5),t&2){let i;Q(i=Z())&&(o._stepHeader=i),Q(i=Z())&&(o._animatedContainers=i)}},hostVars:14,hostBindings:function(t,o){t&2&&(Ge("--mat-stepper-animation-duration",o._getAnimationDuration()),ie("mat-stepper-horizontal",o.orientation==="horizontal")("mat-stepper-vertical",o.orientation==="vertical")("mat-stepper-label-position-end",o.orientation==="horizontal"&&o.labelPosition=="end")("mat-stepper-label-position-bottom",o.orientation==="horizontal"&&o.labelPosition=="bottom")("mat-stepper-header-position-bottom",o.headerPosition==="bottom")("mat-stepper-animating",o._isAnimating()))},inputs:{disableRipple:"disableRipple",color:"color",labelPosition:"labelPosition",headerPosition:"headerPosition",headerPrefix:[1,"headerPrefix"],animationDuration:"animationDuration"},outputs:{animationDone:"animationDone"},exportAs:["matStepper","matVerticalStepper","matHorizontalStepper"],features:[L([{provide:Qr,useExisting:r}]),C],ngContentSelectors:Sd,decls:7,vars:2,consts:[["stepTemplate",""],["horizontalStepsTemplate",""],["animatedContainer",""],[1,"mat-horizontal-stepper-wrapper"],[1,"mat-vertical-stepper-wrapper"],[1,"mat-horizontal-stepper-header-wrapper"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-horizontal-content-container"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id","class"],[3,"ngTemplateOutlet"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id"],[1,"mat-step"],[1,"mat-vertical-content-container"],["role","region",1,"mat-vertical-stepper-content",3,"id"],[1,"mat-vertical-content"],[3,"click","keydown","tabIndex","id","index","state","label","selected","active","optional","errorMessage","iconOverrides","disableRipple","color"],["aria-orientation","horizontal","role","tablist",1,"mat-horizontal-stepper-header-container"],[1,"mat-stepper-horizontal-line"]],template:function(t,o){if(t&1&&(Se(),x(0,tb,1,0),x(1,ib,6,1,"div",3)(2,lb,4,1,"div",4),Pe(3,mb,1,27,"ng-template",null,0,rr)(5,pb,3,0,"ng-template",null,1,rr)),t&2){let i;w(o._isServer?0:-1),s(),w((i=o.orientation)==="horizontal"?1:i==="vertical"?2:-1)}},dependencies:[_r,_s],styles:[`.mat-stepper-vertical,.mat-stepper-horizontal{display:block;font-family:var(--mat-stepper-container-text-font, var(--mat-sys-body-medium-font));background:var(--mat-stepper-container-color, var(--mat-sys-surface))}.mat-horizontal-stepper-header-wrapper{align-items:center;display:flex}.mat-horizontal-stepper-header-container{white-space:nowrap;display:flex;align-items:center;flex-grow:1}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container{align-items:flex-start}.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container{order:1}.mat-stepper-horizontal-line{border-top-width:1px;border-top-style:solid;flex:auto;height:0;margin:0 -16px;min-width:32px;border-top-color:var(--mat-stepper-line-color, var(--mat-sys-outline))}.mat-stepper-label-position-bottom .mat-stepper-horizontal-line{margin:0;min-width:0;position:relative;top:calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px)}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before,.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after{border-top-width:1px;border-top-style:solid;content:"";display:inline-block;height:0;position:absolute;width:calc(50% - 20px)}.mat-horizontal-stepper-header{display:flex;overflow:hidden;align-items:center;padding:0 24px;height:var(--mat-stepper-header-height, 72px)}.mat-horizontal-stepper-header .mat-step-icon{margin-right:8px;flex:none}[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon{margin-right:0;margin-left:8px}.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon{margin:0}.mat-horizontal-stepper-header::before,.mat-horizontal-stepper-header::after{border-top-color:var(--mat-stepper-line-color, var(--mat-sys-outline))}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header{padding:calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before,.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after{top:calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px)}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header{box-sizing:border-box;flex-direction:column;height:auto}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after{right:0}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before{left:0}[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after{display:none}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon{margin-right:0;margin-left:0}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label{padding:16px 0 0 0;text-align:center;width:100%}.mat-vertical-stepper-header{display:flex;align-items:center;height:24px;padding:calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px}.mat-vertical-stepper-header .mat-step-icon{margin-right:12px}[dir=rtl] .mat-vertical-stepper-header .mat-step-icon{margin-right:0;margin-left:12px}.mat-horizontal-stepper-wrapper{display:flex;flex-direction:column}.mat-horizontal-stepper-content{visibility:hidden;overflow:hidden;outline:0;height:0}.mat-stepper-animations-enabled .mat-horizontal-stepper-content{transition:transform var(--mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous{transform:translate3d(-100%, 0, 0)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next{transform:translate3d(100%, 0, 0)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current{visibility:visible;transform:none;height:auto}.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current{overflow:visible}.mat-horizontal-content-container{overflow:hidden;padding:0 24px 24px 24px}@media(forced-colors: active){.mat-horizontal-content-container{outline:solid 1px}}.mat-stepper-header-position-bottom .mat-horizontal-content-container{padding:24px 24px 0 24px}.mat-vertical-content-container{display:grid;grid-template-rows:0fr;grid-template-columns:100%;margin-left:36px;border:0;position:relative}.mat-stepper-animations-enabled .mat-vertical-content-container{transition:grid-template-rows var(--mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1)}.mat-vertical-content-container.mat-vertical-content-container-active{grid-template-rows:1fr}.mat-step:last-child .mat-vertical-content-container{border:none}@media(forced-colors: active){.mat-vertical-content-container{outline:solid 1px}}[dir=rtl] .mat-vertical-content-container{margin-left:0;margin-right:36px}@supports not (grid-template-rows: 0fr){.mat-vertical-content-container{height:0}.mat-vertical-content-container.mat-vertical-content-container-active{height:auto}}.mat-stepper-vertical-line::before{content:"";position:absolute;left:0;border-left-width:1px;border-left-style:solid;border-left-color:var(--mat-stepper-line-color, var(--mat-sys-outline));top:calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));bottom:calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2))}[dir=rtl] .mat-stepper-vertical-line::before{left:auto;right:0}.mat-vertical-stepper-content{overflow:hidden;outline:0;visibility:hidden}.mat-stepper-animations-enabled .mat-vertical-stepper-content{transition:visibility var(--mat-stepper-animation-duration, 0) linear}.mat-vertical-content-container-active>.mat-vertical-stepper-content{visibility:visible}.mat-vertical-content{padding:0 24px 24px 24px}
`],encapsulation:2,changeDetection:0})}return r})(),Dd=(()=>{class r extends yd{static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275dir=W({type:r,selectors:[["button","matStepperNext",""]],hostAttrs:[1,"mat-stepper-next"],hostVars:1,hostBindings:function(t,o){t&2&&$e("type",o.type)},features:[C]})}return r})(),Pd=(()=>{class r extends vd{static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275dir=W({type:r,selectors:[["button","matStepperPrevious",""]],hostAttrs:[1,"mat-stepper-previous"],hostVars:1,hostBindings:function(t,o){t&2&&$e("type",o.type)},features:[C]})}return r})(),Od=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({providers:[ea],imports:[gd,_d,Td,Qi,xs,_s,hn]})}return r})();function hb(r,n){r&1&&(a(0,"button",4),d(1,"Back"),l())}function yb(r,n){if(r&1&&(a(0,"mat-step",2),E(1,"preforms-field-group",6),a(2,"div"),x(3,hb,2,0,"button",4),a(4,"button",7),d(5,"Next"),l()()()),r&2){let e=n.$implicit,t=n.$index,o=f();c("stepControl",o.formGroup(e.key))("label",e.label),s(),c("fields",e.fields)("control",o.formGroup(e.key)),s(2),w(t?3:-1)}}function vb(r,n){r&1&&d(0,"Done")}var yn=class extends A{formGroup(n){return this.control.get(n)}};_(yn,"\u0275fac",(()=>{let n;return function(t){return(n||(n=F(yn)))(t||yn)}})()),_(yn,"\u0275cmp",u({type:yn,selectors:[["app-wizard-field"]],features:[C],decls:13,vars:1,consts:[["stepper",""],["orientation","vertical",3,"linear"],[3,"stepControl","label"],["matStepLabel",""],["matButton","","matStepperPrevious",""],["matButton","",3,"click"],[3,"fields","control"],["matButton","","matStepperNext",""]],template:function(e,t){if(e&1){let o=G();a(0,"mat-stepper",1,0),P(2,yb,6,5,"mat-step",2,ue),a(4,"mat-step"),Pe(5,vb,1,0,"ng-template",3),a(6,"p"),d(7,"You are now done."),l(),a(8,"div")(9,"button",4),d(10,"Back"),l(),a(11,"button",5),v("click",function(){j(o);let m=Be(1);return H(m.reset())}),d(12,"Reset"),l()()()()}e&2&&(c("linear",!0),s(2),O(t.field.fields))},dependencies:[ud,pd,Od,Cs,ho,xs,Dd,Pd,ve],encapsulation:2})),yn=S([D({component:"wizard"})],yn);var ta=class extends et{component="wizard";fields;constructor(n){super(n),this.fields=n.fields}};var na=class r{formChange=new I;fields=[new ta({fields:[new xn({key:"profile",description:"Fill out your name",fields:[new z({key:"name",placeholder:"Last name, First name",required:!0})]}),new xn({key:"shipping",description:"Fill out your address",fields:[new z({key:"address",placeholder:"Ex. 1 Main St, New York, NY",required:!0})]})]})];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-extensible-form-wizard"]],outputs:{formChange:"formChange"},features:[L([K,yn])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Rd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldGroup } from '@preforms/ts';
import { TextField } from '@preforms/ts/fields';

import { WizardFieldComponent } from './wizard.component';
import { WizardField } from './wizard.field';

@Component({
  selector: 'app-extensible-form-wizard',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS, WizardFieldComponent],
})
export class ExtensibleFormWizardComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new WizardField({
      fields: [
        new FieldGroup({
          key: 'profile',
          description: 'Fill out your name',
          fields: [
            new TextField({
              key: 'name',
              placeholder: 'Last name, First name',
              required: true,
            }),
          ],
        }),
        new FieldGroup({
          key: 'shipping',
          description: 'Fill out your address',
          fields: [
            new TextField({
              key: 'address',
              placeholder: 'Ex. 1 Main St, New York, NY',
              required: true,
            }),
          ],
        }),
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var Nd=`import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';

import { WizardField } from './wizard.field';
import { PreformsElement } from '@preforms/angular/core';
import { BaseFieldComponent, PreformsFieldGroupComponent } from '@preforms/angular/core';

@PreformsElement({
  component: 'wizard',
})
@Component({
  selector: 'app-wizard-field',
  templateUrl: './wizard.component.html',
  imports: [MatButtonModule, MatStepperModule, PreformsFieldGroupComponent],
})
export class WizardFieldComponent extends BaseFieldComponent<FormGroup, WizardField> {
  formGroup(key: string) {
    return this.control.get(key) as FormGroup;
  }
}
`;var Ld=`<mat-stepper #stepper [linear]="true" orientation="vertical">
  @for (field of field.fields; track $index; let i = $index) {
    <mat-step [stepControl]="formGroup(field.key)" [label]="field.label">
      <preforms-field-group [fields]="field.fields" [control]="formGroup(field.key)" />

      <div>
        @if (i) {
          <button matButton matStepperPrevious>Back</button>
        }
        <button matButton matStepperNext>Next</button>
      </div>
    </mat-step>
  }

  <mat-step>
    <ng-template matStepLabel>Done</ng-template>
    <p>You are now done.</p>
    <div>
      <button matButton matStepperPrevious>Back</button>
      <button matButton (click)="stepper.reset()">Reset</button>
    </div>
  </mat-step>
</mat-stepper>
`;var $d=`import { FieldGroup, FieldWrapper, FieldWrapperConfig } from '@preforms/ts';

export interface WizardFieldConfig extends FieldWrapperConfig {
  fields: FieldGroup[];
}

export class WizardField extends FieldWrapper {
  override component = 'wizard';
  override fields: FieldGroup[];

  constructor(config: WizardFieldConfig) {
    super(config);
    this.fields = config.fields;
  }
}
`;var Bd={id:"extensible-wizard",title:"Wizard Form",description:"Demonstrates how the form engine can be extended with custom fields. This example implements a WizardField component that renders multi-step form sections.",category:"showcase",docs:[ee("cookbook","Cookbook")],component:na,assets:[{label:"TS",language:"typescript",content:Rd},{label:"wizard.component.ts",language:"typescript",content:Nd},{label:"wizard.component.html",language:"html",content:Ld},{label:"wizard.field.ts",language:"typescript",content:$d}]};var zd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FormElement, FieldEventType, TriggerAction } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { NumberField, Select, TextField } from '@preforms/ts/fields';

import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-dynamic-form-fetch',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string): Observable<Partial<FormElement>[]> => {
        // simulate API returning fields based on selection
        const selection = url.split('/').pop();

        const selectField = new Select({
          key: 'product',
          label: 'Select Product',
          value: selection,
          options: [
            { label: 'Product A', value: 'productA' },
            { label: 'Product B', value: 'productB' },
          ],
          triggers: [
            {
              on: FieldEventType.CHANGE,
              do: TriggerAction.FETCH,
              fetchUrl: '/api/forms/$value',
              mode: 'replace', // replace the current form with fetched fields
            },
          ],
        });

        if (selection === 'productA') {
          return of([
            selectField,
            new TextField({
              key: 'productA_feature',
              label: 'Feature A',
              placeholder: 'Enter feature A',
              required: true,
            }),
            new NumberField({
              key: 'productA_quantity',
              label: 'Quantity',
              min: 1,
              value: 1,
            }),
          ]);
        }

        if (selection === 'productB') {
          return of([
            selectField,
            new TextField({
              key: 'productB_color',
              label: 'Color',
              placeholder: 'Enter color',
              required: true,
            }),
            new NumberField({
              key: 'productB_units',
              label: 'Units',
              min: 1,
              value: 1,
            }),
          ]);
        }

        return of([]);
      },
    },
  ],
})
export class DynamicFormFetchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Select({
      key: 'product',
      label: 'Select Product',
      options: [
        { label: 'Product A', value: 'productA' },
        { label: 'Product B', value: 'productB' },
      ],
      triggers: [
        {
          on: FieldEventType.CHANGE,
          do: TriggerAction.FETCH,
          fetchUrl: '/api/forms/$value',
          mode: 'replace', // replace the current form with fetched fields
        },
      ],
    }),
    new TextField({
      key: 'productA_feature',
      label: 'Feature A',
      placeholder: 'Enter feature A',
      required: true,
    }),
    new NumberField({
      key: 'productA_quantity',
      label: 'Quantity',
      min: 1,
      value: 1,
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var ra=class r{formChange=new I;fields=[new Te({key:"product",label:"Select Product",options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]}),new z({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new Ce({key:"productA_quantity",label:"Quantity",min:1,value:1}),new Y];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-dynamic-form-fetch"]],outputs:{formChange:"formChange"},features:[L([K,{provide:In,useValue:n=>{let e=n.split("/").pop(),t=new Te({key:"product",label:"Select Product",value:e,options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]});return e==="productA"?be([t,new z({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new Ce({key:"productA_quantity",label:"Quantity",min:1,value:1})]):e==="productB"?be([t,new z({key:"productB_color",label:"Color",placeholder:"Enter color",required:!0}),new Ce({key:"productB_units",label:"Units",min:1,value:1})]):be([])}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Vd={id:"dynamic-select-fetch",title:"Fetch Form",description:`
 ## Dynamic Form Replacement

This demo shows how to build a **multi-step / conditional form** that completely replaces its fields based on user selection \u2014 using a \`fetch\` trigger in \`'replace'\` mode.

### What it does

- Starts with a single **product selector** dropdown.
- When the user picks "Product A" or "Product B":
  - A \`fetch\` trigger fires on \`CHANGE\`.
  - The custom \`PREFORMS_FETCHER\` simulates an API call to \`/api/forms/{selectedValue}\`.
  - It returns a new array of fields tailored to the chosen product.
  - \`mode: 'replace'\` **overwrites the entire form content** with the returned fields.
- Result: The form dynamically switches between different input sets (e.g. "Feature A + Quantity" vs "Color + Units").

### Key Features

- **Form-level replacement** via \`mode: 'replace'\` on fetch trigger
- Returning **full field definitions** from the fetcher (not just patches)
- Self-referencing trigger on the \`Select\` (\`fetchUrl: '/api/forms/$value'\`)
- Keeping the selected value preserved by including the \`Select\` in every response
- Clean simulation of backend-driven conditional forms

### Code Highlights

\`\`\`ts
// Trigger on the initial Select
triggers: [{
  on: FieldEventType.CHANGE,
  do: TriggerAction.FETCH,
  fetchUrl: '/api/forms/$value',   // $value = current selection
  mode: 'replace'
}]
// Fetcher returns different field sets
if (selection === 'productA') {
  return of([
    selectField,                    // preserve the selector
    new TextField({ key: 'productA_feature', ... }),
    new NumberField({ key: 'productA_quantity', ... }),
  ]);
}
\`\`\`
>  Ideal for wizards, product configurators, onboarding flows,
>  or any form where the structure changes significantly based on early choices \u2014 all without manual component swapping or complex *ngIf logic.
Perfect example of how @preforms/angular turns static forms into fully dynamic, backend-driven experiences.
  `,category:"data-driven",docs:[ee("cookbook","Cookbook")],component:ra,assets:[{label:"TS",language:"typescript",content:zd}]};var oa=class r{formChange=new I;fields=[new z({key:"username",placeholder:"Username",required:!0}),new nt({key:"email",placeholder:"you@example.com"}),new vt({key:"password",hint:"At least 8 characters"}),new Ce({key:"age",min:1,max:120}),new Te({key:"language",options:[new Ye({value:"en",label:"English"}),new Ye({value:"es",label:"Spanish"})]}),new Uo({key:"code",label:"Verification code",length:6}),new Go({key:"score",label:"Score",max:5}),new qo({key:"price",label:"Price",currency:"EUR",min:0}),new Jo({key:"mobile",label:"Mobile",defaultCountry:"CY"}),new Te({key:"interests",label:"Interests",multiple:!0,chips:!0,value:["music"],options:["music","sport","travel"]}),new Ho("notifications",["email","sms"],["email"]),new Me({type:"range",key:"volume",min:0,max:100}),new Me({type:"file",key:"upload"}),new yt({key:"bio",placeholder:"Short bio",maxLength:280}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-form-fields"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var jd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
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
  providers: [NATIVE_FORM_ELEMENTS],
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
`;var Hd={id:"form-fields",title:"Form Fields Reference",description:"Shows all built-in fields with quick examples for each type.",category:"fields",docs:[Ae("field-matrix","Field matrix"),Ae("field-examples","Field examples in JSON")],component:oa,assets:[{label:"TS",language:"typescript",content:jd}]};var Jd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { Submit } from '@preforms/ts/buttons';
import { NumberField, TextField } from '@preforms/ts/fields';
import {
  Dialog,
  Caption,
  List,
  Title,
  TitleLevel,
} from '@preforms/ts/layout';
import { Password } from '@preforms/ts/semantic';

@Component({
  selector: 'app-icons-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [
    provideNativeForms(),
  ],
})
export class IconsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Password({
      hint: 'At least 8 characters. Use a mix of letters and numbers.',
      minLength: 8,
      autocomplete: 'off',
      icons: [
        {
          name: '\u{1F3B2}',
          side: 'left',
          action: 'generatePassword',
          title: 'Generate a random password',
        },
        {
          name: '\u{1F511}',
          side: 'left',
          expressions: [
            "field.type = field.type === 'text' ? 'password' : 'text'",
            "icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'",
          ],
        },
      ],
    }),

    new NumberField({
      key: 'amount',
      value: 0,
      min: 0,
      icons: [
        {
          name: '\u2795',
          side: 'left',
          expressions: ['field.value++'],
        },
        {
          name: '\u2796',
          side: 'right',
          expressions: ['field.value--'],
        },
      ],
    }),

    new TextField({
      key: 'search',
      icons: [
        {
          name: '\u274C',
          side: 'left',
          expressions: ['field.value = null'],
          visible: 'field.value',
        },
      ],
    }),

    new TextField({
      key: 'SKU',
      placeholder: 'Enter unique product SKU',
      icons: [
        {
          name: '\u2139\uFE0F',
          side: 'left',
          command: 'show-modal',
          commandfor: 'sku-info',
        },
      ],
    }),

    new Dialog({
      key: 'sku-info',
      disabled: true,
      closeBtn: true,
      width: '400px',
      height: '350px',
      fields: [
        new Title('What is SKU?', TitleLevel.H2),
        new Caption(
          \`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.\`,
        ),
        new Title('Tips for creating SKUs:', TitleLevel.H3),
        new List([
          'Keep it short and consistent (e.g., EB-AP-2026)',
          'Avoid spaces or special characters',
          'Use a pattern that reflects product type or brand',
        ]),
      ],
    }),

    new TextField({
      key: 'name',
      icons: [
        {
          name: '\u{1F524}',
          side: 'right',
          action: 'uppercase', // custom action injected via token
          title: 'Uppercase text',
        },
      ],
    }),

    // Plain icons beside the label, description and hint: \`slot\` says where. Decoration only.
    new TextField({
      key: 'company',
      label: 'Company',
      description: 'Shown on your invoices.',
      hint: 'You can change this later.',
      icons: [
        { name: '\u{1F3E2}', side: 'left', slot: 'label' },
        { name: '\u26A0\uFE0F', side: 'right', slot: 'label', title: 'Required for invoicing' },
        { name: '\u{1F4C4}', side: 'left', slot: 'description' },
        { name: '\u{1F4A1}', side: 'left', slot: 'hint' },
      ],
    }),

    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var qd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldActionContext } from '@preforms/angular/core';
import { PREFORMS_FIELD_ACTIONS } from '@preforms/angular/core';
import { generatePassword } from './utils/generate-password';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    {
      provide: PREFORMS_FIELD_ACTIONS,
      useValue: {
        randomize: (ctx: FieldActionContext) => {
          // Example: set a random value
          if (ctx.control && typeof ctx.control.setValue === 'function') {
            ctx.control.setValue(Math.floor(Math.random() * 100));
          }
        },
        uppercase: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'string' ? val.toUpperCase() : val);
        },
        generatePassword: (ctx: FieldActionContext) => {
          const newPwd = generatePassword(12, {
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: true,
          });
          ctx.control.setValue(newPwd);
        },
      },
    },
  ],
};
`;var ia=class r{formChange=new I;fields=[new vt({hint:"At least 8 characters. Use a mix of letters and numbers.",minLength:8,autocomplete:"off",icons:[{name:"\u{1F3B2}",side:"left",action:"generatePassword",title:"Generate a random password"},{name:"\u{1F511}",side:"left",expressions:["field.type = field.type === 'text' ? 'password' : 'text'","icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'"]}]}),new Ce({key:"amount",value:0,min:0,icons:[{name:"\u2795",side:"left",expressions:["field.value++"]},{name:"\u2796",side:"right",expressions:["field.value--"]}]}),new z({key:"search",icons:[{name:"\u274C",side:"left",expressions:["field.value = null"],visible:"field.value"}]}),new z({key:"SKU",placeholder:"Enter unique product SKU",icons:[{name:"\u2139\uFE0F",side:"left",command:"show-modal",commandfor:"sku-info"}]}),new On({key:"sku-info",disabled:!0,closeBtn:!0,width:"400px",height:"350px",fields:[new rt("What is SKU?",2),new Pn(`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.`),new rt("Tips for creating SKUs:",3),new li(["Keep it short and consistent (e.g., EB-AP-2026)","Avoid spaces or special characters","Use a pattern that reflects product type or brand"])]}),new z({key:"name",icons:[{name:"\u{1F524}",side:"right",action:"uppercase",title:"Uppercase text"}]}),new z({key:"company",label:"Company",description:"Shown on your invoices.",hint:"You can change this later.",icons:[{name:"\u{1F3E2}",side:"left",slot:"label"},{name:"\u26A0\uFE0F",side:"right",slot:"label",title:"Required for invoicing"},{name:"\u{1F4C4}",side:"left",slot:"description"},{name:"\u{1F4A1}",side:"left",slot:"hint"}]}),new Y];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-icons-form"]],outputs:{formChange:"formChange"},features:[L([Oi()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Gd={id:"icons-fields",title:"Icons & Input Actions",description:`
Demonstrates interactive field icons. Includes:
- Password show/hide and generate buttons
- Number increment/decrement icons
- Clearable text field
- Info icon triggering a dialog
- Plain icons beside a label, description and hint
- Custom event triggers
`,category:"fields",docs:[Ae("icons","Icons")],component:ia,assets:[{label:"TS",language:"typescript",content:Jd},{label:"App Config",language:"typescript",content:qd}]};var aa=class extends ge{constructor(n){super({component:"editor",key:n})}};var sa=class r{formChange=new I;fields=[new aa("blogContent"),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-lazy-loading"]],outputs:{formChange:"formChange"},decls:1,vars:1,consts:[[2,"max-width","none",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Ud=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { Submit } from '@preforms/ts/buttons';
import { EditorField } from './editor';

@Component({
  selector: 'app-lazy-loading',
  template: \` <preforms style="max-width: none" (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
})
export class LazyLoadingFieldsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [new EditorField('blogContent'), new Submit('Save')];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var Wd=`import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BaseFieldComponent } from '@preforms/angular/core';
import { FormField } from '@preforms/ts';
import { QuillModule } from 'ngx-quill';

export class EditorField extends FormField<string> {
  constructor(key: string) {
    super({ component: 'editor', key });
  }
}

@Component({
  selector: 'app-editor',
  imports: [QuillModule, ReactiveFormsModule],
  template: '<quill-editor [formControl]="control" />',
})
export class EditorComponent
  extends BaseFieldComponent<FormControl<string>, EditorField>
  implements OnInit
{
  // The injected document works on the server too (a prerender has no global \`document\`).
  private readonly document = inject(DOCUMENT);

  // lazy load css
  ngOnInit() {
    const id = 'quill-theme';
    if (!this.document.getElementById(id)) {
      const link = this.document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css';
      this.document.head.appendChild(link);
    }
  }
}`;var Kd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    providePreformsLazyFields([
      {
        type: 'editor',
        loader: () => import('./custom-form-fields/editor/editor.component')
          .then((m) => m.EditorComponent),
      },
    ]),
  ],
};
`;var Yd={id:"lazy-loading-fields",title:"Lazy Loaded Fields",description:"Demonstrates lazy-loading custom fields. The editor field component is loaded only when required.",category:"customising",docs:[ee("cookbook","Cookbook")],component:sa,assets:[{label:"TS",language:"typescript",content:Ud},{label:"editor.component.ts",language:"typescript",content:Wd},{label:"app.config.ts",language:"typescript",content:Kd}]};var Ab=(r,n)=>n.id;function Db(r,n){if(r&1&&(R(0,"p",3),d(1),B()),r&2){let e=n.$implicit;s(),yr("",e.id,": ",e.message)}}function Pb(r,n){r&1&&(R(0,"p",4),d(1,"none"),B())}function Ob(r,n){r&1&&(R(0,"details",7)(1,"summary"),d(2,"The JSON"),B(),R(3,"pre",9),d(4),B()()),r&2&&(s(4),h(n))}function Rb(r,n){if(r&1&&(R(0,"p",8),d(1),B()),r&2){let e=n.$implicit;s(),h(e)}}function Nb(r,n){r&1&&(R(0,"p",4),d(1,"empty (is "),R(2,"code"),d(3,"[debug]"),B(),d(4," on?)"),B())}function Lb(r,n){if(r&1){let e=G();R(0,"section",0)(1,"h3"),d(2,"State"),B(),R(3,"p",1),d(4),B(),R(5,"h3"),d(6,"Value"),B(),R(7,"pre",2),d(8),mt(9,"json"),B(),R(10,"h3"),d(11,"Errors"),B(),P(12,Db,2,2,"p",3,Ab,!1,Pb,2,0,"p",4),R(15,"h3"),d(16,"Form"),B(),R(17,"p")(18,"button",5),hr("click",function(){j(e);let o=f();return H(o.exportForm())}),d(19," Copy form as JSON "),B(),R(20,"span",6),d(21),B()(),x(22,Ob,5,1,"details",7),R(23,"h3"),d(24,"Trigger log"),B(),P(25,Rb,2,1,"p",8,ue,!1,Nb,5,0,"p",4),B()}if(r&2){let e,t=n,o=f();s(4),ml(" valid: ",t.state.valid()," \xB7 dirty: ",t.state.dirty()," \xB7 touched: ",t.state.touched()," \xB7 pending: ",t.state.pending()," "),s(4),h(Cn(9,9,t.state.value())),s(4),O(t.state.errors()),s(9),h(o.exportStatus()),s(),w((e=o.exported())?22:-1,e),s(3),O(o.log())}}var la=class r{form=$(void 0);set for(n){this.form.set(n)}exported=$("");exportStatus=$("");formJson(){return JSON.stringify(this.form()?.fields??[],null,2)}async exportForm(){let n=this.formJson();this.exported.set(n);try{await navigator.clipboard.writeText(n),this.exportStatus.set("Copied")}catch{this.exportStatus.set("Copy failed: select the JSON below")}}log=Ie(()=>[...this.form()?.traces()??[]].reverse().map($b));static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["preforms-debug"]],inputs:{for:"for"},decls:1,vars:1,consts:[["aria-label","Form debug panel",1,"preforms-debug"],[1,"preforms-debug-state"],[1,"preforms-debug-value"],[1,"preforms-debug-error"],[1,"preforms-debug-none"],["type","button",1,"preforms-debug-export",3,"click"],["role","status",1,"preforms-debug-export-status"],[1,"preforms-debug-export-details"],[1,"preforms-debug-trace"],[1,"preforms-debug-json"]],template:function(e,t){if(e&1&&x(0,Lb,28,11,"section",0),e&2){let o;w((o=t.form())?0:-1,o)}},dependencies:[ko],styles:[".preforms-debug[_ngcontent-%COMP%]{font:12px/1.4 ui-monospace,monospace;padding:.5rem;border:1px dashed currentColor}.preforms-debug[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:.5rem 0 .25rem;font-size:12px}.preforms-debug[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .preforms-debug[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;white-space:pre-wrap}"],changeDetection:0})};function $b(r){let n=r.target?`(${(Array.isArray(r.target)?r.target:[r.target]).join(", ")})`:"";return`${r.fieldId||"(form)"} ${r.event} \u2192 ${r.trigger?`${r.trigger}: `:""}${r.action}${n} \xB7 ${r.outcome}`}function Bb(r,n){if(r&1&&E(0,"preforms-debug",4),r&2){f();let e=Be(4);c("for",e)}}var ma=class r{showDebug=!1;formChange=new I;fields=[new Ce({key:"id",value:2316,hidden:!0}),new Br({src:"chickengarlic.jpg",width:"400px"}),new rt("Garlic Knot Chicken Breasts"),new rt("$9.34 \u{1F3F7}\uFE0F",2),new Pn("Tender chicken breast with garlic, rosemary, and a hint of lemon."),new _t({label:"Sides Dish",className:"preforms-card",icons:[{name:"\u{1F957}",side:"left",slot:"label"}],fields:[new Ar({key:"side",label:"",options:[new Ye({value:"na",label:"No Side",description:"$0.00"}),new Ye({value:"fries",label:"Fries",description:"$5.00"}),new Ye({value:"rice",label:"Rice",description:"$4.50"})],required:!0})]}),new _t({label:"Cutlery",className:"preforms-card",icons:[{name:"\u{1F374}",side:"left",slot:"label"}],fields:[new jn({key:"cutlery",label:"Add cutlery"})]}),new _t({label:"Notes",className:"preforms-card",icons:[{name:"\u{1F4DD}",side:"left",slot:"label"}],fields:[new yt({key:"notes",label:"",aria:{"aria-label":"Notes"},placeholder:"it may not be possible to meet all requests"})]}),new mi,new Ct({position:"space-between",fields:[new Ce({key:"amount",label:"",aria:{"aria-label":"Quantity"},value:1,readonly:!0,min:1,max:5,icons:[{name:"\u2795",side:"left",action:"increment"},{name:"\u2796",side:"right",action:"decrement"}],className:"amount-control"}),new Y({label:"Add $9.34",className:"order-btn",triggers:[{on:"change",do:"fetch",fetchUrl:"/api/calculate-price?amount={amount}&side={side}",source:["side","amount"],mode:"patch"}]})]})];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-order-form-demo"]],outputs:{formChange:"formChange"},features:[L([Oi(),{provide:In,useValue:n=>{let e=new URLSearchParams(n.split("?")[1]),t=Number(e.get("amount")??1),o=e.get("side"),b=(9.34+({fries:5,rice:4.5}[o]??0))*t;return be([{label:`Add $${b.toFixed(2)}`}])}}])],decls:6,vars:3,consts:[["form",""],[1,"debug-toggle"],["type","checkbox",3,"change"],["className","product-form",3,"submittedData","fields","debug"],[3,"for"]],template:function(e,t){e&1&&(a(0,"label",1)(1,"input",2),v("change",function(){return t.showDebug=!t.showDebug}),l(),d(2," Show the debug panel "),l(),a(3,"preforms",3,0),v("submittedData",function(i){return t.logData(i)}),l(),x(5,Bb,1,1,"preforms-debug",4)),e&2&&(s(3),c("fields",t.fields)("debug",t.showDebug),s(2),w(t.showDebug?5:-1))},dependencies:[J,la],styles:[`.product-form{max-width:400px;--preforms-icon-gap: .6rem;--preforms-choice-pad: .4rem .6rem;--preforms-choice-checked: var(--indigo-dim)}.product-form .amount-control{--preforms-focus-outline: none;border:1px solid var(--indigo);border-radius:25px}.product-form .amount-control:focus-within{box-shadow:0 0 0 3px var(--indigo-dim)}.product-form .amount-control .preforms-input{width:50px;border:0;background:none;text-align:center}.product-form .amount-control .preforms-input::-webkit-inner-spin-button{appearance:none}.product-form .amount-control button{height:100%;padding:.4rem}.product-form .amount-control button:active{scale:.8}.product-form .preforms-row-item:has(.order-btn){min-width:10rem}.product-form button.order-btn{width:100%;padding:.6rem 2rem;border-radius:25px;font-weight:700}
`],encapsulation:2})};var Qd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PreformsDebugPanel } from '@preforms/angular/debug';
import { PREFORMS_FETCHER } from '@preforms/angular/core';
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
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string): Observable<Partial<FormElement>[]> => {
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
      },
    },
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
`;var Zd=`.product-form {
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
`;var Xd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { FieldActionContext } from '@preforms/angular/core';
import { PREFORMS_FIELD_ACTIONS } from '@preforms/angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    {
      provide: PREFORMS_FIELD_ACTIONS,
      useValue: {
        increment: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'number' ? Math.min(val + 1, ctx.field.max) : val);
        },
        decrement: (ctx: FieldActionContext) => {
          const val = ctx.control.value;
          ctx.control.setValue(typeof val === 'number' ? Math.max(val - 1, ctx.field.min) : val);
        },
      },
    },
  ],
};
`;var ec={id:"order-form",title:"Order Form",description:`
  Modern product/order form demo built with @preforms/angular featuring:

  - live price recalculation
  - dynamic submit button text
  - quantity stepper with emoji buttons
  - conditional field visibility/logic
  - fieldsets, rows & dividers
  - product image + rich typography
  - fully declarative field & layout definition

  No handwritten template HTML or reactive forms boilerplate \u2014 everything is defined in clean TypeScript objects.
  `,component:ma,category:"showcase",docs:[ee("cookbook","Cookbook")],assets:[{label:"TS",language:"typescript",content:Qd},{label:"SCSS",language:"css",content:Zd},{label:"App Config",language:"typescript",content:Xd}]};var tc=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Select } from '@preforms/ts/fields';
import { Divider, Title, TitleLevel, Caption } from '@preforms/ts/layout';

@Component({
  selector: 'app-room-selection',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class RoomSelectionComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Select({
      key: 'room',
      value: 'king',
      label: 'Choose a room',
      options: ['king', 'queen', 'junior'],
      required: true,
      triggers: [
        {
          on: 'change',
          do: 'update',
          state: { hidden: true },
          target: [
            'king-title',
            'queen-title',
            'junior-title',
            'king-description',
            'queen-description',
            'junior-description',
          ],
        },
        {
          on: 'change',
          do: 'update',
          state: { hidden: false },
          target: ['$value-title', '$value-description'],
        },
      ],
    }),

    new Divider({ label: 'Room Details' }),

    new Title({ value: 'King Room', id: 'king-title' }, TitleLevel.H2),
    new Title({ value: 'Queen Room', hidden: true, id: 'queen-title' }, TitleLevel.H2),
    new Title({ value: 'Junior Room', hidden: true, id: 'junior-title' }, TitleLevel.H2),

    new Caption({
      value: \`A majestic retreat designed for travelers who appreciate space and elegance. 
The King Room features a sprawling bed fit for royalty, panoramic city views, 
and an oversized lounge area perfect for relaxing after a day of adventure.\`,
      id: 'king-description',
    }),

    new Caption({
      value: \`Comfort meets sophistication in the Queen Room. Cozy yet stylish, 
it boasts a plush queen-sized bed, ambient lighting, and curated decor.\`,
      hidden: true,
      id: 'queen-description',
    }),

    new Caption({
      value: \`The Junior Room is compact but clever. Smart furniture and quirky 
design touches make it perfect for travelers who want efficiency with style.\`,
      hidden: true,
      id: 'junior-description',
    }),

    new Submit('Book Room'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var da=class r{formChange=new I;fields=[new Te({key:"room",value:"king",label:"Choose a room",options:["king","queen","junior"],required:!0,triggers:[{on:"change",do:"update",state:{hidden:!0},target:["king-title","queen-title","junior-title","king-description","queen-description","junior-description"]},{on:"change",do:"update",state:{hidden:!1},target:["$value-title","$value-description"]}]}),new It({label:"Room Details"}),new rt({value:"King Room",id:"king-title"},2),new rt({value:"Queen Room",hidden:!0,id:"queen-title"},2),new rt({value:"Junior Room",hidden:!0,id:"junior-title"},2),new Pn({value:`A majestic retreat designed for travelers who appreciate space and elegance. 
The King Room features a sprawling bed fit for royalty, panoramic city views, 
and an oversized lounge area perfect for relaxing after a day of adventure.`,id:"king-description"}),new Pn({value:`Comfort meets sophistication in the Queen Room. Cozy yet stylish, 
it boasts a plush queen-sized bed, ambient lighting, and curated decor.`,hidden:!0,id:"queen-description"}),new Pn({value:`The Junior Room is compact but clever. Smart furniture and quirky 
design touches make it perfect for travelers who want efficiency with style.`,hidden:!0,id:"junior-description"}),new Y("Book Room")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-room-selection"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var nc={id:"room-selection",title:"Dynamic Content",description:"Shows how triggers can dynamically reveal content based on a selected value. Selecting a room type displays the corresponding title and description.",category:"validation",docs:[ee("cookbook","Cookbook")],component:da,assets:[{label:"TS",language:"typescript",content:tc}]};var rc=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField } from '@preforms/ts/fields';

@Component({
  selector: 'app-validation-form',
  template: \` <preforms (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class ValidationFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();
  fields = [
    new TextField({
      key: 'username',
      hint: '3-30 characters. No spaces.',
      minLength: 3,
      maxLength: 30,
      pattern: ['^[a-zA-Z0-9_]+$', 'letters, numbers, underscore only'],
      required: true,
    }),

    new Submit('Save'),
  ];
  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var ca=class r{formChange=new I;fields=[new z({key:"username",hint:"3-30 characters. No spaces.",minLength:3,maxLength:30,pattern:["^[a-zA-Z0-9_]+$","letters, numbers, underscore only"],required:!0}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-validation-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var oc={id:"simple-validation-form",title:"Simple validation",description:"A text field with required, minimum and maximum length and a pattern rule, each with its own error message.",component:ca,category:"validation",docs:[ee("cookbook","Cookbook"),Ae("accessibility","Accessibility")],assets:[{label:"TS",language:"typescript",content:rc}]};var ic=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import {
  FieldButton,
  FieldGroup,
  FieldWrapper,
  FieldEventType,
  TriggerAction,
} from '@preforms/ts';
import {
  InputField,
  NumberField,
  OutputField,
  Select,
} from '@preforms/ts/fields';
import { Dialog, Divider, FormImage, Title } from '@preforms/ts/layout';

import { from } from 'rxjs';

function randomIntBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createPlayer(playerName: string, url = '$value', showdown = 'back_default') {
  return new FieldGroup({
    key: playerName,
    hidden: true,
    fields: [
      new FormImage({
        src: '',
        key: 'image',
        id: \`\${playerName}-image\`,
      }),
      new InputField({
        type: 'number',
        key: 'hp',
        id: \`\${playerName}-hp\`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'attack',
        id: \`\${playerName}-attack\`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'defense',
        id: \`\${playerName}-defense\`,
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new NumberField({
        key: 'hit',
        id: \`\${playerName}-hit\`,
        readonly: true,
        className: 'hit',
      }),
      new OutputField({
        key: 'damage',
        id: \`\${playerName}-damage\`,
        calculation: \`
        \${playerName}.hit ? Number(\${playerName}.defense) - Number(\${playerName}.hit) : 0\`,
        for: ['p1', 'p2'],
        // hidden: true,
      }),
    ],
    triggers: [
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.FETCH,
        fetchUrl: url,
        source: 'pokemon',
        mode: 'patch',
        projection: {
          target: 'value',
          select: {
            hp: 'stats[0].base_stat',
            attack: 'stats[1].base_stat',
            defense: 'stats[2].base_stat',
            image: \`sprites.other.showdown.\${showdown}\`,
          },
        },
      },
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.UPDATE,
        state: {
          hidden: false,
        },
      },
    ],
  });
}

@Component({
  selector: 'app-dynamic-form-fetch-remote',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" className="pokemon" />\`,
  imports: [Preforms],
  styles: [
    \`
      .pokemon {
        .grid {
          max-width: 400px;
          padding: 20px;
          display: grid;
          grid-template-areas: 'a a' 'b b';
          gap: 10px;
          grid-auto-rows: 40px 300px;
          align-items: end;
        }

        .hit {
          .preforms-input-field {
            all: unset;
          }
        }

        .indicator {
          .preforms-input-field {
            max-width: 100%;
          }
        }

        .primary {
          background-color: rgb(255, 187, 0);
          padding: 0.6rem 2rem;
          border: 1px solid #cfd6e3;
          border-radius: 25px;
          font-weight: 700;
          margin-top: 30px;
          display: inline-block;
        }
      }
    \`,
  ],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        return from(fetch(url).then((res) => res.json()));
      },
    },
  ],
  encapsulation: ViewEncapsulation.None,
})
export class DynamicFormFetchRemoteComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new OutputField({
      key: 'score',
      calculation: 'Number(p1.damage) > Number(p2.damage)',
      for: ['p1', 'p2'],
      hidden: true,
    }),
    new Dialog({
      key: 'popup',
      fields: [],
      triggers: [
        {
          on: 'change',
          do: 'update',
          state: {
            fields: [new Title('You win!')],
          },
          condition: true,
          source: 'score',
        },
        {
          on: 'change',
          do: 'update',
          state: {
            fields: [new Title('You lose!')],
          },
          condition: false,
          source: 'score',
        },
      ],
    }),

    new FieldWrapper({
      className: 'grid',
      fields: [
        new Divider({ label: 'Player' }),
        new Divider({ label: 'Enemy' }),
        createPlayer('p1'),
        createPlayer(
          'p2',
          'https://pokeapi.co/api/v2/pokemon/' + randomIntBetween(1, 151),
          'front_default',
        ),
      ],
    }),
    new Divider({ label: 'Play!' }),
    new Select({
      key: 'type',
      label: 'Select Pokemon Type',
      options: [],
      triggers: [
        {
          on: FieldEventType.INIT,
          do: TriggerAction.FETCH,
          fetchUrl: 'https://pokeapi.co/api/v2/type/',
          mode: 'patch',
          projection: {
            target: 'options',
            select: {
              value: 'url',
              label: 'name',
            },
            source: 'results',
          },
        },
      ],
    }),
    new Select({
      key: 'pokemon',
      label: 'Select Pokemon',
      hidden: true,
      options: [],
      triggers: [
        {
          on: FieldEventType.CHANGE,
          source: 'type',
          do: TriggerAction.FETCH,
          fetchUrl: '$value',
          mode: 'patch',
          projection: {
            target: 'options',
            select: {
              value: 'pokemon.url',
              label: 'pokemon.name',
            },
            source: 'pokemon',
          },
        },
        {
          on: FieldEventType.SELECT,
          source: 'type',
          do: TriggerAction.UPDATE,
          state: {
            hidden: false,
          },
        },
      ],
    }),
    new FieldButton({
      type: 'button',
      label: 'Attack!',
      hidden: true,
      className: 'primary',
      triggers: [
        {
          on: 'select',
          source: 'pokemon',
          do: 'update',
          state: {
            hidden: false,
          },
        },
        {
          on: 'click',
          do: 'update',
          state: {
            value: {
              hit: 'p1.attack',
            },
          },
          target: ['p2'],
        },
        {
          on: 'click',
          do: 'update',
          state: {
            value: {
              hit: 'p2.attack',
            },
          },
          target: ['p1'],
        },
        {
          on: 'click',
          do: TriggerAction.OPEN_DIALOG,
          target: 'popup',
          debounce: 500,
        },
      ],
    }),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;function Gb(r,n){return Math.floor(Math.random()*(n-r+1))+r}function ac(r,n="$value",e="back_default"){return new xn({key:r,hidden:!0,fields:[new Br({src:"",key:"image",id:`${r}-image`}),new Me({type:"number",key:"hp",id:`${r}-hp`,value:0,className:"indicator",readonly:!0}),new Me({type:"number",key:"attack",id:`${r}-attack`,value:0,className:"indicator",readonly:!0}),new Me({type:"number",key:"defense",id:`${r}-defense`,value:0,className:"indicator",readonly:!0}),new Ce({key:"hit",id:`${r}-hit`,readonly:!0,className:"hit"}),new Dn({key:"damage",id:`${r}-damage`,calculation:`
        ${r}.hit ? Number(${r}.defense) - Number(${r}.hit) : 0`,for:["p1","p2"]})],triggers:[{on:"select",do:"fetch",fetchUrl:n,source:"pokemon",mode:"patch",projection:{target:"value",select:{hp:"stats[0].base_stat",attack:"stats[1].base_stat",defense:"stats[2].base_stat",image:`sprites.other.showdown.${e}`}}},{on:"select",do:"update",state:{hidden:!1}}]})}var pa=class r{formChange=new I;fields=[new Dn({key:"score",calculation:"Number(p1.damage) > Number(p2.damage)",for:["p1","p2"],hidden:!0}),new On({key:"popup",fields:[],triggers:[{on:"change",do:"update",state:{fields:[new rt("You win!")]},condition:!0,source:"score"},{on:"change",do:"update",state:{fields:[new rt("You lose!")]},condition:!1,source:"score"}]}),new et({className:"grid",fields:[new It({label:"Player"}),new It({label:"Enemy"}),ac("p1"),ac("p2","https://pokeapi.co/api/v2/pokemon/"+Gb(1,151),"front_default")]}),new It({label:"Play!"}),new Te({key:"type",label:"Select Pokemon Type",options:[],triggers:[{on:"init",do:"fetch",fetchUrl:"https://pokeapi.co/api/v2/type/",mode:"patch",projection:{target:"options",select:{value:"url",label:"name"},source:"results"}}]}),new Te({key:"pokemon",label:"Select Pokemon",hidden:!0,options:[],triggers:[{on:"change",source:"type",do:"fetch",fetchUrl:"$value",mode:"patch",projection:{target:"options",select:{value:"pokemon.url",label:"pokemon.name"},source:"pokemon"}},{on:"select",source:"type",do:"update",state:{hidden:!1}}]}),new tt({type:"button",label:"Attack!",hidden:!0,className:"primary",triggers:[{on:"select",source:"pokemon",do:"update",state:{hidden:!1}},{on:"click",do:"update",state:{value:{hit:"p1.attack"}},target:["p2"]},{on:"click",do:"update",state:{value:{hit:"p2.attack"}},target:["p1"]},{on:"click",do:"openDialog",target:"popup",debounce:500}]})];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-dynamic-form-fetch-remote"]],outputs:{formChange:"formChange"},features:[L([K,{provide:In,useValue:n=>$s(fetch(n).then(e=>e.json()))}])],decls:1,vars:1,consts:[["className","pokemon",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],styles:[`.pokemon .grid{max-width:400px;padding:20px;display:grid;grid-template-areas:"a a" "b b";gap:10px;grid-auto-rows:40px 300px;align-items:end}.pokemon .hit .preforms-input-field{all:unset}.pokemon .indicator .preforms-input-field{max-width:100%}.pokemon .primary{background-color:#fb0;padding:.6rem 2rem;border:1px solid #cfd6e3;border-radius:25px;font-weight:700;margin-top:30px;display:inline-block}
`],encapsulation:2})};var sc={id:"dynamic-select-fetch-remote",title:"Pokemon Game",description:`
  # Remote Fetch + Projection Example

This example shows how to fetch remote data and map it into multiple fields when a user selects a value.

---

## What this example demonstrates

- Remote API fetch
- Mapping API response to fields (projection)
- Updating multiple fields from one request
- Calculated fields
- Event \u2192 Trigger \u2192 Action flow

---

## Basic Idea

Change \u2192 Fetch \u2192 Map Response \u2192 Update Fields \u2192 Recalculate

Everything is configured declaratively in the field model.

---

## Triggering a Remote Fetch

When the user selects a value, a fetch action is triggered.

\`\`\`ts
{
  triggers: [
    {
      on: 'change',
      do: 'fetch',
      fetchUrl: '$value',
      projection: {
        hp: 'stats[0].base_stat',
        attack: 'stats[1].base_stat',
        defense: 'stats[2].base_stat',
        image: 'sprites.other.showdown.front_default'
      }
      source: 'type',
    }
  ]
}
\`\`\`

The engine will:
1. Call the API  
2. Read the response  
3. Map values into fields  
4. Update the UI  

---

## Projection (Mapping API Response)

Projection maps API response fields into form fields.

\`\`\`ts
{
  projection: {
    hp: 'stats[0].base_stat',
    attack: 'stats[1].base_stat',
    defense: 'stats[2].base_stat',
    image: 'sprites.other.showdown.front_default'
  }
}
\`\`\`

This allows updating multiple fields from a single API response without writing component code.

---

## Calculated Fields

Fields can calculate values based on other fields.

\`\`\`ts
new OutputField({
  key: 'damage',
  label: 'Damage',
  calculation: 'Number(player.attack) - Number(opponent.defense) / 2'
})
\`\`\`

Calculated fields automatically update when dependent values change.

---

## Mental Model

Think in this pattern when building forms:

User action \u2192 Trigger \u2192 Action \u2192 State update \u2192 UI update

Examples:
- Select value \u2192 fetch related data  
- Enter input \u2192 validate asynchronously  
- Change number \u2192 recalculate result  
- Click button \u2192 trigger action  
- Select item \u2192 load additional details  

---

## Why This Example Matters

This example demonstrates that Preforms is not just a form renderer.  
It is a declarative, event-driven form engine where behavior is defined using triggers and actions instead of component code.

---

## One Sentence Summary

> When something happens, trigger an action that updates field state, and the UI updates automatically.
  
  `,category:"showcase",docs:[ee("cookbook","Cookbook")],component:pa,assets:[{label:"TS",language:"typescript",content:ic}]};var Ub=(r,n)=>n.label,Wb=(r,n)=>n.name;function Kb(r,n){if(r&1){let e=G();a(0,"button",7),v("click",function(){let o=j(e).$implicit,i=f();return H(i.apply(o))}),d(1),l()}if(r&2){let e=n.$implicit,t=f();ie("active",e===t.active),s(),ne(" ",e.label," ")}}function Yb(r,n){if(r&1){let e=G();a(0,"label")(1,"code"),d(2),l(),a(3,"input",8),v("input",function(o){let i=j(e).$implicit,m=f();return H(m.set(i.name,o.target.value))}),l()()}if(r&2){let e=n.$implicit,t=f();s(2),h(e.name),s(),c("placeholder",e.fallback)("value",t.values[e.name]||"")}}var lc=[{label:"System dark",scheme:"dark",tokens:{}},{label:"System light",scheme:"light",tokens:{}},{label:"Violet",scheme:"light",tokens:{"--preforms-accent":"#7c3aed","--preforms-on-accent":"#ffffff","--preforms-field":"#f5f3ff","--preforms-border":"#c4b5fd","--preforms-muted":"#6d28d9","--preforms-surface":"#ede9fe"}},{label:"Compact, square",scheme:"dark",tokens:{"--preforms-radius":"0","--preforms-gap":"0.5rem","--preforms-control-pad":"0.25rem","--preforms-pill-radius":"0"}}],Qb=[{name:"--preforms-border",fallback:"currentColor 25%"},{name:"--preforms-radius",fallback:"0.5rem"},{name:"--preforms-field",fallback:"Field"},{name:"--preforms-surface",fallback:"Canvas"},{name:"--preforms-muted",fallback:"currentColor 60%"},{name:"--preforms-danger",fallback:"#dc2626"},{name:"--preforms-accent",fallback:"AccentColor"},{name:"--preforms-on-accent",fallback:"AccentColorText"},{name:"--preforms-gap",fallback:"1rem"},{name:"--preforms-control-pad",fallback:"0.5rem"},{name:"--preforms-array-pad",fallback:"0.5rem"},{name:"--preforms-dialog-radius",fallback:"var(--preforms-radius)"},{name:"--preforms-dialog-width",fallback:"min(90vw, 500px)"},{name:"--preforms-pill-radius",fallback:"999px"},{name:"--preforms-backdrop",fallback:"rgb(0 0 0 / 0.45)"},{name:"--preforms-shadow",fallback:"0 8px 24px rgb(0 0 0 / 0.2)"},{name:"--preforms-font-size-sm",fallback:"0.85rem"},{name:"--preforms-line-height",fallback:"1.4"}],ua=class r{formChange=new I;presets=lc;tokens=Qb;active=lc[0];scheme="dark";values={};fields=[new _t({label:"Account",fields:[new Ct([new z({key:"name",label:"Name",description:"As shown on your profile",required:!0}),new Te({key:"plan",label:"Plan",options:[new Ye({value:"free",label:"Free"}),new Ye({value:"pro",label:"Pro"})]})]),new z({key:"email",label:"Email",hint:"Required: leave it empty and submit to see the invalid state",required:!0}),new yt({key:"notes",label:"Notes",rows:3}),new jn({key:"news",label:"Send me product news"})]}),new It({label:"Actions"}),new Ct([new tt({type:"button",label:"Open dialog",command:"show-modal",commandfor:"theme-dialog"}),new Y("Save")]),new On({id:"theme-dialog",width:"420px",height:"240px",closeBtn:!0,fields:[new yt({key:"comment",label:"Comment",rows:3}),new Ct([new Y("Save")])]})];apply(n){this.active=n,this.scheme=n.scheme,this.values=g({},n.tokens)}set(n,e){let t=k(g({},this.values),{[n]:e});e.trim()||delete t[n],this.values=t,this.active=void 0}setCount(){return Object.keys(this.values).length}scopeStyle(){let n=Object.fromEntries(this.tokens.map(e=>[e.name,"initial"]));return g(g({"color-scheme":this.scheme},n),this.values)}css(){let n=Object.entries(this.values).map(([e,t])=>`  ${e}: ${t};`);return`.my-theme {
  color-scheme: ${this.scheme};${n.length?`
`+n.join(`
`):""}
}`}logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-theming"]],outputs:{formChange:"formChange"},features:[L([K])],decls:13,vars:5,consts:[[1,"presets"],["type","button",3,"active"],[1,"scope"],[3,"submittedData","fields"],[1,"editor"],[1,"grid"],[1,"css"],["type","button",3,"click"],[3,"input","placeholder","value"]],template:function(e,t){e&1&&(a(0,"div",0),P(1,Kb,2,3,"button",1,Ub),l(),a(3,"div",2)(4,"preforms",3),v("submittedData",function(i){return t.logData(i)}),l()(),a(5,"details",4)(6,"summary"),d(7),l(),a(8,"div",5),P(9,Yb,4,3,"label",null,Wb),l()(),a(11,"pre",6),d(12),l()),e&2&&(s(),O(t.presets),s(2),Tn(t.scopeStyle()),s(),c("fields",t.fields),s(3),ne("Edit tokens (",t.setCount()," set)"),s(2),O(t.tokens),s(3),h(t.css()))},dependencies:[J],styles:[`app-theming{display:block}app-theming .presets{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem}app-theming .presets button{padding:.35rem .75rem;border:1px solid var(--border);border-radius:6px;background:transparent;color:var(--body);font:inherit;cursor:pointer}app-theming .presets button.active{border-color:var(--indigo);color:var(--indigo)}app-theming .scope{padding:1.25rem;border:1px solid var(--border);border-radius:10px;background:Canvas;color:CanvasText}app-theming .scope .preforms-input,app-theming .scope .preforms-textarea{width:100%;min-width:0}app-theming .editor{margin-top:1rem}app-theming .editor .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(18rem,1fr));gap:.5rem 1rem;margin-top:.75rem}app-theming .editor label{display:flex;flex-direction:column;gap:.2rem;font-size:.8rem;color:var(--muted)}app-theming .editor input{padding:.35rem .5rem;border:1px solid var(--border);border-radius:6px;background:var(--ink);color:var(--body);font:inherit}app-theming .css{margin:1rem 0 0;padding:.75rem 1rem;border-radius:8px;background:var(--ink);color:var(--body);font-family:var(--mono);font-size:.8rem;white-space:pre-wrap}
`],encapsulation:2})};var mc=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FieldButton, FieldOption } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import {
  Checkbox,
  Select,
  Textarea,
  TextField,
} from '@preforms/ts/fields';
import { Dialog, Divider, Fieldset, FormRow } from '@preforms/ts/layout';

type Tokens = Record<string, string>;

interface Preset {
  label: string;
  scheme: 'light' | 'dark';
  tokens: Tokens;
}

// Tokens are only read by the components. Setting none follows color-scheme.
const PRESETS: Preset[] = [
  { label: 'System dark', scheme: 'dark', tokens: {} },
  { label: 'System light', scheme: 'light', tokens: {} },
  {
    label: 'Violet',
    scheme: 'light',
    tokens: {
      '--preforms-accent': '#7c3aed',
      '--preforms-on-accent': '#ffffff',
      '--preforms-field': '#f5f3ff',
      '--preforms-border': '#c4b5fd',
      '--preforms-muted': '#6d28d9',
      '--preforms-surface': '#ede9fe',
    },
  },
  {
    label: 'Compact, square',
    scheme: 'dark',
    tokens: {
      '--preforms-radius': '0',
      '--preforms-gap': '0.5rem',
      '--preforms-control-pad': '0.25rem',
      '--preforms-pill-radius': '0',
    },
  },
];

const TOKENS: { name: string; fallback: string }[] = [
  { name: '--preforms-border', fallback: 'currentColor 25%' },
  { name: '--preforms-radius', fallback: '0.5rem' },
  { name: '--preforms-field', fallback: 'Field' },
  { name: '--preforms-surface', fallback: 'Canvas' },
  { name: '--preforms-muted', fallback: 'currentColor 60%' },
  { name: '--preforms-danger', fallback: '#dc2626' },
  { name: '--preforms-accent', fallback: 'AccentColor' },
  { name: '--preforms-on-accent', fallback: 'AccentColorText' },
  { name: '--preforms-gap', fallback: '1rem' },
  { name: '--preforms-control-pad', fallback: '0.5rem' },
  { name: '--preforms-array-pad', fallback: '0.5rem' },
  { name: '--preforms-dialog-radius', fallback: 'var(--preforms-radius)' },
  { name: '--preforms-dialog-width', fallback: 'min(90vw, 500px)' },
  { name: '--preforms-pill-radius', fallback: '999px' },
  { name: '--preforms-backdrop', fallback: 'rgb(0 0 0 / 0.45)' },
  { name: '--preforms-shadow', fallback: '0 8px 24px rgb(0 0 0 / 0.2)' },
  { name: '--preforms-font-size-sm', fallback: '0.85rem' },
  { name: '--preforms-line-height', fallback: '1.4' },
];

@Component({
  selector: 'app-theming',
  template: \`
    <div class="presets">
      @for (p of presets; track p.label) {
        <button type="button" (click)="apply(p)" [class.active]="p === active">
          {{ p.label }}
        </button>
      }
    </div>

    <!-- The tokens are set on this wrapper only; nothing is declared on :root. -->
    <div class="scope" [style]="scopeStyle()">
      <preforms (submittedData)="logData($event)" [fields]="fields" />
    </div>

    <details class="editor">
      <summary>Edit tokens ({{ setCount() }} set)</summary>
      <div class="grid">
        @for (t of tokens; track t.name) {
          <label>
            <code>{{ t.name }}</code>
            <input
              [placeholder]="t.fallback"
              [value]="values[t.name] || ''"
              (input)="set(t.name, $any($event.target).value)"
            />
          </label>
        }
      </div>
    </details>

    <pre class="css">{{ css() }}</pre>
  \`,
  styles: \`
    app-theming {
      display: block;
    }
    app-theming .presets {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    app-theming .presets button {
      padding: 0.35rem 0.75rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: transparent;
      color: var(--body);
      font: inherit;
      cursor: pointer;
    }
    app-theming .presets button.active {
      border-color: var(--indigo);
      color: var(--indigo);
    }
    app-theming .scope {
      padding: 1.25rem;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: Canvas;
      color: CanvasText;
    }
    app-theming .scope .preforms-input,
    app-theming .scope .preforms-textarea {
      width: 100%;
      min-width: 0;
    }
    app-theming .editor {
      margin-top: 1rem;
    }
    app-theming .editor .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
      gap: 0.5rem 1rem;
      margin-top: 0.75rem;
    }
    app-theming .editor label {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      font-size: 0.8rem;
      color: var(--muted);
    }
    app-theming .editor input {
      padding: 0.35rem 0.5rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--ink);
      color: var(--body);
      font: inherit;
    }
    app-theming .css {
      margin: 1rem 0 0;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      background: var(--ink);
      color: var(--body);
      font-family: var(--mono);
      font-size: 0.8rem;
      white-space: pre-wrap;
    }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class ThemingComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  presets = PRESETS;
  tokens = TOKENS;
  active: Preset | undefined = PRESETS[0];
  scheme: 'light' | 'dark' = 'dark';
  values: Tokens = {};

  fields = [
    new Fieldset({
      label: 'Account',
      fields: [
        new FormRow([
          new TextField({
            key: 'name',
            label: 'Name',
            description: 'As shown on your profile',
            required: true,
          }),
          new Select({
            key: 'plan',
            label: 'Plan',
            options: [
              new FieldOption({ value: 'free', label: 'Free' }),
              new FieldOption({ value: 'pro', label: 'Pro' }),
            ],
          }),
        ]),
        new TextField({
          key: 'email',
          label: 'Email',
          hint: 'Required: leave it empty and submit to see the invalid state',
          required: true,
        }),
        new Textarea({ key: 'notes', label: 'Notes', rows: 3 }),
        new Checkbox({ key: 'news', label: 'Send me product news' }),
      ],
    }),
    new Divider({ label: 'Actions' }),
    new FormRow([
      new FieldButton({
        type: 'button',
        label: 'Open dialog',
        command: 'show-modal',
        commandfor: 'theme-dialog',
      }),
      new Submit('Save'),
    ]),
    new Dialog({
      id: 'theme-dialog',
      width: '420px',
      height: '240px',
      closeBtn: true,
      fields: [
        new Textarea({ key: 'comment', label: 'Comment', rows: 3 }),
        new FormRow([new Submit('Save')]),
      ],
    }),
  ];

  apply(p: Preset) {
    this.active = p;
    this.scheme = p.scheme;
    this.values = { ...p.tokens };
  }

  set(name: string, value: string) {
    const next = { ...this.values, [name]: value };
    if (!value.trim()) delete next[name];
    this.values = next;
    this.active = undefined;
  }

  setCount() {
    return Object.keys(this.values).length;
  }

  scopeStyle() {
    // The app sets some tokens on :root; reset them here so a preset starts from the
    // system fallbacks, as the page describes.
    const reset = Object.fromEntries(this.tokens.map((t) => [t.name, 'initial']));
    return { 'color-scheme': this.scheme, ...reset, ...this.values };
  }

  css() {
    const lines = Object.entries(this.values).map(([k, v]) => \`  \${k}: \${v};\`);
    return \`.my-theme {\\n  color-scheme: \${this.scheme};\${lines.length ? '\\n' + lines.join('\\n') : ''}\\n}\`;
  }

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var dc={id:"theming",title:"Theming",description:"Native fields read a set of `--preforms-*` CSS custom properties. Every token has a\nsystem-colour fallback, so a form with no tokens set follows `color-scheme` (light or dark).\nTokens are never declared by the library: set them on any ancestor, so one form can be themed\ndifferently from another. Try the presets below, or edit individual tokens.\n\n| Token | Used for | Fallback |\n| --- | --- | --- |\n| `--preforms-border` | control/fieldset borders, array item outlines, dividers | `color-mix(in srgb, currentColor 25%, transparent)` |\n| `--preforms-radius` | inputs, buttons, array items | `0.5rem` |\n| `--preforms-field` | recessed background of input/select/textarea | `Field` |\n| `--preforms-surface` | raised areas: dialog panel, details body | `Canvas` |\n| `--preforms-muted` | labels, hints, descriptions, divider labels, array move buttons | `color-mix(in srgb, currentColor 60%, transparent)` |\n| `--preforms-danger` | `.preforms-field-error`, invalid borders | `#dc2626` |\n| `--preforms-accent` | focus ring, primary button, checked controls | `AccentColor` |\n| `--preforms-on-accent` | text on accent | `AccentColorText` |\n| `--preforms-gap` | space between fields, inside groups and rows | `1rem` |\n| `--preforms-control-pad` | padding inside inputs | `0.5rem` |\n| `--preforms-array-pad` | padding inside array items | `0.5rem` |\n| `--preforms-dialog-radius` | dialog corners | `var(--preforms-radius)` |\n| `--preforms-dialog-width` | dialog max-width | `min(90vw, 500px)` |\n| `--preforms-pill-radius` | dialog close button | `999px` |\n| `--preforms-backdrop` | dialog `::backdrop` | `rgb(0 0 0 / 0.45)` |\n| `--preforms-shadow` | dialog | `0 8px 24px rgb(0 0 0 / 0.2)` |\n| `--preforms-font-size-sm` | hints, descriptions, labels, divider labels | `0.85rem` |\n| `--preforms-line-height` | hints, descriptions | `1.4` |",category:"customising",docs:[Ae("theming","Theming")],component:ua,assets:[{label:"TS",language:"typescript",content:mc}]};var cc=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';

import { PREFORMS_FETCHER } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import {
  ComparisonOperator,
  FieldEventType,
  TriggerAction,
} from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Autocomplete } from '@preforms/ts/fields';
import { of } from 'rxjs';

const COUNTRIES = ['Cyprus', 'Czechia', 'France', 'Finland', 'Germany', 'Greece', 'Ireland'];

@Component({
  selector: 'app-autocomplete-search',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  providers: [
    NATIVE_FORM_ELEMENTS,
    {
      // Stands in for a real endpoint. A server would do the filtering.
      provide: PREFORMS_FETCHER,
      useValue: (url: string) => {
        const q = decodeURIComponent(url.split('q=')[1] ?? '').toLowerCase();
        const results = COUNTRIES.filter((c) => c.toLowerCase().includes(q)).map((name) => ({
          code: name.slice(0, 2).toUpperCase(),
          name,
        }));
        return of({ results });
      },
    },
  ],
})
export class AutocompleteSearchComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Autocomplete('country', [], {
      label: 'Country',
      hint: 'Type two letters or more; suggestions come from the server.',
      triggers: [
        {
          // \`input\` fires as the user types; \`change\` only fires when the box is committed.
          on: FieldEventType.INPUT,
          do: TriggerAction.FETCH,
          fetchUrl: '/api/countries?q=$value',
          debounce: 250,
          mode: 'patch',
          condition: { operator: ComparisonOperator.NOT_EMPTY, value: "" }, // \`value\` is required by the type, unused here
          projection: {
            target: 'options',
            select: { value: 'name', label: 'code' },
            source: 'results',
          },
        },
      ],
    }),
    new Submit(),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var eh=["Cyprus","Czechia","France","Finland","Germany","Greece","Ireland"],fa=class r{formChange=new I;fields=[new Hn("country",[],{label:"Country",hint:"Type two letters or more; suggestions come from the server.",triggers:[{on:"input",do:"fetch",fetchUrl:"/api/countries?q=$value",debounce:250,mode:"patch",condition:{operator:"notEmpty",value:""},projection:{target:"options",select:{value:"name",label:"code"},source:"results"}}]}),new Y];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-autocomplete-search"]],outputs:{formChange:"formChange"},features:[L([K,{provide:In,useValue:n=>{let e=decodeURIComponent(n.split("q=")[1]??"").toLowerCase(),t=eh.filter(o=>o.toLowerCase().includes(e)).map(o=>({code:o.slice(0,2).toUpperCase(),name:o}));return be({results:t})}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var pc={id:"autocomplete-search",title:"Autocomplete with Server Search",description:"\nSuggestions come from the server as the user types. There is no special option: an\n`input` trigger with a `debounce` runs a `fetch`, and the projection writes the\nresponse into the field's `options`. A newer request cancels the one still in flight.\n  ",category:"data-driven",docs:[ee("cookbook","Cookbook")],component:fa,assets:[{label:"TS",language:"typescript",content:cc}]};var uc={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://preforms.dev/schema/form.strict.schema.json",title:"Preforms form definition (strict)",description:"A Preforms form for structured output: closed objects, one definition per built-in component, no functions. Custom components and open maps (data, style, meta) are not in it; use form.schema.json for those.",type:"object",properties:{id:{type:"string"},title:{type:"string"},action:{type:"string"},method:{enum:["get","post","patch","delete","dialog"]},target:{type:"string"},autocomplete:{enum:["on","off"]},novalidate:{type:"boolean"},name:{type:"string"},rel:{type:"string"},enctype:{enum:["application/x-www-form-urlencoded","multipart/form-data","text/plain"]},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["fields"],additionalProperties:!1,$defs:{elements:{type:"array",items:{$ref:"#/$defs/element"}},element:{anyOf:[{$ref:"#/$defs/element:input"},{$ref:"#/$defs/element:number"},{$ref:"#/$defs/element:textarea"},{$ref:"#/$defs/element:checkbox"},{$ref:"#/$defs/element:toggle"},{$ref:"#/$defs/element:radio"},{$ref:"#/$defs/element:datepicker"},{$ref:"#/$defs/element:rating"},{$ref:"#/$defs/element:select"},{$ref:"#/$defs/element:autocomplete"},{$ref:"#/$defs/element:file"},{$ref:"#/$defs/element:money"},{$ref:"#/$defs/element:otp"},{$ref:"#/$defs/element:phone"},{$ref:"#/$defs/element:meter"},{$ref:"#/$defs/element:output"},{$ref:"#/$defs/element:captcha"},{$ref:"#/$defs/element:value-control"},{$ref:"#/$defs/element:array"},{$ref:"#/$defs/element:checkbox-group"},{$ref:"#/$defs/element:group"},{$ref:"#/$defs/element:date-range"},{$ref:"#/$defs/element:wrapper"},{$ref:"#/$defs/element:fieldset"},{$ref:"#/$defs/element:details"},{$ref:"#/$defs/element:form-row"},{$ref:"#/$defs/element:form-actions"},{$ref:"#/$defs/element:form-grid"},{$ref:"#/$defs/element:dialog"},{$ref:"#/$defs/element:error-summary"},{$ref:"#/$defs/element:caption"},{$ref:"#/$defs/element:divider"},{$ref:"#/$defs/element:spacer"},{$ref:"#/$defs/element:title"},{$ref:"#/$defs/element:list"},{$ref:"#/$defs/element:link"},{$ref:"#/$defs/element:form-image"},{$ref:"#/$defs/element:iframe"},{$ref:"#/$defs/element:button"}]},"element:input":{type:"object",properties:{component:{const:"input"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},alt:{type:"string"},src:{type:"string"},height:{type:"number"},width:{type:"number"},formaction:{type:"string"},formenctype:{type:"string"},formmethod:{enum:["GET","POST"]},formtarget:{type:"string"}},required:["component"],additionalProperties:!1},"element:number":{type:"object",properties:{component:{const:"number"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:textarea":{type:"object",properties:{component:{const:"textarea"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:checkbox":{type:"object",properties:{component:{const:"checkbox"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:toggle":{type:"object",properties:{component:{const:"toggle"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:radio":{type:"object",properties:{component:{const:"radio"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:datepicker":{type:"object",properties:{component:{const:"datepicker"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:rating":{type:"object",properties:{component:{const:"rating"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:select":{type:"object",properties:{component:{const:"select"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},chips:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:autocomplete":{type:"object",properties:{component:{const:"autocomplete"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},maxSuggestions:{type:"integer"},optionsOnly:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:file":{type:"object",properties:{component:{const:"file"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},accept:{type:"string"},maxSize:{type:"number"},minSize:{type:"number"},maxFiles:{type:"integer"}},required:["component"],additionalProperties:!1},"element:money":{type:"object",properties:{component:{const:"money"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},currency:{type:"string"},locale:{type:"string"}},required:["component"],additionalProperties:!1},"element:otp":{type:"object",properties:{component:{const:"otp"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},length:{type:"integer"},numeric:{type:"boolean"},masked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:phone":{type:"object",properties:{component:{const:"phone"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},defaultCountry:{type:"string"},countries:{type:"array",items:{type:"string"}}},required:["component"],additionalProperties:!1},"element:meter":{type:"object",properties:{component:{const:"meter"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},low:{type:"number"},high:{type:"number"},optimum:{type:"number"}},required:["component"],additionalProperties:!1},"element:output":{type:"object",properties:{component:{const:"output"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},for:{type:"array",items:{type:"string"}},calculation:{type:"string"}},required:["component","for","calculation"],additionalProperties:!1},"element:captcha":{type:"object",properties:{component:{const:"captcha"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},provider:{type:"string"},siteKey:{type:"string"},theme:{enum:["light","dark","auto"]},language:{type:"string"},action:{type:"string"}},required:["component","provider","siteKey"],additionalProperties:!1},"element:value-control":{type:"object",properties:{component:{const:"value-control"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},control:{type:"string"}},required:["component","control"],additionalProperties:!1},"element:array":{type:"object",properties:{component:{const:"array"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},aggregates:{type:"array",items:{$ref:"#/$defs/aggregate"}},minItems:{type:"integer"},maxItems:{type:"integer"},defaultRows:{type:"integer"},deferRowsAfter:{type:"integer"},uniqueBy:{type:"string"},addButton:{type:"boolean"},removeButton:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:checkbox-group":{type:"object",properties:{component:{const:"checkbox-group"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},aggregates:{type:"array",items:{$ref:"#/$defs/aggregate"}},minItems:{type:"integer"},maxItems:{type:"integer"},defaultRows:{type:"integer"},deferRowsAfter:{type:"integer"},uniqueBy:{type:"string"},addButton:{type:"boolean"},removeButton:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:group":{type:"object",properties:{component:{const:"group"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:date-range":{type:"object",properties:{component:{const:"date-range"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component"],additionalProperties:!1},"element:wrapper":{type:"object",properties:{component:{const:"wrapper"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:fieldset":{type:"object",properties:{component:{const:"fieldset"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:details":{type:"object",properties:{component:{const:"details"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:form-row":{type:"object",properties:{component:{const:"form-row"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},gap:{type:"string"},position:{enum:["start","end","space-between"]}},required:["component","fields"],additionalProperties:!1},"element:form-actions":{type:"object",properties:{component:{const:"form-actions"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},gap:{type:"string"},position:{type:"string"}},required:["component","fields"],additionalProperties:!1},"element:form-grid":{type:"object",properties:{component:{const:"form-grid"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},columns:{type:"string"},rows:{type:"string"},gap:{type:"string"},alignControls:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:dialog":{type:"object",properties:{component:{const:"dialog"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},closeBtn:{type:"boolean"},width:{type:"string"},height:{type:"string"}},required:["component","fields"],additionalProperties:!1},"element:error-summary":{type:"object",properties:{component:{const:"error-summary"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},title:{type:"string"}},required:["component"],additionalProperties:!1},"element:caption":{type:"object",properties:{component:{const:"caption"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:divider":{type:"object",properties:{component:{const:"divider"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:spacer":{type:"object",properties:{component:{const:"spacer"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:title":{type:"object",properties:{component:{const:"title"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},level:{enum:[1,2,3,4,5,6]}},required:["component"],additionalProperties:!1},"element:list":{type:"object",properties:{component:{const:"list"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},options:{type:"array",items:{type:"string"}}},required:["component"],additionalProperties:!1},"element:link":{type:"object",properties:{component:{const:"link"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},href:{type:"string"},target:{enum:["_blank","_self"]},rel:{type:"string"}},required:["component","href"],additionalProperties:!1},"element:form-image":{type:"object",properties:{component:{const:"form-image"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},src:{type:"string"},alt:{type:"string"},width:{type:"string"},height:{type:"string"}},required:["component","src"],additionalProperties:!1},"element:iframe":{type:"object",properties:{component:{const:"iframe"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},src:{type:"string"},width:{type:"string"},height:{type:"string"},title:{type:"string"}},required:["component"],additionalProperties:!1},"element:button":{type:"object",properties:{component:{const:"button"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{enum:["submit","reset","button"]},formaction:{type:"string"},formmethod:{type:"string"},command:{enum:["show-modal","close","request-close"]},commandfor:{type:"string"}},required:["component","type"],additionalProperties:!1},value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"null"},{type:"array",items:{anyOf:[{type:"string"},{type:"number"}]}},{type:"object",properties:{start:{type:"string"},end:{type:"string"}},additionalProperties:!1}]},option:{anyOf:[{type:"string"},{type:"number"},{$ref:"#/$defs/optionObject"},{type:"object",properties:{label:{type:"string"},options:{type:"array",items:{anyOf:[{type:"string"},{type:"number"},{$ref:"#/$defs/optionObject"}]}},disabled:{type:"boolean"}},required:["label","options"],additionalProperties:!1}]},optionObject:{type:"object",properties:{value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"}]},label:{type:"string"},description:{type:"string"},selected:{type:"boolean"}},required:["value","label"],additionalProperties:!1},aria:{type:"object",properties:{"aria-label":{type:"string"},"aria-labelledby":{type:"string"},"aria-describedby":{type:"string"},"aria-description":{type:"string"},"aria-details":{type:"string"},"aria-errormessage":{type:"string"},"aria-live":{type:"string"},"aria-atomic":{type:"string"},"aria-busy":{type:"string"},"aria-hidden":{type:"string"},"aria-disabled":{type:"string"},"aria-required":{type:"string"},"aria-invalid":{type:"string"},"aria-readonly":{type:"string"},"aria-expanded":{type:"string"},"aria-haspopup":{type:"string"},"aria-controls":{type:"string"},"aria-owns":{type:"string"},"aria-current":{type:"string"},"aria-autocomplete":{type:"string"},"aria-relevant":{type:"string"},"aria-roledescription":{type:"string"}},additionalProperties:!1},pattern:{type:"object",properties:{rule:{type:"string"},message:{type:"string"}},required:["rule","message"],additionalProperties:!1},icon:{type:"object",properties:{side:{enum:["left","right"]},name:{type:"string"},slot:{enum:["control","label","title","hint","description"]},title:{type:"string"},expressions:{type:"array",items:{type:"string"}},action:{type:"string"},order:{type:"number"},visible:{type:"string"},emit:{type:"string"},command:{enum:["show-modal","close","request-close"]},commandfor:{type:"string"}},required:["side","name"],additionalProperties:!1},aggregate:{type:"object",properties:{action:{enum:["sum","count","avg","product","unique"]},field:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},value:{type:"number"},operator:{enum:["eq","gt","gte","lt","lte"]},message:{type:"string"}},required:["action","field"],additionalProperties:!1},condition:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"object",properties:{field:{type:"string"},operator:{enum:["eq","neq","in","notIn","gt","gte","lt","lte","contains","startsWith","endsWith","matches","empty","notEmpty"]},value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"array",items:{anyOf:[{type:"string"},{type:"number"}]}}]}},required:["operator"],additionalProperties:!1}]},trigger:{anyOf:[{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"update"},state:{type:"object",properties:{value:{$ref:"#/$defs/value"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},checked:{type:"boolean"},options:{type:"array",items:{$ref:"#/$defs/option"}},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"}},additionalProperties:!1}},required:["on","do","state"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"toggle"},toggle:{type:"array",items:{enum:["checked","disabled","hidden","multiple","readonly","required","autofocus"]}}},required:["on","do","toggle"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"validate"},validation:{type:"object",properties:{compareTo:{type:"string"},operator:{enum:["eq","neq","in","notIn","gt","gte","lt","lte","contains","startsWith","endsWith","matches","empty","notEmpty"]},message:{type:"string"},errorKey:{type:"string"}},required:["compareTo","operator"],additionalProperties:!1}},required:["on","do","validation"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"fetch"},fetchUrl:{type:"string"},mode:{enum:["patch","replace","merge"]},projection:{type:"object",properties:{target:{type:"string"},select:{anyOf:[{type:"string"},{type:"object",properties:{value:{type:"string"},label:{type:"string"},disabled:{type:"string"}},additionalProperties:!1}]},source:{type:"string"}},required:["target","select"],additionalProperties:!1}},required:["on","do","fetchUrl"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"validateAsync"},fetchUrl:{type:"string"}},required:["on","do","fetchUrl"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"load"},protocol:{enum:["http","graphql","websocket","storage","memory"]},url:{type:"string"},key:{type:"string"},query:{type:"string"},event:{type:"string"}},required:["on","do","protocol"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"submit"},skipValidation:{type:"boolean"}},required:["on","do"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"reset"}},required:["on","do"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"openDialog"}},required:["on","do","target"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"closeDialog"}},required:["on","do","target"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"emit"}},required:["on","do"],additionalProperties:!1}]}}};var th=`You write forms for Preforms, as JSON.
Reply with one JSON object, {"fields": [...]}, and nothing else.
- Give every field a unique "key" and "id". Use only the components and settings in the schema.
- A trigger's "target" is the "id" of another field. Show and hide with "update" and a "state".
- No functions, no code, no comments. Every URL is relative or https.`,nh=r=>r.trim().replace(/^```(?:json)?\s*|\s*```$/g,"");async function fc(r,n,e,t={}){let{attempts:o=3,system:i=th,components:m=[],check:b}=t,V=[{role:"user",content:r}],oe=[];for(let pe=0;pe<o;pe++){let U=await n({system:i,messages:[...V],schema:e}),Ee,ae;try{if(ae=ot(JSON.parse(nh(U))),!Array.isArray(ae.fields))throw new Error("The answer has no `fields` list.");Ee=[...Po(ae,{json:!0,components:m}).filter(de=>de.severity==="error").map(de=>`${de.path}: ${de.message} ${de.fix}`),...b?.(ae)??[]]}catch(de){Ee=[String(de)]}if(oe.push({answer:U,problems:Ee}),Ee.length===0)return{form:ae,attempts:oe};V.push({role:"assistant",content:U},{role:"user",content:`Fix these problems and send the whole form again:
${Ee.join(`
`)}`})}return{attempts:oe}}var rh=r=>({fields:[{component:"title",label:"Create your account"},{component:"input",key:"email",id:"email",type:"email",label:"Email",required:!0},{component:"input",key:"password",id:"password",type:"password",label:"Password",required:!0},{component:"select",key:"plan",id:"plan",label:"Plan",value:"personal",options:["personal","team"],triggers:[{on:"change",do:"update",target:r,condition:"team",state:{hidden:!1}},{on:"change",do:"update",target:r,condition:"personal",state:{hidden:!0}}]},{component:"input",key:"company",id:"company",label:"Company",hidden:!0},{component:"button",type:"submit",id:"submit",label:"Sign up"}]}),oh=r=>({fields:[{component:"title",label:"Tell us how we did"},{component:"rating",key:"score",id:"score",label:"Your rating",max:5},{component:"checkbox",key:"contactMe",id:"contactMe",label:"You may contact me",triggers:[{on:"change",do:"update",target:r,condition:!0,state:{hidden:!1,required:!0}},{on:"change",do:"update",target:r,condition:!1,state:{hidden:!0,required:!1}}]},{component:"input",key:"contactEmail",id:"contactEmail",type:"email",label:"Your email",hidden:!0},{component:"textarea",key:"comments",id:"comments",label:"Comments"},{component:"button",type:"submit",id:"submit",label:"Send feedback"}]}),gc=async({messages:r})=>{let n=r[0]?.content.toLowerCase()??"",e=r.length>1;return/account|sign ?up|register/.test(n)?JSON.stringify(rh(e?"company":"compnay")):JSON.stringify(oh(e?"contactEmail":"contactMail"))};function ih(r,n){r&1&&(a(0,"strong"),d(1,"Valid."),l())}function ah(r,n){if(r&1&&(a(0,"li"),d(1),l()),r&2){let e=n.$implicit;s(),h(e)}}function sh(r,n){if(r&1&&(a(0,"strong"),d(1),l(),a(2,"ul"),P(3,ah,2,1,"li",null,Fe),l()),r&2){let e=f().$implicit;s(),ne("",e.problems.length," problem(s), sent back to the model:"),s(2),O(e.problems)}}function lh(r,n){if(r&1&&(a(0,"li"),x(1,ih,2,0,"strong")(2,sh,5,1),l()),r&2){let e=n.$implicit;s(),w(e.problems.length===0?1:2)}}function mh(r,n){if(r&1&&(a(0,"section",4)(1,"h3"),d(2,"Attempts"),l(),a(3,"ol",7),P(4,lh,3,1,"li",null,ue),l()()),r&2){let e=f();s(4),O(e.attempts())}}function dh(r,n){if(r&1&&(a(0,"p",5),d(1),l()),r&2){let e=f();s(),ne("No valid form after ",e.attempts().length," attempts.")}}function ch(r,n){if(r&1){let e=G();a(0,"section",6)(1,"h3"),d(2,"The form"),l(),a(3,"preforms",8),v("submittedData",function(o){j(e);let i=f();return H(i.formChange.emit(o))}),l()()}r&2&&(s(3),c("fields",n))}var ga=class r{formChange=new I;prompt=$("A signup form with email, password and plan. Ask for the company on a team plan.");busy=$(!1);attempts=$([]);form=$(void 0);failed=$(!1);async generate(){this.busy.set(!0),this.form.set(void 0),this.failed.set(!1),this.attempts.set([]);let n=await fc(this.prompt(),gc,uc);this.attempts.set(n.attempts),this.form.set(n.form?.fields),this.failed.set(!n.form),this.busy.set(!1)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-generate-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:9,vars:5,consts:[[1,"generate-prompt",3,"submit"],["for","generate-prompt"],["id","generate-prompt","rows","2",3,"input","value"],["type","submit",3,"disabled"],["aria-label","Attempts"],["role","alert"],["aria-label","Generated form"],[1,"generate-attempts"],[3,"submittedData","fields"]],template:function(e,t){if(e&1&&(a(0,"form",0),v("submit",function(i){return i.preventDefault(),t.generate()}),a(1,"label",1),d(2,"Describe a form"),l(),a(3,"textarea",2),v("input",function(i){return t.prompt.set(i.target.value)}),l(),a(4,"button",3),d(5,"Generate form"),l()(),x(6,mh,6,0,"section",4),x(7,dh,2,1,"p",5),x(8,ch,4,1,"section",6)),e&2){let o;s(3),c("value",t.prompt()),s(),c("disabled",t.busy()),s(2),w(t.attempts().length?6:-1),s(),w(t.failed()?7:-1),s(),w((o=t.form())?8:-1,o)}},dependencies:[J],encapsulation:2})};var bc=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FormElement } from '@preforms/ts';
import { FORM_JSON_SCHEMA } from '@preforms/ts/json-schema';
import { Attempt, generateForm } from './generate-form';
import { scriptedModel } from './scripted-model';

@Component({
  selector: 'app-generate-form',
  template: \`
    <form class="generate-prompt" (submit)="$event.preventDefault(); generate()">
      <label for="generate-prompt">Describe a form</label>
      <textarea id="generate-prompt" rows="2" [value]="prompt()" (input)="prompt.set($any($event.target).value)"></textarea>
      <button type="submit" [disabled]="busy()">Generate form</button>
    </form>

    @if (attempts().length) {
      <section aria-label="Attempts">
        <h3>Attempts</h3>
        <ol class="generate-attempts">
          @for (attempt of attempts(); track $index) {
            <li>
              @if (attempt.problems.length === 0) {
                <strong>Valid.</strong>
              } @else {
                <strong>{{ attempt.problems.length }} problem(s), sent back to the model:</strong>
                <ul>
                  @for (problem of attempt.problems; track problem) {
                    <li>{{ problem }}</li>
                  }
                </ul>
              }
            </li>
          }
        </ol>
      </section>
    }

    @if (failed()) {
      <p role="alert">No valid form after {{ attempts().length }} attempts.</p>
    }

    @if (form(); as fields) {
      <section aria-label="Generated form">
        <h3>The form</h3>
        <preforms (submittedData)="formChange.emit($event)" [fields]="fields" />
      </section>
    }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class GenerateFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly prompt = signal('A signup form with email, password and plan. Ask for the company on a team plan.');
  readonly busy = signal(false);
  readonly attempts = signal<Attempt[]>([]);
  readonly form = signal<FormElement[] | undefined>(undefined);
  readonly failed = signal(false);

  async generate() {
    this.busy.set(true);
    // Clear the form first so the renderer starts again for the new one.
    this.form.set(undefined);
    this.failed.set(false);
    this.attempts.set([]);
    // Swap scriptedModel for a function that calls your model API.
    const result = await generateForm(this.prompt(), scriptedModel, FORM_JSON_SCHEMA);
    this.attempts.set(result.attempts);
    this.form.set(result.form?.fields as FormElement[] | undefined);
    this.failed.set(!result.form);
    this.busy.set(false);
  }
}
`;var hc=`import { normalizeForm, validateForm } from '@preforms/ts';
import type { Form } from '@preforms/ts/json-schema';

// docs/generate-form.md shows the code of this region; a spec keeps the two equal.
//#region generate-form
export type Message = { role: 'user' | 'assistant'; content: string };

/** What the loop sends your model call: the rules, the conversation, and the schema. */
export type Request = { system: string; messages: Message[]; schema: Record<string, unknown> };

/** Your model call. Pass \`schema\` as the response format if your API can enforce one. */
export type Generate = (request: Request) => Promise<string>;

/** One try: what the model said, and what was wrong with it (empty when it was fine). */
export type Attempt = { answer: string; problems: string[] };

export const SYSTEM_PROMPT = \`You write forms for Preforms, as JSON.
Reply with one JSON object, {"fields": [...]}, and nothing else.
- Give every field a unique "key" and "id". Use only the components and settings in the schema.
- A trigger's "target" is the "id" of another field. Show and hide with "update" and a "state".
- No functions, no code, no comments. Every URL is relative or https.\`;

/** Models often wrap JSON in a code fence; take it off. */
const unfence = (text: string) => text.trim().replace(/^\`\`\`(?:json)?\\s*|\\s*\`\`\`$/g, '');

/**
 * Ask for a form, check it, and send the problems back until it is valid or the attempts
 * run out. \`form\` is set only when an attempt passed. \`check\` adds your own tests, such as
 * the strict JSON Schema with a validator library; return a message for each problem.
 */
export async function generateForm(
  prompt: string,
  generate: Generate,
  schema: Record<string, unknown>,
  options: {
    attempts?: number;
    system?: string;
    components?: string[];
    check?: (form: Form) => string[];
  } = {},
): Promise<{ form?: Form; attempts: Attempt[] }> {
  const { attempts = 3, system = SYSTEM_PROMPT, components = [], check } = options;
  const messages: Message[] = [{ role: 'user', content: prompt }];
  const tried: Attempt[] = [];
  for (let i = 0; i < attempts; i++) {
    const answer = await generate({ system, messages: [...messages], schema });
    let problems: string[];
    let form: Form | undefined;
    try {
      form = normalizeForm(JSON.parse(unfence(answer)) as Form);
      if (!Array.isArray(form.fields)) throw new Error('The answer has no \`fields\` list.');
      problems = [
        ...validateForm(form, { json: true, components })
          .filter((issue) => issue.severity === 'error')
          .map((issue) => \`\${issue.path}: \${issue.message} \${issue.fix}\`),
        ...(check?.(form) ?? []),
      ];
    } catch (error) {
      problems = [String(error)];
    }
    tried.push({ answer, problems });
    if (problems.length === 0) return { form, attempts: tried };
    messages.push(
      { role: 'assistant', content: answer },
      { role: 'user', content: \`Fix these problems and send the whole form again:\\n\${problems.join('\\n')}\` },
    );
  }
  return { attempts: tried };
}
//#endregion
`;var yc=`import type { Generate } from './generate-form';

// A stand-in for a model, so the demo runs offline and gives the same answer every time.
// Each prompt gets a form whose first version has one mistake (a trigger aims at an id that
// does not exist). When the loop sends the problem back, it gets the corrected form.
// To use a real model, give generateForm a function that calls your API with \`request.system\`,
// \`request.messages\` and \`request.schema\` instead.

const signup = (target: string) => ({
  fields: [
    { component: 'title', label: 'Create your account' },
    { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
    { component: 'input', key: 'password', id: 'password', type: 'password', label: 'Password', required: true },
    {
      component: 'select',
      key: 'plan',
      id: 'plan',
      label: 'Plan',
      value: 'personal',
      options: ['personal', 'team'],
      triggers: [
        { on: 'change', do: 'update', target, condition: 'team', state: { hidden: false } },
        { on: 'change', do: 'update', target, condition: 'personal', state: { hidden: true } },
      ],
    },
    { component: 'input', key: 'company', id: 'company', label: 'Company', hidden: true },
    { component: 'button', type: 'submit', id: 'submit', label: 'Sign up' },
  ],
});

const feedback = (target: string) => ({
  fields: [
    { component: 'title', label: 'Tell us how we did' },
    { component: 'rating', key: 'score', id: 'score', label: 'Your rating', max: 5 },
    {
      component: 'checkbox',
      key: 'contactMe',
      id: 'contactMe',
      label: 'You may contact me',
      triggers: [
        { on: 'change', do: 'update', target, condition: true, state: { hidden: false, required: true } },
        { on: 'change', do: 'update', target, condition: false, state: { hidden: true, required: false } },
      ],
    },
    { component: 'input', key: 'contactEmail', id: 'contactEmail', type: 'email', label: 'Your email', hidden: true },
    { component: 'textarea', key: 'comments', id: 'comments', label: 'Comments' },
    { component: 'button', type: 'submit', id: 'submit', label: 'Send feedback' },
  ],
});

/** The answers of the demo: a signup form for "account" or "sign up", feedback otherwise. */
export const scriptedModel: Generate = async ({ messages }) => {
  const asked = messages[0]?.content.toLowerCase() ?? '';
  const repaired = messages.length > 1;
  if (/account|sign ?up|register/.test(asked)) return JSON.stringify(signup(repaired ? 'company' : 'compnay'));
  return JSON.stringify(feedback(repaired ? 'contactEmail' : 'contactMail'));
};
`;var vc={id:"generate-form",title:"Describe a form",description:"A model writes the form as JSON from a description. The loop checks it with validateForm and sends the problems back until it is valid, then the form renders. The model here is a scripted stand-in, so the demo runs offline.",category:"data-driven",docs:[ee("generate-form","Generate a form with a model"),Ae("repair-loop","The repair loop")],component:ga,assets:[{label:"Loop",language:"typescript",content:hc},{label:"Component",language:"typescript",content:bc},{label:"Stand-in model",language:"typescript",content:yc}]};var _c=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { FieldGroup, OutputField, Select, TextField } from '@preforms/ts';

@Component({
  selector: 'app-nested-groups',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class NestedGroupsComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new TextField({ key: 'name', label: 'Name', required: true }),
    // A group is an object in the value: { address: { country, state, city } }.
    new FieldGroup({
      key: 'address',
      id: 'address',
      label: 'Address',
      fields: [
        new Select({
          key: 'country',
          id: 'country',
          label: 'Country',
          options: ['Norway', 'United States'],
          value: 'Norway',
          triggers: [
            {
              // A dotted path names a field inside a group.
              on: 'change',
              do: 'toggle',
              target: 'state',
              toggle: ['hidden'],
              condition: { field: 'address.country', operator: 'neq', value: 'United States' },
            },
          ],
        }),
        new Select({
          key: 'state',
          id: 'state',
          label: 'State',
          hidden: true,
          options: ['California', 'Texas'],
        }),
        new TextField({ key: 'city', id: 'city', label: 'City', required: true }),
      ],
    }),
    // \`for\` and the calculation reach into the group by the same path.
    new OutputField({
      key: 'label',
      label: 'Ship to',
      for: ['address.city', 'address.country'],
      calculation: "address.city + ', ' + address.country",
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var ba=class r{formChange=new I;fields=[new z({key:"name",label:"Name",required:!0}),new xn({key:"address",id:"address",label:"Address",fields:[new Te({key:"country",id:"country",label:"Country",options:["Norway","United States"],value:"Norway",triggers:[{on:"change",do:"toggle",target:"state",toggle:["hidden"],condition:{field:"address.country",operator:"neq",value:"United States"}}]}),new Te({key:"state",id:"state",label:"State",hidden:!0,options:["California","Texas"]}),new z({key:"city",id:"city",label:"City",required:!0})]}),new Dn({key:"label",label:"Ship to",for:["address.city","address.country"],calculation:"address.city + ', ' + address.country"}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-nested-groups"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var Cc={id:"nested-groups",title:"Nested groups",description:"A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.",component:ba,category:"fields",docs:[ee("cookbook","Cookbook")],assets:[{label:"TS",language:"typescript",content:_c}]};var ha=class r{formChange=new I;fields=[new _t({key:"account",fields:[new z({key:"username",placeholder:"Username"}),new z({key:"email",placeholder:"Email"})]}),new zr([new z({key:"city",placeholder:"City"}),new z({key:"country",placeholder:"Country"})],{columns:"1fr 1fr"}),new di({label:"Advanced Settings",fields:[new Me({type:"checkbox",key:"advancedFlag"}),new Me({type:"text",key:"advancedValue",placeholder:"Optional"})]}),new Y("Save")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-layouts-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[J],encapsulation:2})};var xc=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { TextField, InputField } from '@preforms/ts/fields';
import { Fieldset, FormGrid, Details } from '@preforms/ts/layout';

@Component({
  selector: 'app-layouts-form',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class LayoutsFormComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = [
    new Fieldset({
      key: 'account',
      fields: [
        new TextField({ key: 'username', placeholder: 'Username' }),
        new TextField({ key: 'email', placeholder: 'Email' }),
      ],
    }),
    new FormGrid(
      [
        new TextField({ key: 'city', placeholder: 'City' }),
        new TextField({ key: 'country', placeholder: 'Country' }),
      ],
      { columns: '1fr 1fr' },
    ),
    new Details({
      label: 'Advanced Settings',
      fields: [
        new InputField({ type: 'checkbox', key: 'advancedFlag' }),
        new InputField({ type: 'text', key: 'advancedValue', placeholder: 'Optional' }),
      ],
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var wc={id:"layouts-form",title:"Layouts and Structure",description:"Fieldset, FormGrid and Details group and arrange fields without any template HTML.",category:"fields",docs:[ee("cookbook","Cookbook")],component:ha,assets:[{label:"TS",language:"typescript",content:xc}]};function Ec(r){let n;try{n=ot(JSON.parse(r))}catch(t){return{problems:[`Not valid JSON: ${t.message}`]}}let e=Po(n,{json:!0}).filter(t=>t.severity==="error").map(t=>`${t.path}: ${t.message} ${t.fix}`);return e.length>0?{problems:e}:{fields:n.fields,problems:e}}function hh(r,n){if(r&1&&(a(0,"li"),d(1),l()),r&2){let e=n.$implicit;s(),h(e)}}function yh(r,n){if(r&1&&(a(0,"section",4)(1,"p",6),d(2,"The form was not rendered:"),l(),a(3,"ul"),P(4,hh,2,1,"li",null,Fe),l()()),r&2){let e=f();s(4),O(e.problems())}}function vh(r,n){if(r&1){let e=G();a(0,"preforms",7),v("submittedData",function(o){j(e);let i=f();return H(i.formChange.emit(o))}),l()}r&2&&c("fields",n)}var _h=JSON.stringify({fields:[{component:"title",label:"Join the team"},{component:"input",key:"email",id:"email",type:"email",label:"Email",required:!0},{component:"select",key:"plan",id:"plan",label:"Plan",value:"personal",options:["personal","team"],triggers:[{on:"change",do:"update",target:"company",condition:"team",state:{hidden:!1}},{on:"change",do:"update",target:"company",condition:"personal",state:{hidden:!0}}]},{component:"input",key:"company",id:"company",label:"Company",hidden:!0},{component:"button",type:"submit",id:"submit",label:"Join"}]},null,2),ya=class r{formChange=new I;source=$(_h);fields=$(void 0);problems=$([]);constructor(){this.render()}render(){let n=Ec(this.source());this.fields.set(void 0),this.problems.set(n.problems),queueMicrotask(()=>this.fields.set(n.fields))}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-json-form"]],outputs:{formChange:"formChange"},features:[L([K])],decls:8,vars:3,consts:[[1,"json-source",3,"submit"],["for","json-source"],["id","json-source","rows","12","spellcheck","false",3,"input","value"],["type","submit"],["aria-label","Problems"],[3,"fields"],["role","alert"],[3,"submittedData","fields"]],template:function(e,t){if(e&1&&(a(0,"form",0),v("submit",function(i){return i.preventDefault(),t.render()}),a(1,"label",1),d(2,"Form JSON"),l(),a(3,"textarea",2),v("input",function(i){return t.source.set(i.target.value)}),l(),a(4,"button",3),d(5,"Render form"),l()(),x(6,yh,6,0,"section",4),x(7,vh,1,1,"preforms",5)),e&2){let o;s(3),c("value",t.source()),s(3),w(t.problems().length?6:-1),s(),w((o=t.fields())?7:-1,o)}},dependencies:[J],encapsulation:2})};var Fc=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import type { FormElement } from '@preforms/ts';
import { loadForm } from './load-form';

// What a server would send: plain JSON, no code. Edit it and press "Render form".
const FROM_SERVER = JSON.stringify(
  {
    fields: [
      { component: 'title', label: 'Join the team' },
      { component: 'input', key: 'email', id: 'email', type: 'email', label: 'Email', required: true },
      {
        component: 'select',
        key: 'plan',
        id: 'plan',
        label: 'Plan',
        value: 'personal',
        options: ['personal', 'team'],
        triggers: [
          { on: 'change', do: 'update', target: 'company', condition: 'team', state: { hidden: false } },
          { on: 'change', do: 'update', target: 'company', condition: 'personal', state: { hidden: true } },
        ],
      },
      { component: 'input', key: 'company', id: 'company', label: 'Company', hidden: true },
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
  providers: [NATIVE_FORM_ELEMENTS],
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
`;var kc=`import { normalizeForm, validateForm } from '@preforms/ts';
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
`;var Mc={id:"json-form",title:"A form from JSON",description:"A form is data. This one is plain JSON, as a server would send it. loadForm parses it, fills in the defaults with normalizeForm, checks it with validateForm (a function cannot travel as JSON, so `json: true`), and only then renders it. Break the JSON, for example by pointing a trigger at an id that does not exist, and press Render form to see the problems.",category:"data-driven",docs:[ee("cookbook-json","Cookbook in JSON"),Ae("security","Security")],component:ya,assets:[{label:"Component",language:"typescript",content:Fc},{label:"Loader",language:"typescript",content:kc}]};var ws={fields:[{component:"input",key:"email",id:"email",type:"email",label:"Email",required:!0},{component:"number",key:"age",id:"age",label:"Age",min:18,max:120,required:!0},{component:"select",key:"plan",id:"plan",label:"Plan",required:!0,options:["personal","team"]},{component:"button",type:"submit",id:"submit",label:"Sign up"}]};function Tc(r){return sm(ws,r)}var Sc={email:"not-an-email",age:"12",plan:"enterprise",isAdmin:!0};var wh=(r,n)=>n.path+n.code;function Eh(r,n){r&1&&(a(0,"p")(1,"strong"),d(2,"Accepted."),l(),d(3," The server keeps this typed value."),l())}function Fh(r,n){if(r&1&&(a(0,"li")(1,"code"),d(2),l(),d(3),l()),r&2){let e=n.$implicit;s(2),h(e.path),s(),ne(" ",e.message)}}function kh(r,n){if(r&1&&(a(0,"p",3)(1,"strong"),d(2,"Rejected"),l(),d(3),l(),a(4,"ul"),P(5,Fh,4,2,"li",null,wh),l()),r&2){let e=f();s(3),ne(" with ",e.errors.length," error(s):"),s(2),O(e.errors)}}function Mh(r,n){r&1&&(a(0,"section",2),x(1,Eh,4,0,"p")(2,kh,7,1),l()),r&2&&(s(),w(n.valid?1:2))}var va=class r{formChange=new I;fields=ot(ws).fields;tampered=Sc;result=$(void 0);send(n){let e=Tc(n);this.result.set(e),this.formChange.emit(e.valid?e.value:{rejected:e.errors.map(t=>`${t.path}: ${t.code}`)})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-server-validation"]],outputs:{formChange:"formChange"},features:[L([K])],decls:6,vars:2,consts:[[3,"submittedData","fields"],["type","button",3,"click"],["aria-label","Server answer"],["role","alert"]],template:function(e,t){if(e&1&&(a(0,"preforms",0),v("submittedData",function(i){return t.send(i)}),l(),a(1,"p"),d(2," The form checks the input in the browser. A request does not have to come from the form: "),l(),a(3,"button",1),v("click",function(){return t.send(t.tampered)}),d(4,"Send a tampered request"),l(),x(5,Mh,3,1,"section",2)),e&2){let o;c("fields",t.fields),s(5),w((o=t.result())?5:-1,o)}},dependencies:[J],encapsulation:2})};var Ic=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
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
  providers: [NATIVE_FORM_ELEMENTS],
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
`;var Ac=`import { validateValue, type ValueResult } from '@preforms/ts';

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
`;var Dc={id:"server-validation",title:"Check the value on the server",description:'The server owns the form definition, so it can check a submitted value against it with validateValue: required, type, options, min and max, and unknown keys. It returns the value typed (the string "30" becomes 30) and an error for each problem. Submit the form, then send a tampered request that skips the form entirely.',category:"data-driven",docs:[Ae("security","Security"),ee("cookbook-json","Cookbook in JSON")],component:va,assets:[{label:"Component",language:"typescript",content:Ic},{label:"Server",language:"typescript",content:Ac}]};function Ih(r,n){r&1&&(R(0,"p",2),d(1),B()),r&2&&(s(),h(n))}function Ah(r,n){if(r&1&&(R(0,"h3"),d(1,"After normalizeForm"),B(),R(2,"pre",3),d(3),B()),r&2){let e=f();s(3),h(e.normalized())}}var Dh=JSON.stringify([{component:"form-title",label:"Order"},{component:"input",key:"email",type:"email",required:!0},{component:"select",key:"size",options:["small","medium","large"]},{component:"checkbox-group",key:"extras",options:["gift wrap","insurance"]}],null,2),_a=class r{formChange=new I;source=$(Dh);result=Ie(()=>{try{return{text:JSON.stringify(ot(JSON.parse(this.source())),null,2)}}catch(n){return{error:`Not valid JSON: ${n.message}`}}});normalized=Ie(()=>this.result().text??"");error=Ie(()=>this.result().error);static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-normalize-form"]],outputs:{formChange:"formChange"},decls:5,vars:2,consts:[["for","loose-json"],["id","loose-json","rows","10","spellcheck","false",3,"input","value"],["role","alert"],["tabindex","0","aria-label","Normalized form"]],template:function(e,t){if(e&1&&(R(0,"label",0),d(1,"Loose JSON"),B(),R(2,"textarea",1),hr("input",function(i){return t.source.set(i.target.value)}),B(),x(3,Ih,2,1,"p",2)(4,Ah,4,1)),e&2){let o;s(2),$e("value",t.source()),s(),w((o=t.error())?3:4,o)}},styles:["textarea[_ngcontent-%COMP%]{width:100%;font-family:var(--mono)}pre[_ngcontent-%COMP%]{overflow:auto;max-height:22rem}"]})};var Pc=`import { Component, computed, EventEmitter, Output, signal } from '@angular/core';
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
`;var Oc={id:"normalize-form",title:"Fill in the defaults",description:"A form can be written loosely: no ids, no labels, options as plain strings, an old component name. normalizeForm returns a copy with the defaults filled in (kind, id, name, label, autocomplete, option labels), and a form that is already normalised comes back equal, so it is safe to run on every input. Edit the JSON to see what it adds.",category:"data-driven",docs:[ee("cookbook-json","Cookbook in JSON")],component:_a,assets:[{label:"TS",language:"typescript",content:Pc}]};function Oh(r,n){if(r&1){let e=G();a(0,"preforms",6),v("submittedData",function(o){j(e);let i=f();return H(i.formChange.emit(o))}),l()}if(r&2){let e=f();c("fields",e.model)}}function Rh(r,n){if(r&1){let e=G();a(0,"preforms",6),v("submittedData",function(o){j(e);let i=f();return H(i.formChange.emit(o))}),l()}if(r&2){let e=f();c("fields",e.fromJson)}}var Ca=class r{formChange=new I;from=$("code");model=[new z({key:"name",label:"Full name",required:!0}),new nt({required:!0}),new Te({key:"plan",label:"Plan",options:["personal","team"]}),new Y("Save")];json=JSON.stringify(this.model,null,2);fromJson=ot(JSON.parse(this.json));static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-model-to-json"]],outputs:{formChange:"formChange"},features:[L([K])],decls:13,vars:4,consts:[[1,"model-to-json"],["role","group","aria-label","Render from"],["type","button",3,"click"],[3,"fields"],["aria-label","The same form as JSON"],["tabindex","0","aria-label","JSON of the form"],[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"div",0)(1,"div",1)(2,"button",2),v("click",function(){return t.from.set("code")}),d(3,"Code"),l(),a(4,"button",2),v("click",function(){return t.from.set("json")}),d(5,"JSON"),l()(),x(6,Oh,1,1,"preforms",3)(7,Rh,1,1,"preforms",3),a(8,"section",4)(9,"h3"),d(10,"The same form, as JSON"),l(),a(11,"pre",5),d(12),l()()()),e&2&&(s(2),M("aria-pressed",t.from()==="code"),s(2),M("aria-pressed",t.from()==="json"),s(2),w(t.from()==="code"?6:7),s(6),h(t.json))},dependencies:[J],styles:[`.model-to-json{display:grid;gap:1rem}pre{overflow:auto;max-height:18rem}
`],encapsulation:2})};var Rc=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { NATIVE_FORM_ELEMENTS } from '@preforms/angular/native';
import { FormElement, normalizeForm } from '@preforms/ts';
import { Submit } from '@preforms/ts/buttons';
import { Select, TextField } from '@preforms/ts/fields';
import { Email } from '@preforms/ts/semantic';

@Component({
  selector: 'app-model-to-json',
  template: \`
    <div class="model-to-json">
      <div role="group" aria-label="Render from">
        <button type="button" [attr.aria-pressed]="from() === 'code'" (click)="from.set('code')">Code</button>
        <button type="button" [attr.aria-pressed]="from() === 'json'" (click)="from.set('json')">JSON</button>
      </div>

      <!-- One form at a time: both have the same ids, and ids must be unique on a page. -->
      @if (from() === 'code') {
        <preforms (submittedData)="formChange.emit($event)" [fields]="model" />
      } @else {
        <preforms (submittedData)="formChange.emit($event)" [fields]="fromJson" />
      }

      <section aria-label="The same form as JSON">
        <h3>The same form, as JSON</h3>
        <pre tabindex="0" aria-label="JSON of the form">{{ json }}</pre>
      </section>
    </div>
  \`,
  styles: \`
    .model-to-json { display: grid; gap: 1rem; }
    pre { overflow: auto; max-height: 18rem; }
  \`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [NATIVE_FORM_ELEMENTS],
})
export class ModelToJsonComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  readonly from = signal<'code' | 'json'>('code');

  // A form built from classes...
  readonly model = [
    new TextField({ key: 'name', label: 'Full name', required: true }),
    new Email({ required: true }),
    new Select({ key: 'plan', label: 'Plan', options: ['personal', 'team'] }),
    new Submit('Save'),
  ];

  // ...is already data: stringify it, send it anywhere, and read it back.
  readonly json = JSON.stringify(this.model, null, 2);
  readonly fromJson = normalizeForm(JSON.parse(this.json)) as FormElement[];
}
`;var Nc={id:"model-to-json",title:"Code or JSON, the same form",description:"A form built from classes is already data. JSON.stringify turns it into the JSON a server could store or send, and normalizeForm on that JSON renders the same form again. Switch between the two to see that they behave alike; only one is written in code.",category:"data-driven",docs:[ee("cookbook-json","Cookbook in JSON"),Ae("concepts","Concepts")],component:Ca,assets:[{label:"TS",language:"typescript",content:Rc}]};var Kn=[Om,Hd,Nm,Gd,wc,Cc,Im,oc,$m,Dm,nc,Mc,Nc,Oc,Dc,Vd,pc,vc,jm,Yd,dc,ec,Bd,sc];var Lh="https://preforms.dev",pr="Preforms",Es=`Page not found | ${pr}`,Fs="Preforms: dynamic forms for Angular, written as data",$h="Preforms is a form engine for Angular where a form is data: fields declare their own validation, triggers and options, and a server or a model can send the whole form as JSON.";function Lc(r,n=160){let e=r.split(/^\s*(?:#{1,6}\s|[-*]\s)/m)[0]??"",t=(e.trim()?e:r).replace(/[*_`#>]/g,"").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\s+/g," ").trim();if(t.length<=n)return t;let o=t.slice(0,n-1);return o.slice(0,o.lastIndexOf(" ")).replace(/[,;:.\s]+$/,"")+"\u2026"}var ks=`Guides | ${pr}`,$c=r=>Ql.find(n=>n.id===r),Bc=r=>{let n=$c(r.paramMap.get("id"));return n?`${n.title} | ${pr}`:`Guide not found | ${pr}`},zc=r=>Kn.find(n=>n.id===r),Vc=r=>{let n=zc(r.paramMap.get("id"));return n?`${n.title} | ${pr}`:Es};function jc(r){let n=r.split(/[?#]/)[0]||"/",e=/^\/examples\/([^/]+)\/?$/.exec(n),t=e?zc(decodeURIComponent(e[1])):void 0;if(t)return{title:`${t.title} | ${pr}`,description:Lc(t.description),path:`/examples/${t.id}/`};let o=/^\/guides\/([^/]+)\/?$/.exec(n),i=o?$c(decodeURIComponent(o[1])):void 0;return i?{title:`${i.title} | ${pr}`,description:Lc(i.lead),path:`/guides/${i.id}/`}:/^\/guides\/?$/.test(n)?{title:ks,description:"Guides for Preforms: migrating from ngx-formly or Reactive Forms, building Angular forms from JSON, recipes and troubleshooting.",path:"/guides/"}:{title:Fs,description:$h,path:n==="/"?"/":n}}function Hc(r,n,e){let t=`${Lh}${e.path}`;n.updateTag({name:"description",content:e.description}),n.updateTag({property:"og:title",content:e.title}),n.updateTag({property:"og:description",content:e.description}),n.updateTag({property:"og:url",content:t}),n.updateTag({name:"twitter:title",content:e.title}),n.updateTag({name:"twitter:description",content:e.description});let o=r.querySelector('link[rel="canonical"]');o||(o=r.createElement("link"),o.rel="canonical",r.head.appendChild(o)),o.href=t}var Ms=new se("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>p(pl)}),Zr="Method not implemented",yo=class{locale;_localeChanges=new ce;localeChanges=this._localeChanges;setTime(n,e,t,o){throw new Error(Zr)}getHours(n){throw new Error(Zr)}getMinutes(n){throw new Error(Zr)}getSeconds(n){throw new Error(Zr)}parseTime(n,e){throw new Error(Zr)}addSeconds(n,e){throw new Error(Zr)}getValidDateOrNull(n){return this.isDateInstance(n)&&this.isValid(n)?n:null}deserialize(n){return n==null||this.isDateInstance(n)&&this.isValid(n)?n:this.invalid()}setLocale(n){this.locale=n,this._localeChanges.next()}compareDate(n,e){return this.getYear(n)-this.getYear(e)||this.getMonth(n)-this.getMonth(e)||this.getDate(n)-this.getDate(e)}compareTime(n,e){return this.getHours(n)-this.getHours(e)||this.getMinutes(n)-this.getMinutes(e)||this.getSeconds(n)-this.getSeconds(e)}sameDate(n,e){if(n&&e){let t=this.isValid(n),o=this.isValid(e);return t&&o?!this.compareDate(n,e):t==o}return n==e}sameTime(n,e){if(n&&e){let t=this.isValid(n),o=this.isValid(e);return t&&o?!this.compareTime(n,e):t==o}return n==e}clampDate(n,e,t){return e&&this.compareDate(n,e)<0?e:t&&this.compareDate(n,t)>0?t:n}},Jc=new se("mat-date-formats");var Bh=/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|(?:(?:\+|-)\d{2}:\d{2}))?)?$/,zh=/^(\d?\d)[:.](\d?\d)(?:[:.](\d?\d))?\s*(AM|PM)?$/i;function Ts(r,n){let e=Array(r);for(let t=0;t<r;t++)e[t]=n(t);return e}var Vh=(()=>{class r extends yo{_matDateLocale=p(Ms,{optional:!0});constructor(){super();let e=p(Ms,{optional:!0});e!==void 0&&(this._matDateLocale=e),super.setLocale(this._matDateLocale)}getYear(e){return e.getFullYear()}getMonth(e){return e.getMonth()}getDate(e){return e.getDate()}getDayOfWeek(e){return e.getDay()}getMonthNames(e){let t=new Intl.DateTimeFormat(this.locale,{month:e,timeZone:"utc"});return Ts(12,o=>this._format(t,new Date(2017,o,1)))}getDateNames(){let e=new Intl.DateTimeFormat(this.locale,{day:"numeric",timeZone:"utc"});return Ts(31,t=>this._format(e,new Date(2017,0,t+1)))}getDayOfWeekNames(e){let t=new Intl.DateTimeFormat(this.locale,{weekday:e,timeZone:"utc"});return Ts(7,o=>this._format(t,new Date(2017,0,o+1)))}getYearName(e){let t=new Intl.DateTimeFormat(this.locale,{year:"numeric",timeZone:"utc"});return this._format(t,e)}getFirstDayOfWeek(){if(typeof Intl<"u"&&Intl.Locale){let e=new Intl.Locale(this.locale),t=(e.getWeekInfo?.()||e.weekInfo)?.firstDay??0;return t===7?0:t}return 0}getNumDaysInMonth(e){return this.getDate(this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+1,0))}clone(e){return new Date(e.getTime())}createDate(e,t,o){let i=this._createDateWithOverflow(e,t,o);return i.getMonth()!=t,i}today(){return new Date}parse(e,t){return typeof e=="number"?new Date(e):e?new Date(Date.parse(e)):null}format(e,t){if(!this.isValid(e))throw Error("NativeDateAdapter: Cannot format invalid date.");let o=new Intl.DateTimeFormat(this.locale,k(g({},t),{timeZone:"utc"}));return this._format(o,e)}addCalendarYears(e,t){return this.addCalendarMonths(e,t*12)}addCalendarMonths(e,t){let o=this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+t,this.getDate(e));return this.getMonth(o)!=((this.getMonth(e)+t)%12+12)%12&&(o=this._createDateWithOverflow(this.getYear(o),this.getMonth(o),0)),o}addCalendarDays(e,t){return this._createDateWithOverflow(this.getYear(e),this.getMonth(e),this.getDate(e)+t)}toIso8601(e){return[e.getUTCFullYear(),this._2digit(e.getUTCMonth()+1),this._2digit(e.getUTCDate())].join("-")}deserialize(e){if(typeof e=="string"){if(!e)return null;if(Bh.test(e)){let t=new Date(e);if(this.isValid(t))return t}}return super.deserialize(e)}isDateInstance(e){return e instanceof Date}isValid(e){return!isNaN(e.getTime())}invalid(){return new Date(NaN)}setTime(e,t,o,i){let m=this.clone(e);return m.setHours(t,o,i,0),m}getHours(e){return e.getHours()}getMinutes(e){return e.getMinutes()}getSeconds(e){return e.getSeconds()}parseTime(e,t){if(typeof e!="string")return e instanceof Date?new Date(e.getTime()):null;let o=e.trim();if(o.length===0)return null;let i=this._parseTimeString(o);if(i===null){let m=o.replace(/[^0-9:(AM|PM)]/gi,"").trim();m.length>0&&(i=this._parseTimeString(m))}return i||this.invalid()}addSeconds(e,t){return new Date(e.getTime()+t*1e3)}_createDateWithOverflow(e,t,o){let i=new Date;return i.setFullYear(e,t,o),i.setHours(0,0,0,0),i}_2digit(e){return("00"+e).slice(-2)}_format(e,t){let o=new Date;return o.setUTCFullYear(t.getFullYear(),t.getMonth(),t.getDate()),o.setUTCHours(t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()),e.format(o)}_parseTimeString(e){let t=e.toUpperCase().match(zh);if(t){let o=parseInt(t[1]),i=parseInt(t[2]),m=t[3]==null?void 0:parseInt(t[3]),b=t[4];if(o===12?o=b==="AM"?0:o:b==="PM"&&(o+=12),Ss(o,0,23)&&Ss(i,0,59)&&(m==null||Ss(m,0,59)))return this.setTime(this.today(),o,i,m||0)}return null}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac})}return r})();function Ss(r,n,e){return!isNaN(r)&&r>=n&&r<=e}var jh={parse:{dateInput:null,timeInput:null},display:{dateInput:{year:"numeric",month:"numeric",day:"numeric"},timeInput:{hour:"numeric",minute:"numeric"},monthYearLabel:{year:"numeric",month:"short"},dateA11yLabel:{year:"numeric",month:"long",day:"numeric"},monthYearA11yLabel:{year:"numeric",month:"long"},timeOptionLabel:{hour:"numeric",minute:"numeric"}}};function qc(r=jh){return[{provide:yo,useClass:Vh},{provide:Jc,useValue:r}]}var Gc=new se("PREFORMS_LEAVE_CONFIRM",{providedIn:"root",factory:()=>()=>window.confirm("Discard your changes?")});var Uc=r=>r.preforms.dirty?p(Gc)():!0;function Hh(r,n){r&1&&d(0," You have unsaved changes. ")}function Jh(r,n){r&1&&d(0," Saved. ")}var xa=class r{preforms;saved=!1;fields=[new z({key:"name",label:"Name"}),new nt({key:"email",label:"Email"}),new Y("Save")];static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-leave-guard"]],viewQuery:function(e,t){if(e&1&&Oe(J,7),e&2){let o;Q(o=Z())&&(t.preforms=o.first)}},features:[L([K])],decls:12,vars:2,consts:[["f","preforms"],[1,"demo"],["warnOnUnload","",3,"submittedData","fields"],["routerLink","/"]],template:function(e,t){if(e&1&&(a(0,"main",1)(1,"h1"),d(2,"Unsaved changes"),l(),a(3,"p"),d(4," Edit a field, then follow the link below or reload the tab: you are asked first. Press Save and you can leave without a prompt. "),l(),a(5,"preforms",2,0),v("submittedData",function(){return t.saved=!0}),l(),a(7,"p"),x(8,Hh,1,0)(9,Jh,1,0),l(),a(10,"a",3),d(11,"Leave this page"),l()()),e&2){let o=Be(6);s(5),c("fields",t.fields),s(3),w(o.state.dirty()?8:t.saved?9:-1)}},dependencies:[J,St],styles:[".demo[_ngcontent-%COMP%]{margin:0 auto;max-width:40rem;padding:2rem;font-family:system-ui,sans-serif}"]})};var Is=class{_box;_destroyed=new ce;_resizeSubject=new ce;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new Bn(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),t.unsubscribe(),this._elementObservables.delete(n)}}).pipe(Ke(e=>e.some(t=>t.target===n)),Na({bufferSize:1,refCount:!0}),ze(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Wc=(()=>{class r{_cleanupErrorListener;_observers=new Map;_ngZone=p(he);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let o=t?.box||"content-box";return this._observers.has(o)||this._observers.set(o,new Is(o)),this._observers.get(o).observe(e)}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var qh=20,Gh=(()=>{class r{_ngZone=p(he);_platform=p(He);_renderer=p(nr).createRenderer(null,null);_cleanupGlobalListener;constructor(){}_scrolled=new ce;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let t=this.scrollContainers.get(e);t&&(t.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=qh){return this._platform.isBrowser?new Bn(t=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let o=e>0?this._scrolled.pipe(Oa(e)).subscribe(t):this._scrolled.subscribe(t);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):be()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,t)=>this.deregister(t)),this._scrolled.complete()}ancestorScrolled(e,t){let o=this.getAncestorScrollContainers(e);return this.scrolled(t).pipe(Ke(i=>!i||o.indexOf(i)>-1))}getAncestorScrollContainers(e){let t=[];return this.scrollContainers.forEach((o,i)=>{this._scrollableContainsElement(i,e)&&t.push(i)}),t}_scrollableContainsElement(e,t){let o=fn(t),i=e.getElementRef().nativeElement;do if(o==i)return!0;while(o=o.parentElement);return!1}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})(),Kc=(()=>{class r{elementRef=p(le);scrollDispatcher=p(Gh);ngZone=p(he);dir=p(Un,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new ce;_renderer=p(vn);_cleanupScroll;_elementScrolled=new ce;constructor(){}ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let t=this.elementRef.nativeElement,o=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=o?e.end:e.start),e.right==null&&(e.right=o?e.start:e.end),e.bottom!=null&&(e.top=t.scrollHeight-t.clientHeight-e.bottom),o&&Kr()!=En.NORMAL?(e.left!=null&&(e.right=t.scrollWidth-t.clientWidth-e.left),Kr()==En.INVERTED?e.left=e.right:Kr()==En.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=t.scrollWidth-t.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let t=this.elementRef.nativeElement;ed()?t.scrollTo(e):(e.top!=null&&(t.scrollTop=e.top),e.left!=null&&(t.scrollLeft=e.left))}measureScrollOffset(e){let t="left",o="right",i=this.elementRef.nativeElement;if(e=="top")return i.scrollTop;if(e=="bottom")return i.scrollHeight-i.clientHeight-i.scrollTop;let m=this.dir&&this.dir.value=="rtl";return e=="start"?e=m?o:t:e=="end"&&(e=m?t:o),m&&Kr()==En.INVERTED?e==t?i.scrollWidth-i.clientWidth-i.scrollLeft:i.scrollLeft:m&&Kr()==En.NEGATED?e==t?i.scrollLeft+i.scrollWidth-i.clientWidth:-i.scrollLeft:e==t?i.scrollLeft:i.scrollWidth-i.clientWidth-i.scrollLeft}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return r})(),Uh=20,Yc=(()=>{class r{_platform=p(He);_listeners;_viewportSize=null;_change=new ce;_document=p(Ne);constructor(){let e=p(he),t=p(nr).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=i=>this._change.next(i);this._listeners=[t.listen("window","resize",o),t.listen("window","orientationchange",o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:t,height:o}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+o,right:e.left+t,height:o,width:t}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,t=this._getWindow(),o=e.documentElement,i=o.getBoundingClientRect(),m=-i.top||e.body?.scrollTop||t.scrollY||o.scrollTop||0,b=-i.left||e.body?.scrollLeft||t.scrollX||o.scrollLeft||0;return{top:m,left:b}}change(e=Uh){return e>0?this._change.pipe(Oa(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(t){return new(t||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})}return r})();var Rs=["*"];function Wh(r,n){r&1&&_e(0)}var Kh=["tabListContainer"],Yh=["tabList"],Qh=["tabListInner"],Zh=["nextPaginator"],Xh=["previousPaginator"],ey=["content"];function ty(r,n){}var ny=["tabBodyWrapper"],ry=["tabHeader"];function oy(r,n){}function iy(r,n){if(r&1&&Pe(0,oy,0,0,"ng-template",12),r&2){let e=f().$implicit;c("cdkPortalOutlet",e.templateLabel)}}function ay(r,n){if(r&1&&d(0),r&2){let e=f().$implicit;h(e.textLabel)}}function sy(r,n){if(r&1){let e=G();a(0,"div",7,2),v("click",function(){let o=j(e),i=o.$implicit,m=o.$index,b=f(),V=Be(1);return H(b._handleClick(i,V,m))})("cdkFocusChange",function(o){let i=j(e).$index,m=f();return H(m._tabFocusChanged(o,i))}),E(2,"span",8)(3,"div",9),a(4,"span",10)(5,"span",11),x(6,iy,1,1,null,12)(7,ay,1,1),l()()()}if(r&2){let e=n.$implicit,t=n.$index,o=Be(1),i=f();N(e.labelClass),ie("mdc-tab--active",i.selectedIndex===t),c("id",i._getTabLabelId(e,t))("disabled",e.disabled)("fitInkBarToContent",i.fitInkBarToContent),M("tabIndex",i._getTabIndex(t))("aria-posinset",t+1)("aria-setsize",i._tabs.length)("aria-controls",i._getTabContentId(t))("aria-selected",i.selectedIndex===t)("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null),s(3),c("matRippleTrigger",o)("matRippleDisabled",e.disabled||i.disableRipple),s(3),w(e.templateLabel?6:7)}}function ly(r,n){r&1&&_e(0)}function my(r,n){if(r&1){let e=G();a(0,"mat-tab-body",13),v("_onCentered",function(){j(e);let o=f();return H(o._removeTabBodyWrapperHeight())})("_onCentering",function(o){j(e);let i=f();return H(i._setTabBodyWrapperHeight(o))})("_beforeCentering",function(o){j(e);let i=f();return H(i._bodyCentered(o))}),l()}if(r&2){let e=n.$implicit,t=n.$index,o=f();N(e.bodyClass),c("id",o._getTabContentId(t))("content",e.content)("position",e.position)("animationDuration",o.animationDuration)("preserveContent",o.preserveContent),M("tabindex",o.contentTabIndex!=null&&o.selectedIndex===t?o.contentTabIndex:null)("aria-labelledby",o._getTabLabelId(e,t))("aria-hidden",o.selectedIndex!==t)}}var dy=new se("MatTabContent"),cy=(()=>{class r{template=p(gt);constructor(){}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","matTabContent",""]],features:[L([{provide:dy,useExisting:r}])]})}return r})(),py=new se("MatTabLabel"),ep=new se("MAT_TAB"),uy=(()=>{class r extends fd{_closestTab=p(ep,{optional:!0});static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275dir=W({type:r,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[L([{provide:py,useExisting:r}]),C]})}return r})(),tp=new se("MAT_TAB_GROUP"),Ns=(()=>{class r{_viewContainerRef=p(bt);_closestTabGroup=p(tp,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(e){this._setTemplateLabelInput(e)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new ce;position=null;origin=null;isActive=!1;constructor(){p(Ln).load(Yr)}ngOnChanges(e){(e.hasOwnProperty("textLabel")||e.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new Wn(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(e){e&&e._closestTab===this&&(this._templateLabel=e)}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-tab"]],contentQueries:function(t,o,i){if(t&1&&Mn(i,uy,5)(i,cy,7,gt),t&2){let m;Q(m=Z())&&(o.templateLabel=m.first),Q(m=Z())&&(o._explicitContent=m.first)}},viewQuery:function(t,o){if(t&1&&Oe(gt,7),t&2){let i;Q(i=Z())&&(o._implicitContent=i.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(t,o){t&2&&M("id",null)},inputs:{disabled:[2,"disabled","disabled",re],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[L([{provide:ep,useExisting:r}]),er],ngContentSelectors:Rs,decls:1,vars:0,template:function(t,o){t&1&&(Se(),br(0,Wh,1,0,"ng-template"))},encapsulation:2})}return r})(),As="mdc-tab-indicator--active",Qc="mdc-tab-indicator--no-transition",Ds=class{_items;_currentItem;constructor(n){this._items=n}hide(){this._items.forEach(n=>n.deactivateInkBar()),this._currentItem=void 0}alignToElement(n){let e=this._items.find(o=>o.elementRef.nativeElement===n),t=this._currentItem;if(e!==t&&(t?.deactivateInkBar(),e)){let o=t?.elementRef.nativeElement.getBoundingClientRect?.();e.activateInkBar(o),this._currentItem=e}}},fy=(()=>{class r{_elementRef=p(le);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(e){this._fitToContent!==e&&(this._fitToContent=e,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(e){let t=this._elementRef.nativeElement;if(!e||!t.getBoundingClientRect||!this._inkBarContentElement){t.classList.add(As);return}let o=t.getBoundingClientRect(),i=e.width/o.width,m=e.left-o.left;t.classList.add(Qc),this._inkBarContentElement.style.setProperty("transform",`translateX(${m}px) scaleX(${i})`),t.getBoundingClientRect(),t.classList.remove(Qc),t.classList.add(As),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(As)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let e=this._elementRef.nativeElement.ownerDocument||document,t=this._inkBarElement=e.createElement("span"),o=this._inkBarContentElement=e.createElement("span");t.className="mdc-tab-indicator",o.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",t.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let e=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;e.appendChild(this._inkBarElement)}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",re]}})}return r})();var np=(()=>{class r extends fy{elementRef=p(le);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275dir=W({type:r,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(t,o){t&2&&(M("aria-disabled",!!o.disabled),ie("mat-mdc-tab-disabled",o.disabled))},inputs:{disabled:[2,"disabled","disabled",re]},features:[C]})}return r})(),Zc={passive:!0},gy=650,by=100,hy=(()=>{class r{_elementRef=p(le);_changeDetectorRef=p(ht);_viewportRuler=p(Yc);_dir=p(Un,{optional:!0});_ngZone=p(he);_platform=p(He);_sharedResizeObserver=p(Wc);_injector=p(ft);_renderer=p(vn);_animationsDisabled=gn();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new ce;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new ce;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){let t=isNaN(e)?0:e;this._selectedIndex!=t&&(this._selectedIndexChanged=!0,this._selectedIndex=t,this._keyManager&&this._keyManager.updateActiveItem(t))}_selectedIndex=0;selectFocusedIndex=new I;indexFocused=new I;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),Zc),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),Zc))}ngAfterContentInit(){let e=this._dir?this._dir.change:be("ltr"),t=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(ur(32),ze(this._destroyed)),o=this._viewportRuler.change(150).pipe(ze(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new mr(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),tr(i,{injector:this._injector}),_o(e,o,t,this._items.changes,this._itemsResized()).pipe(ze(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!="function"?Ls:this._items.changes.pipe(kt(this._items),eo(e=>new Bn(t=>this._ngZone.runOutsideAngular(()=>{let o=new ResizeObserver(i=>t.next(i));return e.forEach(i=>o.observe(i.elementRef.nativeElement)),()=>{o.disconnect()}}))),Co(1),Ke(e=>e.some(t=>t.contentRect.width>0&&t.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(e){if(!Wr(e))switch(e.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let t=this._items.get(this.focusIndex);t&&!t.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(e))}break;default:this._keyManager?.onKeydown(e)}}_onContentChanges(){let e=this._elementRef.nativeElement.textContent;e!==this._currentTextContent&&(this._currentTextContent=e||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(e){!this._isValidIndex(e)||this.focusIndex===e||!this._keyManager||this._keyManager.setActiveItem(e)}_isValidIndex(e){return this._items?!!this._items.toArray()[e]:!0}_setTabFocus(e){if(this._showPaginationControls&&this._scrollToLabel(e),this._items&&this._items.length){this._items.toArray()[e].focus();let t=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?t.scrollLeft=0:t.scrollLeft=t.scrollWidth-t.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let e=this.scrollDistance,t=this._getLayoutDirection()==="ltr"?-e:e;this._tabList.nativeElement.style.transform=`translateX(${Math.round(t)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(e){this._scrollTo(e)}_scrollHeader(e){let t=this._tabListContainer.nativeElement.offsetWidth,o=(e=="before"?-1:1)*t/3;return this._scrollTo(this._scrollDistance+o)}_handlePaginatorClick(e){this._stopInterval(),this._scrollHeader(e)}_scrollToLabel(e){if(this.disablePagination)return;let t=this._items?this._items.toArray()[e]:null;if(!t)return;let o=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:m}=t.elementRef.nativeElement,b,V;this._getLayoutDirection()=="ltr"?(b=i,V=b+m):(V=this._tabListInner.nativeElement.offsetWidth-i,b=V-m);let oe=this.scrollDistance,pe=this.scrollDistance+o;b<oe?this.scrollDistance-=oe-b:V>pe&&(this.scrollDistance+=Math.min(V-pe,b-oe))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let e=this._tabListInner.nativeElement.scrollWidth,t=this._elementRef.nativeElement.offsetWidth,o=e-t>=5;o||(this.scrollDistance=0),o!==this._showPaginationControls&&(this._showPaginationControls=o,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let e=this._tabListInner.nativeElement.scrollWidth,t=this._tabListContainer.nativeElement.offsetWidth;return e-t||0}_alignInkBarToSelectedTab(){let e=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,t=e?e.elementRef.nativeElement:null;t?this._inkBar.alignToElement(t):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(e,t){t&&t.button!=null&&t.button!==0||(this._stopInterval(),Vs(gy,by).pipe(ze(_o(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:o,distance:i}=this._scrollHeader(e);(i===0||i>=o)&&this._stopInterval()}))}_scrollTo(e){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let t=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(t,e)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:t,distance:this._scrollDistance}}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,inputs:{disablePagination:[2,"disablePagination","disablePagination",re],selectedIndex:[2,"selectedIndex","selectedIndex",zn]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return r})(),yy=(()=>{class r extends hy{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ds(this._items),super.ngAfterContentInit()}_itemSelected(e){e.preventDefault()}static \u0275fac=(()=>{let e;return function(o){return(e||(e=F(r)))(o||r)}})();static \u0275cmp=u({type:r,selectors:[["mat-tab-header"]],contentQueries:function(t,o,i){if(t&1&&Mn(i,np,4),t&2){let m;Q(m=Z())&&(o._items=m)}},viewQuery:function(t,o){if(t&1&&Oe(Kh,7)(Yh,7)(Qh,7)(Zh,5)(Xh,5),t&2){let i;Q(i=Z())&&(o._tabListContainer=i.first),Q(i=Z())&&(o._tabList=i.first),Q(i=Z())&&(o._tabListInner=i.first),Q(i=Z())&&(o._nextPaginator=i.first),Q(i=Z())&&(o._previousPaginator=i.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(t,o){t&2&&ie("mat-mdc-tab-header-pagination-controls-enabled",o._showPaginationControls)("mat-mdc-tab-header-rtl",o._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",re]},features:[C],ngContentSelectors:Rs,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(t,o){t&1&&(Se(),a(0,"div",5,0),v("click",function(){return o._handlePaginatorClick("before")})("mousedown",function(m){return o._handlePaginatorPress("before",m)})("touchend",function(){return o._stopInterval()}),E(2,"div",6),l(),a(3,"div",7,1),v("keydown",function(m){return o._handleKeydown(m)}),a(5,"div",8,2),v("cdkObserveContent",function(){return o._onContentChanges()}),a(7,"div",9,3),_e(9),l()()(),a(10,"div",10,4),v("mousedown",function(m){return o._handlePaginatorPress("after",m)})("click",function(){return o._handlePaginatorClick("after")})("touchend",function(){return o._stopInterval()}),E(12,"div",6),l()),t&2&&(ie("mat-mdc-tab-header-pagination-disabled",o._disableScrollBefore),c("matRippleDisabled",o._disableScrollBefore||o.disableRipple),s(3),ie("_mat-animation-noopable",o._animationsDisabled),s(2),M("aria-label",o.ariaLabel||null)("aria-labelledby",o.ariaLabelledby||null),s(5),ie("mat-mdc-tab-header-pagination-disabled",o._disableScrollAfter),c("matRippleDisabled",o._disableScrollAfter||o.disableRipple))},dependencies:[fo,Xm],styles:[`.mat-mdc-tab-header{display:flex;overflow:hidden;position:relative;flex-shrink:0}.mdc-tab-indicator .mdc-tab-indicator__content{transition-duration:var(--mat-tab-animation-duration, 250ms)}.mat-mdc-tab-header-pagination{-webkit-user-select:none;user-select:none;position:relative;display:none;justify-content:center;align-items:center;min-width:32px;cursor:pointer;z-index:2;-webkit-tap-highlight-color:rgba(0,0,0,0);touch-action:none;box-sizing:content-box;outline:0}.mat-mdc-tab-header-pagination::-moz-focus-inner{border:0}.mat-mdc-tab-header-pagination .mat-ripple-element{opacity:.12;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination{display:flex}.mat-mdc-tab-header-pagination-before,.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after{padding-left:4px}.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron{transform:rotate(-135deg)}.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,.mat-mdc-tab-header-pagination-after{padding-right:4px}.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron{transform:rotate(45deg)}.mat-mdc-tab-header-pagination-chevron{border-style:solid;border-width:2px 2px 0 0;height:8px;width:8px;border-color:var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface))}.mat-mdc-tab-header-pagination-disabled{box-shadow:none;cursor:default;pointer-events:none}.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron{opacity:.4}.mat-mdc-tab-list{flex-grow:1;position:relative;transition:transform 500ms cubic-bezier(0.35, 0, 0.25, 1)}._mat-animation-noopable .mat-mdc-tab-list{transition:none}.mat-mdc-tab-label-container{display:flex;flex-grow:1;overflow:hidden;z-index:1;border-bottom-style:solid;border-bottom-width:var(--mat-tab-divider-height, 1px);border-bottom-color:var(--mat-tab-divider-color, var(--mat-sys-surface-variant))}.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container{border-bottom:none;border-top-style:solid;border-top-width:var(--mat-tab-divider-height, 1px);border-top-color:var(--mat-tab-divider-color, var(--mat-sys-surface-variant))}.mat-mdc-tab-labels{display:flex;flex:1 0 auto}[mat-align-tabs=center]>.mat-mdc-tab-header .mat-mdc-tab-labels{justify-content:center}[mat-align-tabs=end]>.mat-mdc-tab-header .mat-mdc-tab-labels{justify-content:flex-end}.cdk-drop-list .mat-mdc-tab-labels,.mat-mdc-tab-labels.cdk-drop-list{min-height:var(--mat-tab-container-height, 48px)}.mat-mdc-tab::before{margin:5px}@media(forced-colors: active){.mat-mdc-tab[aria-disabled=true]{color:GrayText}}
`],encapsulation:2})}return r})(),vy=new se("MAT_TABS_CONFIG"),Xc=(()=>{class r extends bo{_host=p(Ps);_ngZone=p(he);_centeringSub=st.EMPTY;_leavingSub=st.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(kt(this._host._isCenterPosition())).subscribe(e=>{this._host._content&&e&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(t){return new(t||r)};static \u0275dir=W({type:r,selectors:[["","matTabBodyHost",""]],features:[C]})}return r})(),Ps=(()=>{class r{_elementRef=p(le);_dir=p(Un,{optional:!0});_ngZone=p(he);_injector=p(ft);_renderer=p(vn);_diAnimationsDisabled=gn();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=st.EMPTY;_position;_previousPosition;_onCentering=new I;_beforeCentering=new I;_afterLeavingCenter=new I;_onCentered=new I(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(e){this._positionIndex=e,this._computePositionAnimationState()}constructor(){if(this._dir){let e=p(ht);this._dirChangeSubscription=this._dir.change.subscribe(t=>{this._computePositionAnimationState(t),e.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),tr(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(e=>e()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let e=this._elementRef.nativeElement,t=o=>{o.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),o.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(e,"transitionstart",o=>{o.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(e,"transitionend",t),this._renderer.listen(e,"transitioncancel",t)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let e=this._position==="center";this._beforeCentering.emit(e),e&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(e){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",e)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(e=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=e=="ltr"?"left":"right":this._positionIndex>0?this._position=e=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),tr(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-tab-body"]],viewQuery:function(t,o){if(t&1&&Oe(Xc,5)(ey,5),t&2){let i;Q(i=Z())&&(o._portalHost=i.first),Q(i=Z())&&(o._contentElement=i.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(t,o){t&2&&M("inert",o._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(t,o){t&1&&(a(0,"div",1,0),Pe(2,ty,0,0,"ng-template",2),l()),t&2&&ie("mat-tab-body-content-left",o._position==="left")("mat-tab-body-content-right",o._position==="right")("mat-tab-body-content-can-animate",o._position==="center"||o._previousPosition==="center")},dependencies:[Xc,Kc],styles:[`.mat-mdc-tab-body{top:0;left:0;right:0;bottom:0;position:absolute;display:block;overflow:hidden;outline:0;flex-basis:100%}.mat-mdc-tab-body.mat-mdc-tab-body-active{position:relative;overflow-x:hidden;overflow-y:auto;z-index:1;flex-grow:1}.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active{overflow-y:hidden}.mat-mdc-tab-body-content{height:100%;overflow:auto;transform:none;visibility:hidden}.mat-tab-body-animating>.mat-mdc-tab-body-content,.mat-mdc-tab-body-active>.mat-mdc-tab-body-content{visibility:visible}.mat-tab-body-animating>.mat-mdc-tab-body-content{min-height:1px}.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content{overflow:hidden}.mat-tab-body-content-can-animate{transition:transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1)}.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate{transition:none}.mat-tab-body-content-left{transform:translate3d(-100%, 0, 0)}.mat-tab-body-content-right{transform:translate3d(100%, 0, 0)}
`],encapsulation:2})}return r})(),rp=(()=>{class r{_elementRef=p(le);_changeDetectorRef=p(ht);_ngZone=p(he);_tabsSubscription=st.EMPTY;_tabLabelSubscription=st.EMPTY;_tabBodySubscription=st.EMPTY;_diAnimationsDisabled=gn();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new kn;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(e){this._fitInkBarToContent=e,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){this._indexToSelect=isNaN(e)?null:e}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(e){let t=e+"";this._animationDuration=/^\d+$/.test(t)?e+"ms":t}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(e){this._contentTabIndex=isNaN(e)?null:e}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let t=this._elementRef.nativeElement.classList;t.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),e&&t.add("mat-tabs-with-background",`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new I;focusChange=new I;animationDone=new I;selectedTabChange=new I(!0);_groupId;_isServer=!p(He).isBrowser;constructor(){let e=p(vy,{optional:!0});this._groupId=p(lr).getId("mat-tab-group-"),this.animationDuration=e&&e.animationDuration?e.animationDuration:"500ms",this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.dynamicHeight=e&&e.dynamicHeight!=null?e.dynamicHeight:!1,e?.contentTabIndex!=null&&(this.contentTabIndex=e.contentTabIndex),this.preserveContent=!!e?.preserveContent,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0,this.alignTabs=e&&e.alignTabs!=null?e.alignTabs:null}ngAfterContentChecked(){let e=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=e){let t=this._selectedIndex==null;if(!t){this.selectedTabChange.emit(this._createChangeEvent(e));let o=this._tabBodyWrapper.nativeElement;o.style.minHeight=o.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((o,i)=>o.isActive=i===e),t||(this.selectedIndexChange.emit(e),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((t,o)=>{t.position=o-e,this._selectedIndex!=null&&t.position==0&&!t.origin&&(t.origin=e-this._selectedIndex)}),this._selectedIndex!==e&&(this._selectedIndex=e,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let e=this._clampTabIndex(this._indexToSelect);if(e===this._selectedIndex){let t=this._tabs.toArray(),o;for(let i=0;i<t.length;i++)if(t[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,o=t[i];break}!o&&t[e]&&Promise.resolve().then(()=>{t[e].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(e))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(kt(this._allTabs)).subscribe(e=>{this._tabs.reset(e.filter(t=>t._closestTabGroup===this||!t._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(e){let t=this._tabHeader;t&&(t.focusIndex=e)}_focusChanged(e){this._lastFocusedTabIndex=e,this.focusChange.emit(this._createChangeEvent(e))}_createChangeEvent(e){let t=new Os;return t.index=e,this._tabs&&this._tabs.length&&(t.tab=this._tabs.toArray()[e]),t}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=_o(...this._tabs.map(e=>e._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(e){return Math.min(this._tabs.length-1,Math.max(e||0,0))}_getTabLabelId(e,t){return e.id||`${this._groupId}-label-${t}`}_getTabContentId(e){return`${this._groupId}-content-${e}`}_setTabBodyWrapperHeight(e){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=e;return}let t=this._tabBodyWrapper.nativeElement;t.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(t.style.height=e+"px")}_removeTabBodyWrapperHeight(){let e=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=e.clientHeight,e.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(e,t,o){t.focusIndex=o,e.disabled||(this.selectedIndex=o)}_getTabIndex(e){let t=this._lastFocusedTabIndex??this.selectedIndex;return e===t?0:-1}_tabFocusChanged(e,t){e&&e!=="mouse"&&e!=="touch"&&(this._tabHeader.focusIndex=t)}_bodyCentered(e){e&&this._tabBodies?.forEach((t,o)=>t._setActiveClass(o===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=u({type:r,selectors:[["mat-tab-group"]],contentQueries:function(t,o,i){if(t&1&&Mn(i,Ns,5),t&2){let m;Q(m=Z())&&(o._allTabs=m)}},viewQuery:function(t,o){if(t&1&&Oe(ny,5)(ry,5)(Ps,5),t&2){let i;Q(i=Z())&&(o._tabBodyWrapper=i.first),Q(i=Z())&&(o._tabHeader=i.first),Q(i=Z())&&(o._tabBodies=i)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(t,o){t&2&&(M("mat-align-tabs",o.alignTabs),N("mat-"+(o.color||"primary")),Ge("--mat-tab-animation-duration",o.animationDuration),ie("mat-mdc-tab-group-dynamic-height",o.dynamicHeight)("mat-mdc-tab-group-inverted-header",o.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",o.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",re],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",re],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",re],selectedIndex:[2,"selectedIndex","selectedIndex",zn],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",zn],disablePagination:[2,"disablePagination","disablePagination",re],disableRipple:[2,"disableRipple","disableRipple",re],preserveContent:[2,"preserveContent","preserveContent",re],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[L([{provide:tp,useExisting:r}])],ngContentSelectors:Rs,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(t,o){t&1&&(Se(),a(0,"mat-tab-header",3,0),v("indexFocused",function(m){return o._focusChanged(m)})("selectFocusedIndex",function(m){return o.selectedIndex=m}),P(2,sy,8,17,"div",4,Fe),l(),x(4,ly,1,0),a(5,"div",5,1),P(7,my,1,10,"mat-tab-body",6,Fe),l()),t&2&&(c("selectedIndex",o.selectedIndex||0)("disableRipple",o.disableRipple)("disablePagination",o.disablePagination),al("aria-label",o.ariaLabel)("aria-labelledby",o.ariaLabelledby),s(2),O(o._tabs),s(2),w(o._isServer?4:-1),s(),ie("_mat-animation-noopable",o._animationsDisabled()),s(2),O(o._tabs))},dependencies:[yy,np,ls,fo,bo,Ps],styles:[`.mdc-tab{min-width:90px;padding:0 24px;display:flex;flex:1 0 auto;justify-content:center;box-sizing:border-box;border:none;outline:none;text-align:center;white-space:nowrap;cursor:pointer;z-index:1;touch-action:manipulation}.mdc-tab__content{display:flex;align-items:center;justify-content:center;height:inherit;pointer-events:none}.mdc-tab__text-label{transition:150ms color linear;display:inline-block;line-height:1;z-index:2}.mdc-tab--active .mdc-tab__text-label{transition-delay:100ms}._mat-animation-noopable .mdc-tab__text-label{transition:none}.mdc-tab-indicator{display:flex;position:absolute;top:0;left:0;justify-content:center;width:100%;height:100%;pointer-events:none;z-index:1}.mdc-tab-indicator__content{transition:var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);transform-origin:left;opacity:0}.mdc-tab-indicator__content--underline{align-self:flex-end;box-sizing:border-box;width:100%;border-top-style:solid}.mdc-tab-indicator--active .mdc-tab-indicator__content{opacity:1}._mat-animation-noopable .mdc-tab-indicator__content,.mdc-tab-indicator--no-transition .mdc-tab-indicator__content{transition:none}.mat-mdc-tab-ripple.mat-mdc-tab-ripple{position:absolute;top:0;left:0;bottom:0;right:0;pointer-events:none}.mat-mdc-tab{-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-decoration:none;background:none;height:var(--mat-tab-container-height, 48px);font-family:var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));font-size:var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));letter-spacing:var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));line-height:var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));font-weight:var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight))}.mat-mdc-tab.mdc-tab{flex-grow:0}.mat-mdc-tab .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-indicator-color, var(--mat-sys-primary));border-top-width:var(--mat-tab-active-indicator-height, 2px);border-radius:var(--mat-tab-active-indicator-shape, 0)}.mat-mdc-tab:hover .mdc-tab__text-label{color:var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab:focus .mdc-tab__text-label{color:var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label{color:var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,.mat-mdc-tab.mdc-tab--active .mat-ripple-element{background-color:var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label{color:var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary))}.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label{color:var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary))}.mat-mdc-tab.mat-mdc-tab-disabled{opacity:.4;pointer-events:none}.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content{pointer-events:none}.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element{background-color:var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant))}.mat-mdc-tab .mdc-tab__ripple::before{content:"";display:block;position:absolute;top:0;left:0;right:0;bottom:0;opacity:0;pointer-events:none;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab .mdc-tab__text-label{color:var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));display:inline-flex;align-items:center}.mat-mdc-tab .mdc-tab__content{position:relative;pointer-events:auto}.mat-mdc-tab:hover .mdc-tab__ripple::before{opacity:.04}.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before,.mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before{opacity:.12}.mat-mdc-tab .mat-ripple-element{opacity:.12;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs>.mat-mdc-tab-header .mat-mdc-tab{flex-grow:1}.mat-mdc-tab-group{display:flex;flex-direction:column;max-width:100%}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination{background-color:var(--mat-tab-background-color)}.mat-mdc-tab-group.mat-tabs-with-background.mat-primary>.mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background.mat-primary>.mat-mdc-tab-header .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary)>.mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary)>.mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-focus-indicator::before,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-focus-indicator::before{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-ripple-element,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mdc-tab__ripple::before,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-ripple-element,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mdc-tab__ripple::before{background-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header{flex-direction:column-reverse}.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline{align-self:flex-start}.mat-mdc-tab-body-wrapper{position:relative;overflow:hidden;display:flex;transition:height 500ms cubic-bezier(0.35, 0, 0.25, 1)}.mat-mdc-tab-body-wrapper._mat-animation-noopable{transition:none !important;animation:none !important}
`],encapsulation:2})}return r})(),Os=class{index;tab};var op=(()=>{class r{static \u0275fac=function(t){return new(t||r)};static \u0275mod=Le({type:r});static \u0275inj=Re({imports:[hn]})}return r})();var Cy=(r,n)=>n.label;function xy(r,n){if(r&1&&(a(0,"mat-tab",1),E(1,"markdown",2),mt(2,"language"),l()),r&2){let e=n.$implicit;c("label",e.label),s(),c("data",Eo(2,2,e.content,e.language))}}var wa=class r{codeAssets=[];static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["code-tabs"]],inputs:{codeAssets:"codeAssets"},decls:3,vars:0,consts:[["mat-stretch-tabs","false","dynamicHeight",""],[3,"label"],[3,"data"]],template:function(e,t){e&1&&(a(0,"mat-tab-group",0),P(1,xy,3,5,"mat-tab",1,Cy),l()),e&2&&(s(),O(t.codeAssets))},dependencies:[op,Ns,rp,Sr,Tr,Bo],encapsulation:2})};var wy=["*"],Ea=class r{title="";static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["demo-card"]],inputs:{title:"title"},ngContentSelectors:wy,decls:5,vars:1,consts:[[1,"demo-card"],[1,"demo-body"]],template:function(e,t){e&1&&(Se(),R(0,"div",0)(1,"h2"),d(2),B(),R(3,"div",1),_e(4),B()()),e&2&&(s(2),h(t.title))},styles:[".demo-card[_ngcontent-%COMP%]{border:1px solid var(--border);border-radius:10px;padding:20px;margin-bottom:30px;background:var(--surface);color:var(--body)}.demo-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-family:var(--mono);color:var(--bright);margin:0 0 1rem}"]})};function Ey(r,n){if(r&1&&(E(0,"markdown",0),mt(1,"json"),mt(2,"language")),r&2){let e=f();c("data",Eo(2,3,Cn(1,1,e.value),"javascript"))}}var Fa=class r{value;static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["result-viewer"]],inputs:{value:"value"},decls:1,vars:1,consts:[[3,"data"]],template:function(e,t){e&1&&x(0,Ey,3,6,"markdown",0),e&2&&w(t.value?0:-1)},dependencies:[Sr,Tr,ko,Bo],styles:["[_nghost-%COMP%]{display:block;font-family:var(--mono);color:var(--body)}"]})};var Fy=["demoContainer"],ky=(r,n)=>n.href;function My(r,n){}function Ty(r,n){if(r&1&&(a(0,"a",9),d(1),l()),r&2){let e=f().$implicit;c("routerLink",e.href),s(),h(e.label)}}function Sy(r,n){if(r&1&&(a(0,"a",10),d(1),l()),r&2){let e=f().$implicit;c("href",e.href,Mt),s(),h(e.label)}}function Iy(r,n){if(r&1&&(a(0,"li"),x(1,Ty,2,2,"a",9)(2,Sy,2,2,"a",10),l()),r&2){let e=n.$implicit;s(),w(e.href.startsWith("/")?1:2)}}function Ay(r,n){if(r&1&&(a(0,"h1"),d(1),l(),a(2,"div",1),E(3,"markdown",2),l(),a(4,"div",3)(5,"demo-card",4),Pe(6,My,0,0,"ng-template",null,0,rr),l(),a(8,"demo-card",5),E(9,"result-viewer",6),l()(),E(10,"code-tabs",7),a(11,"nav",8)(12,"h2"),d(13,"Related docs"),l(),a(14,"ul"),P(15,Iy,3,1,"li",null,ky),l()(),E(17,"br")(18,"br")),r&2){let e=n,t=f();s(),h(e.title),s(2),c("data",e.description),s(6),c("value",t.formValue()),s(),c("codeAssets",e.assets),s(5),O(e.docs)}}var ka=class r{id=ke.required();example=Ie(()=>Kn.find(n=>n.id===this.id()));formValue=$(void 0);container=ul("demoContainer",{read:bt});constructor(){lt(()=>{let n=this.container(),e=this.example();!n||!e||Tt(()=>{n.clear(),this.formValue.set(void 0),n.createComponent(e.component,{bindings:[el("formChange",t=>this.formValue.set(t))]})})})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-example-page"]],viewQuery:function(e,t){e&1&&sl(t.container,Fy,5,bt),e&2&&ll()},inputs:{id:[1,"id"]},decls:1,vars:1,consts:[["demoContainer",""],[1,"info"],[3,"data"],[1,"demo-layout"],["title","Live Demo"],["title","Result"],[3,"value"],[3,"codeAssets"],["aria-label","Related docs",1,"related"],[3,"routerLink"],["target","_blank","rel","noopener",3,"href"]],template:function(e,t){if(e&1&&x(0,Ay,19,4),e&2){let o;w((o=t.example())?0:-1,o)}},dependencies:[Ea,Fa,Sr,Tr,wa,St],styles:[".info[_ngcontent-%COMP%]{max-width:800px}[_nghost-%COMP%]{display:block;padding:2rem 1.5rem 3rem;color:var(--body);background:radial-gradient(circle at top right,rgba(61,207,182,.08),transparent 28%),linear-gradient(180deg,#0d111700,#0d11171f)}h1[_ngcontent-%COMP%]{font-family:var(--mono);color:var(--bright);letter-spacing:-.03em;margin:0 0 .75rem}.info[_ngcontent-%COMP%]{max-width:760px;color:var(--muted)}.related[_ngcontent-%COMP%]{margin-top:2rem}.related[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1rem;color:var(--bright)}.related[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{padding-left:1.2rem;line-height:1.9}.related[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--teal, #3dcfb6)}"]})};var Ma=(r,n)=>n.n,ap=(r,n)=>n.title;function Dy(r,n){if(r&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),E(3,"span",55),l()),r&2){let e=n.$implicit;s(2),h(e.n),s(),c("innerHTML",e.html,to)}}function Py(r,n){if(r&1&&(a(0,"div",29)(1,"div",56),d(2),l(),a(3,"div",57),d(4),l(),a(5,"div",58),d(6),l()()),r&2){let e=n.$implicit;s(2),ne(" ",e.icon," "),s(2),h(e.title),s(2),h(e.desc)}}function Oy(r,n){if(r&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),E(3,"span",55),l()),r&2){let e=n.$implicit;s(2),h(e.n),s(),c("innerHTML",e.html,to)}}function Ry(r,n){if(r&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),E(3,"span",55),l()),r&2){let e=n.$implicit;s(2),h(e.n),s(),c("innerHTML",e.html,to)}}function Ny(r,n){if(r&1&&(a(0,"a",41)(1,"span",59),d(2),l(),a(3,"div",60),d(4),l(),a(5,"div",61),d(6),l(),a(7,"div",62),d(8,"\u2192 view"),l()()),r&2){let e=n.$implicit;c("routerLink",e.route),s(),ie("wild",e.tag==="wild"),s(),h(e.tag),s(2),h(e.title),s(2),h(e.desc)}}function Ly(r,n){if(r&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),E(3,"span",55),l()),r&2){let e=n.$implicit;s(2),h(e.n),s(),c("innerHTML",e.html,to)}}var Ta=class r{heroInstall="ng add @preforms/angular";heroSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">UserName</span>({'},{n:2,html:'  <span class="prop">required</span><span class="op">:</span> <span class="kw">true</span>,'},{n:3,html:'  <span class="prop">triggers</span><span class="op">:</span> ['},{n:4,html:"    {"},{n:5,html:'      <span class="prop">on</span><span class="op">:</span> <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>, <span class="annot annot-teal">reacts to input</span>'},{n:6,html:'      <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">VALIDATE_ASYNC</span>, <span class="annot annot-indigo">async validation</span>'},{n:7,html:'      <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/check/$value"</span>,'},{n:8,html:"    },"},{n:9,html:"  ],"},{n:10,html:"})"},{n:11,html:"&nbsp;"},{n:12,html:'<span class="kw">new</span> <span class="fn">Select</span>({'},{n:13,html:'  <span class="prop">key</span><span class="op">:</span> <span class="str">"region"</span>,'},{n:14,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:15,html:'    <span class="prop">on</span><span class="op">:</span> <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">INIT</span>, <span class="annot annot-amber">fires on load</span>'},{n:16,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">FETCH</span>,'},{n:17,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/regions"</span>,'},{n:18,html:'    <span class="prop">projection</span><span class="op">:</span> {'},{n:19,html:'      <span class="prop">target</span><span class="op">:</span> <span class="str">"options"</span>, <span class="annot annot-teal">patches the field</span>'},{n:20,html:'      <span class="prop">source</span><span class="op">:</span> <span class="str">"results"</span>,'},{n:21,html:"    },"},{n:22,html:"  }],"},{n:23,html:"})"}];asyncSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">UserName</span>({'},{n:2,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:3,html:'    <span class="prop">on</span><span class="op">:</span>     <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>,'},{n:4,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">VALIDATE_ASYNC</span>,'},{n:5,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/username/$value"</span>,'},{n:6,html:"  }],"},{n:7,html:"})"}];selectSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">Select</span>({'},{n:2,html:'  <span class="prop">key</span><span class="op">:</span> <span class="str">"city"</span>,'},{n:3,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:4,html:'    <span class="prop">on</span><span class="op">:</span>     <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>,'},{n:5,html:'    <span class="prop">watchField</span><span class="op">:</span> <span class="str">"country"</span>,'},{n:6,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">FETCH</span>,'},{n:7,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/cities/$country"</span>,'},{n:8,html:'    <span class="prop">projection</span><span class="op">:</span> { <span class="prop">target</span><span class="op">:</span> <span class="str">"options"</span> },'},{n:9,html:"  }],"},{n:10,html:"})"}];customFieldSnippet=[{n:1,html:'<span class="cm">// 1. Extend FormField</span>'},{n:2,html:'<span class="kw">export class</span> <span class="cls">EditorField</span> <span class="kw">extends</span> <span class="cls">FormField</span><span class="op">&lt;</span><span class="kw">string</span><span class="op">&gt;</span> {'},{n:3,html:'  <span class="fn">constructor</span>(<span class="prop">key</span><span class="op">:</span> <span class="kw">string</span>) {'},{n:4,html:'    <span class="kw">super</span>({ <span class="prop">component</span><span class="op">:</span> <span class="str">"editor"</span>, key });'},{n:5,html:"  }"},{n:6,html:"}"},{n:7,html:"&nbsp;"},{n:8,html:'<span class="cm">// 2. Register with lazy loader</span>'},{n:9,html:'<span class="fn">providePreformsLazyFields</span>([{'},{n:10,html:'  <span class="prop">type</span><span class="op">:</span> <span class="str">"editor"</span>,'},{n:11,html:'  <span class="prop">loader</span><span class="op">:</span> () <span class="op">=&gt;</span>'},{n:12,html:'    <span class="kw">import</span>(<span class="str">"./editor.component"</span>)'},{n:13,html:'      .<span class="fn">then</span>(m <span class="op">=&gt;</span> m.<span class="cls">EditorComponent</span>),'},{n:14,html:"}])"}];features=[{icon:"\u26A1",title:"Trigger system",desc:"Attach async validation, fetches, patches, toggles, dialogs, and resets to any field event."},{icon:"\u2198",title:"API projections",desc:"Fetch remote data on INIT, reshape it, and patch it straight into form state."},{icon:"\u2211",title:"Aggregates",desc:"Validate dynamic arrays with product, sum, unique, and other cross-row rules."},{icon:"\u291E",title:"FieldArray",desc:"Build repeatable rows with add/remove actions, per-row calculations, and array-level validation."},{icon:"\u0192",title:"OutputField",desc:"Define calculated fields that react to other values without wiring extra subscriptions."},{icon:"\u25D1",title:"Lazy loading",desc:"Register heavy custom field components only when the form actually needs them."}];examples=[{title:"Field types",tag:"reference",route:"/examples/form-fields",desc:"The built-in field catalog and how they fit together."},{title:"Async validation",tag:"async",route:"/examples/async-validation",desc:"Server-side checks wired from a single trigger."},{title:"Dependent selects",tag:"fetch",route:"/examples/dynamic-select-fetch",desc:"Cascading dropdowns driven by parent field changes."},{title:"Cart builder",tag:"arrays",route:"/examples/cart-builder",desc:"Dynamic rows, subtotals, and aggregate cart rules."},{title:"Lazy-loaded fields",tag:"lazy",route:"/examples/lazy-loading",desc:"Custom components that load only when they are needed."},{title:"Pokemon battle",tag:"wild",route:"/examples/dynamic-select-fetch-remote",desc:"A full Pokemon battle powered by form state. Yes, really."}];copyInstall(n){let e=n.currentTarget;e&&navigator.clipboard.writeText(this.heroInstall).then(()=>{let t=e.textContent??"copy";e.textContent="copied!",window.setTimeout(()=>{e.textContent=t},1200)})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-home"]],decls:152,vars:1,consts:[[1,"hero"],[1,"hero-inner"],[1,"hero-left"],[1,"hero-eyebrow"],[1,"hero-headline"],[1,"hl"],[1,"hero-sub"],[1,"install-box"],[1,"install-prompt"],["id","install-cmd",1,"install-cmd"],["type","button",1,"copy-btn",3,"click"],[1,"hero-ctas"],["routerLink","/examples/form-fields",1,"btn-primary"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer",1,"btn-ghost"],[1,"hero-right"],[1,"code-card"],[1,"code-titlebar"],[1,"dot","dot-r"],[1,"dot","dot-y"],[1,"dot","dot-g"],[1,"code-filename"],[1,"code-body"],[1,"code-line"],[1,"band"],[1,"section-inner"],[1,"section-label"],[1,"section-title"],[1,"section-sub"],[1,"features-grid"],[1,"feat"],[1,"section-inner","split-section"],[1,"split-content"],[1,"split-points"],[1,"point"],[1,"mini-stack"],[1,"mini-code"],[1,"mini-code-title"],[1,"mini-dot",2,"background","var(--green)"],[1,"mini-code-body"],[1,"mini-dot",2,"background","var(--amber)"],[1,"examples-grid"],[1,"ex-card",3,"routerLink"],[1,"mini-dot",2,"background","var(--indigo)"],[1,"cta-section"],[1,"cta-inner"],[1,"cta-title",2,"line-height","50px"],[1,"cta-sub"],[1,"cta-btns"],[1,"footer"],[1,"footer-inner"],[1,"footer-links"],["routerLink","/examples/form-fields"],["routerLink","/examples/cart-builder"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer"],[1,"ln"],[3,"innerHTML"],[1,"feat-icon","indigo"],[1,"feat-title"],[1,"feat-desc"],[1,"ex-tag"],[1,"ex-title"],[1,"ex-desc"],[1,"ex-arrow"]],template:function(e,t){e&1&&(a(0,"section",0)(1,"div",1)(2,"div",2)(3,"div",3),d(4,"Angular \xB7 TypeScript \xB7 Open Source"),l(),a(5,"h1",4),d(6," Define fields."),E(7,"br"),d(8," Attach triggers."),E(9,"br"),a(10,"span",5),d(11,"Ship the form."),l()(),a(12,"p",6),d(13," A TypeScript-first form engine for Angular. Async validation, API-driven selects, dynamic arrays, lazy-loaded components, and custom field models all declared in field models, no component glue. "),l(),a(14,"div",7)(15,"span",8),d(16,"$"),l(),a(17,"span",9),d(18),l(),a(19,"button",10),v("click",function(i){return t.copyInstall(i)}),d(20,"copy"),l()(),a(21,"div",11)(22,"a",12),d(23,"Read the docs"),l(),a(24,"a",13),d(25," View on GitHub "),l()()(),a(26,"div",14)(27,"div",15)(28,"div",16),E(29,"span",17)(30,"span",18)(31,"span",19),a(32,"span",20),d(33,"login.component.ts"),l()(),a(34,"div",21),P(35,Dy,4,2,"pre",22,Ma),l()()()()(),a(37,"section",23)(38,"div",24)(39,"div",25),d(40,"What it does"),l(),a(41,"h2",26),d(42,"All the hard parts, declared."),l(),a(43,"p",27),d(44," The common patterns in complex forms, extracted into a composable model layer. "),l(),a(45,"div",28),P(46,Py,7,3,"div",29,ap),l()()(),a(48,"section",23)(49,"div",30)(50,"div",31)(51,"div",25),d(52,"Triggers"),l(),a(53,"h2",26),d(54,"One object replaces a subscriber."),l(),a(55,"p",27),d(56," Triggers are the unit of reactivity in Preforms. Attach them to any field, point them at an event, and let the engine handle the rest. "),l(),a(57,"div",32)(58,"div",33),E(59,"span"),a(60,"p"),d(61,"Async validation hits your API without handwritten glue."),l()(),a(62,"div",33),E(63,"span"),a(64,"p"),d(65,"A dependent select fetches its options when a parent value changes."),l()(),a(66,"div",33),E(67,"span"),a(68,"p"),d(69,"A dialog opens when an icon is clicked and closes on a button command."),l()(),a(70,"div",33),E(71,"span"),a(72,"p"),d(73,"No RxJS, no ViewChild, no parent component managing it all."),l()()()(),a(74,"div",34)(75,"div",35)(76,"div",36),E(77,"span",37),d(78," Async validation "),l(),a(79,"div",38),P(80,Oy,4,2,"pre",22,Ma),l()(),a(82,"div",35)(83,"div",36),E(84,"span",39),d(85," Dependent select "),l(),a(86,"div",38),P(87,Ry,4,2,"pre",22,Ma),l()()()()(),a(89,"section",23)(90,"div",24)(91,"div",25),d(92,"Live examples"),l(),a(93,"h2",26),d(94,"See what's possible."),l(),a(95,"p",27),d(96,"Every example is interactive and linked to source."),l(),a(97,"div",40),P(98,Ny,9,6,"a",41,ap),l()()(),a(100,"section",23)(101,"div",30)(102,"div")(103,"div",35)(104,"div",36),E(105,"span",42),d(106," custom-field.ts "),l(),a(107,"div",38),P(108,Ly,4,2,"pre",22,Ma),l()()(),a(110,"div",31)(111,"div",25),d(112,"Extensibility"),l(),a(113,"h2",26),d(114,"Custom fields in two steps."),l(),a(115,"p",27),d(116,` The engine doesn't know what an "editor" is. You tell it. Extend FormField, register an Angular component against the type key, and the renderer handles the rest. `),l(),a(117,"div",32)(118,"div",33),E(119,"span"),a(120,"p"),d(121,"Rich text editors, date pickers, map inputs, anything Angular can render."),l()(),a(122,"div",33),E(123,"span"),a(124,"p"),d(125,"Components load lazily, so there is no bundle cost until the field appears."),l()(),a(126,"div",33),E(127,"span"),a(128,"p"),d(129," Custom fields participate in triggers, validation, and aggregates like any built-in. "),l()()()()()(),a(130,"section",43)(131,"div",44)(132,"h2",45),d(133,"Ready to stop writing form glue?"),l(),a(134,"p",46),d(135," Preforms is open source and MIT licensed. The docs have working examples for every feature. "),l(),a(136,"div",47)(137,"a",12),d(138,"Read the docs"),l(),a(139,"a",13),d(140," View on GitHub "),l()()()(),a(141,"footer",48)(142,"div",49)(143,"p"),d(144,"\xA9 2026 Preforms \xB7 MIT License"),l(),a(145,"div",50)(146,"a",51),d(147,"Docs"),l(),a(148,"a",52),d(149,"Examples"),l(),a(150,"a",53),d(151,"GitHub"),l()()()()),e&2&&(s(18),h(t.heroInstall),s(17),O(t.heroSnippet),s(11),O(t.features),s(34),O(t.asyncSnippet),s(7),O(t.selectSnippet),s(11),O(t.examples),s(10),O(t.customFieldSnippet))},dependencies:[St],styles:['@charset "UTF-8";[_nghost-%COMP%]{display:block;color:var(--body)}.btn-primary[_ngcontent-%COMP%], .btn-ghost[_ngcontent-%COMP%], .feat-title[_ngcontent-%COMP%], .ex-title[_ngcontent-%COMP%], .mini-code-title[_ngcontent-%COMP%], .cta-title[_ngcontent-%COMP%], .section-title[_ngcontent-%COMP%], .section-label[_ngcontent-%COMP%], .hero-eyebrow[_ngcontent-%COMP%], .hero-headline[_ngcontent-%COMP%]{font-family:var(--mono)}.hero[_ngcontent-%COMP%]{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:7rem 1.5rem 4rem;position:relative;overflow:hidden}.hero[_ngcontent-%COMP%]:before{content:"";position:absolute;top:-20%;left:50%;width:900px;height:600px;transform:translate(-50%);background:radial-gradient(ellipse at center,rgba(124,107,255,.13) 0%,transparent 70%);pointer-events:none}.hero-inner[_ngcontent-%COMP%], .section-inner[_ngcontent-%COMP%]{max-width:1160px;margin:0 auto}.hero-inner[_ngcontent-%COMP%]{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}.hero-eyebrow[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;margin-bottom:1.5rem;padding:.3rem .75rem;border-radius:999px;text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;color:var(--teal);background:var(--teal-dim);border:1px solid rgba(61,207,182,.25)}.hero-headline[_ngcontent-%COMP%]{margin:0 0 1.25rem;color:var(--bright);font-size:clamp(2rem,4vw,3.1rem);line-height:1.15;letter-spacing:-.03em}.hero-headline[_ngcontent-%COMP%]   .hl[_ngcontent-%COMP%]{color:var(--indigo)}.hero-sub[_ngcontent-%COMP%]{max-width:440px;margin:0 0 2rem;color:var(--muted);line-height:1.7;font-size:1.05rem}.install-box[_ngcontent-%COMP%]{display:inline-flex;align-items:center;width:fit-content;overflow:hidden;margin-bottom:1.75rem;border:1px solid var(--border);border-radius:8px;background:var(--surface)}.install-prompt[_ngcontent-%COMP%]{padding:.65rem .9rem;color:var(--muted);-webkit-user-select:none;user-select:none}.install-cmd[_ngcontent-%COMP%]{padding:.65rem 1.1rem .65rem 0;color:var(--green)}.copy-btn[_ngcontent-%COMP%]{padding:.65rem .85rem;border:0;border-left:1px solid var(--border);background:transparent;color:var(--muted);cursor:pointer}.hero-ctas[_ngcontent-%COMP%], .cta-btns[_ngcontent-%COMP%]{display:flex;gap:.75rem;flex-wrap:wrap}.btn-primary[_ngcontent-%COMP%], .btn-ghost[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;padding:.7rem 1.5rem;border-radius:7px;text-decoration:none;border:1px solid var(--border)}.btn-primary[_ngcontent-%COMP%]{color:#fff;background:var(--indigo);border-color:transparent}.btn-ghost[_ngcontent-%COMP%]{color:var(--body)}.code-card[_ngcontent-%COMP%], .mini-code[_ngcontent-%COMP%], .ex-card[_ngcontent-%COMP%]{background:var(--surface);border:1px solid var(--border);border-radius:12px}.code-card[_ngcontent-%COMP%]{overflow:hidden;box-shadow:0 24px 64px #00000080}.code-titlebar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border-bottom:1px solid var(--border);background:var(--card)}.dot[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:50%}.dot-r[_ngcontent-%COMP%]{background:#ff5f56}.dot-y[_ngcontent-%COMP%]{background:#ffbd2e}.dot-g[_ngcontent-%COMP%]{background:#27c93f}.code-filename[_ngcontent-%COMP%]{margin-left:.5rem;color:var(--muted);font-size:.72rem}.code-body[_ngcontent-%COMP%], .mini-code-body[_ngcontent-%COMP%]{margin:0;padding:1.25rem;overflow:auto;color:var(--body);font-family:var(--mono);font-size:.8rem;line-height:1.75}.code-line[_ngcontent-%COMP%]{display:grid;grid-template-columns:2.5rem 1fr;align-items:start;margin:0;font:inherit;line-height:inherit}.ln[_ngcontent-%COMP%]{color:#3b4048;text-align:right;padding-right:1rem;-webkit-user-select:none;user-select:none}[_nghost-%COMP%]     .kw{color:#c792ea}[_nghost-%COMP%]     .fn{color:#82aaff}[_nghost-%COMP%]     .str{color:#c3e88d}[_nghost-%COMP%]     .num{color:#f78c6c}[_nghost-%COMP%]     .cm{color:#546e7a;font-style:italic}[_nghost-%COMP%]     .prop{color:#ffcb6b}[_nghost-%COMP%]     .cls{color:var(--teal)}[_nghost-%COMP%]     .op{color:#89ddff}[_nghost-%COMP%]     .annot{display:inline-flex;align-items:center;gap:.35rem;margin-left:.75rem;padding:.15rem .5rem .15rem .4rem;border-radius:4px;font-family:Inter,sans-serif;font-size:.68rem;font-weight:500;letter-spacing:.01em;white-space:nowrap;vertical-align:middle}[_nghost-%COMP%]     .annot:before{content:"\\2190";opacity:.7;font-size:.6rem}[_nghost-%COMP%]     .annot-indigo{color:var(--indigo);background:var(--indigo-dim);border:1px solid rgba(124,107,255,.25)}[_nghost-%COMP%]     .annot-teal{color:var(--teal);background:var(--teal-dim);border:1px solid rgba(61,207,182,.25)}[_nghost-%COMP%]     .annot-amber{color:var(--amber);background:#f0a0501a;border:1px solid rgba(240,160,80,.25)}.band[_ngcontent-%COMP%], .cta-section[_ngcontent-%COMP%]{padding:6rem 1.5rem}.section-inner[_ngcontent-%COMP%]{width:100%}.section-label[_ngcontent-%COMP%]{margin-bottom:.75rem;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--indigo)}.section-title[_ngcontent-%COMP%]{margin:0 0 .75rem;color:var(--bright);font-size:clamp(1.6rem,3vw,2.2rem);line-height:1.2;letter-spacing:-.025em}.section-sub[_ngcontent-%COMP%], .cta-sub[_ngcontent-%COMP%]{max-width:540px;margin:0 0 3rem;color:var(--muted);line-height:1.7}.features-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;overflow:hidden;border:1px solid var(--border);border-radius:12px}.feat[_ngcontent-%COMP%]{padding:1.75rem 1.5rem;background:var(--surface);transition:background .2s ease,transform .2s ease}.feat[_ngcontent-%COMP%]:hover{background:var(--card);transform:translateY(-1px)}.feat-icon[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;width:38px;height:38px;margin-bottom:1rem;border-radius:8px;font-size:1.1rem}.feat-icon.indigo[_ngcontent-%COMP%]{background:var(--indigo-dim)}.feat-title[_ngcontent-%COMP%]{margin-bottom:.5rem;color:var(--bright);font-size:.9rem;font-weight:600}.feat-desc[_ngcontent-%COMP%]{color:var(--muted);line-height:1.6;font-size:.875rem}.split-section[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}.split-points[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem;margin-top:1.5rem}.point[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;color:var(--body);line-height:1.6}.point[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{width:6px;height:6px;margin-top:.55rem;border-radius:50%;background:var(--indigo);flex-shrink:0}.point[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}.mini-stack[_ngcontent-%COMP%]{display:grid;gap:1rem}.mini-code[_ngcontent-%COMP%]{overflow:hidden}.mini-code-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;padding:.6rem 1rem;border-bottom:1px solid var(--border);background:var(--card);color:var(--muted);font-size:.7rem}.mini-dot[_ngcontent-%COMP%]{width:7px;height:7px;border-radius:50%}.examples-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem}.ex-card[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;padding:1.25rem 1.25rem 1rem;text-decoration:none;transition:border-color .15s,transform .15s}.ex-card[_ngcontent-%COMP%]:hover{border-color:var(--indigo);transform:translateY(-2px)}.ex-tag[_ngcontent-%COMP%]{width:fit-content;padding:.2rem .5rem;border-radius:4px;text-transform:uppercase;letter-spacing:.08em;color:var(--green);background:#7ee7871a;font-size:.65rem}.ex-tag.wild[_ngcontent-%COMP%]{color:var(--amber);background:#f0a0501a}.ex-title[_ngcontent-%COMP%]{color:var(--bright);font-size:.9rem;font-weight:600}.ex-desc[_ngcontent-%COMP%]{color:var(--muted);line-height:1.5;font-size:.8rem}.ex-arrow[_ngcontent-%COMP%]{margin-top:auto;padding-top:.5rem;color:var(--indigo);font-size:.75rem}.cta-section[_ngcontent-%COMP%]{border-top:1px solid var(--border);text-align:center}.cta-inner[_ngcontent-%COMP%]{max-width:600px;margin:0 auto}.cta-section[_ngcontent-%COMP%]   .cta-sub[_ngcontent-%COMP%]{margin-right:auto;margin-left:auto}.cta-section[_ngcontent-%COMP%]   .cta-btns[_ngcontent-%COMP%]{justify-content:center}.cta-title[_ngcontent-%COMP%]{margin:0 0 1rem;color:var(--bright);font-size:clamp(1.8rem,4vw,2.6rem)}.footer[_ngcontent-%COMP%]{padding:1.5rem 2.5rem;border-top:1px solid var(--border)}.footer-inner[_ngcontent-%COMP%]{max-width:none;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}.footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--muted);font-family:var(--mono);font-size:.72rem}.footer-links[_ngcontent-%COMP%]{display:flex;gap:1.5rem}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--muted);text-decoration:none}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{color:var(--bright)}@media(max-width:800px){.topbar[_ngcontent-%COMP%]{padding:0 1rem}.nav-links[_ngcontent-%COMP%]{display:none}.hero-inner[_ngcontent-%COMP%], .split-section[_ngcontent-%COMP%], .features-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.hero-right[_ngcontent-%COMP%]{display:none}.footer-inner[_ngcontent-%COMP%]{justify-content:center;text-align:center}}']})};var Sa=class r{static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-not-found"]],decls:7,vars:0,consts:[["routerLink","/"]],template:function(e,t){e&1&&(a(0,"h1"),d(1,"Page not found"),l(),a(2,"p"),d(3,"There is nothing at this address. Pick an example from the list, or "),a(4,"a",0),d(5,"go to the home page"),l(),d(6,"."),l())},dependencies:[St],encapsulation:2})};var $y=r=>Kn.some(n=>n.id===r.paramMap.get("id"))||p(Er).parseUrl("/not-found"),sp=[{path:"",component:Ta,title:Fs},{path:"leave-guard",component:xa,title:"Leave guard | Preforms",canDeactivate:[Uc]},{path:"guides",loadComponent:()=>import("./chunk-5SXKNIJP.js").then(r=>r.GuideComponent),title:ks},{path:"guides/:id",loadComponent:()=>import("./chunk-5SXKNIJP.js").then(r=>r.GuideComponent),title:Bc},{path:"examples/:id",component:ka,canActivate:[$y],title:Vc},{path:"**",component:Sa,title:Es}];function lp(r=12,n={uppercase:!0,lowercase:!0,numbers:!0,symbols:!0}){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZ",t="abcdefghijklmnopqrstuvwxyz",o="0123456789",i="!@#$%^&*()-_=+[]{}|;:,.<>?",m="";if(n.uppercase&&(m+=e),n.lowercase&&(m+=t),n.numbers&&(m+=o),n.symbols&&(m+=i),!m)throw new Error("At least one character type must be enabled");let b="";for(let V=0;V<r;V++)b+=m[Math.floor(Math.random()*m.length)];return b}var Ia=class r{constructor(n){this.http=n}protocol="http";execute(n){let e=n.method||"GET";return this.http.request(e,n.url,{body:n.body,params:n.params})}static \u0275fac=function(e){return new(e||r)(Xn(wr))};static \u0275prov=te({token:r,factory:r.\u0275fac})};var mp={providers:[Ii,Mm(Ia),hl(yl()),Zl({loader:wr}),Gs(),qc(),El(sp,Fl()),km([{type:"editor",loader:()=>import("./chunk-BMGU5NWL.js").then(r=>r.EditorComponent)}]),{provide:fi,useValue:{randomize:r=>{r.control&&typeof r.control.setValue=="function"&&r.control.setValue(Math.floor(Math.random()*100))},uppercase:r=>{let n=r.control.value;r.control.setValue(typeof n=="string"?n.toUpperCase():n)},increment:r=>{let n=r.control.value;r.control.setValue(typeof n=="number"?Math.min(n+1,r.field.max):n)},decrement:r=>{let n=r.control.value;r.control.setValue(typeof n=="number"?Math.max(n-1,r.field.min):n)},generatePassword:r=>{let n=lp(12,{uppercase:!0,lowercase:!0,numbers:!0,symbols:!0});r.control.setValue(n)}}},xl(Cl()),nl(()=>{let r=p(Er),n=p(vl),e=p(Ne);r.events.pipe(Ke(t=>t instanceof To)).subscribe(t=>Hc(e,n,jc(t.urlAfterRedirects)))})]};var Yn=class r{isOpen=new Xr(!1);isOpen$=this.isOpen.asObservable();open(){this.isOpen.next(!0)}close(){this.isOpen.next(!1)}toggle(){this.isOpen.next(!this.isOpen.value)}static \u0275fac=function(e){return new(e||r)};static \u0275prov=te({token:r,factory:r.\u0275fac,providedIn:"root"})};var By=r=>({open:r}),zy=r=>["examples",r];function Vy(r,n){if(r&1){let e=G();a(0,"li")(1,"a",3),v("click",function(){j(e);let o=f(2);return H(o.sidenav.close())}),d(2),l()()}if(r&2){let e=n.$implicit;s(),c("routerLink",X(2,zy,e.id)),s(),h(e.title)}}function jy(r,n){if(r&1&&(a(0,"div",1)(1,"div",2),d(2),l(),a(3,"ul"),P(4,Vy,3,4,"li",null,ue),l()()),r&2){let e=n.$implicit;s(2),h(e.name),s(2),O(e.examples)}}var Aa=class r{sidenav=p(Yn);groupedExamples=[];constructor(){this.groupedExamples=this.groupByCategory(Kn)}groupByCategory(n){return Xl.map(e=>({name:e.title,examples:n.filter(t=>t.category===e.id)})).filter(e=>e.examples.length>0)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-sidebar"]],decls:6,vars:5,consts:[["aria-label","Examples",1,"sidebar",3,"ngClass"],[1,"category"],[1,"category-title"],[3,"click","routerLink"]],template:function(e,t){e&1&&(a(0,"nav",0),mt(1,"async"),P(2,jy,6,1,"div",1,ue),E(4,"br")(5,"br"),l()),e&2&&(c("ngClass",X(3,By,Cn(1,1,t.sidenav.isOpen$))),s(2),O(t.groupedExamples))},dependencies:[St,vr,Cr],styles:[".sidebar[_ngcontent-%COMP%]{width:250px;padding:1rem;background:#161b22fa;border-right:1px solid var(--border);height:calc(100vh - 60px);overflow:auto;color:var(--body)}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]{margin-bottom:1.5rem}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   .category-title[_ngcontent-%COMP%]{font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--indigo);margin-bottom:.6rem}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{list-style:none;padding:0;margin:0}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{padding:.6rem .8rem;cursor:pointer;border-radius:8px;display:block}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{background:var(--card)}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{display:block;color:var(--body);text-decoration:none}"]})};var Hy=r=>({open:r}),Da=class r{sidenav=p(Yn);static \u0275fac=function(e){return new(e||r)};static \u0275cmp=u({type:r,selectors:[["app-toolbar"]],decls:23,vars:8,consts:[["aria-label","Main",1,"topbar"],["routerLink","/",1,"nav-logo"],[1,"nav-links"],["routerLink","/examples/form-fields"],["routerLink","/examples/cart-builder"],["routerLink","/guides"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer"],["routerLink","/examples/form-fields",1,"btn-nav"],["id","toggle-sidenav","type","button","aria-label","Toggle navigation",3,"click"],[1,"menu_icon",3,"ngClass"],[1,"bar1"],[1,"bar2"],[1,"bar3"]],template:function(e,t){e&1&&(a(0,"nav",0)(1,"a",1),d(2,"pre"),a(3,"span"),d(4,"forms"),l()(),a(5,"div",2)(6,"a",3),d(7,"Docs"),l(),a(8,"a",4),d(9,"Examples"),l(),a(10,"a",5),d(11,"Guides"),l(),a(12,"a",6),d(13,"GitHub"),l(),a(14,"a",7),d(15,"Get started \u2192"),l()(),a(16,"button",8),mt(17,"async"),v("click",function(){return t.sidenav.toggle()}),a(18,"div",9),mt(19,"async"),E(20,"div",10)(21,"div",11)(22,"div",12),l()()()),e&2&&(s(16),M("aria-expanded",Cn(17,2,t.sidenav.isOpen$)),s(2),c("ngClass",X(6,Hy,Cn(19,4,t.sidenav.isOpen$))))},dependencies:[vr,St,Cr],styles:["#toggle-sidenav[_ngcontent-%COMP%]{background:transparent;border:none;padding:.5rem 1rem;display:none}@media only screen and (max-width:40em){#toggle-sidenav[_ngcontent-%COMP%]{display:inline}.nav-links[_ngcontent-%COMP%]{display:none!important}}.menu_icon[_ngcontent-%COMP%]{display:inline-block;cursor:pointer}.bar1[_ngcontent-%COMP%], .bar2[_ngcontent-%COMP%], .bar3[_ngcontent-%COMP%]{width:35px;height:5px;background-color:var(--bright);margin:6px 0;transition:.4s}.open[_ngcontent-%COMP%]   .bar1[_ngcontent-%COMP%]{transform:translateY(11px) rotate(-45deg)}.open[_ngcontent-%COMP%]   .bar2[_ngcontent-%COMP%]{opacity:0}.open[_ngcontent-%COMP%]   .bar3[_ngcontent-%COMP%]{transform:translateY(-11px) rotate(45deg)}.topbar[_ngcontent-%COMP%]{inset:0 0 auto;z-index:100;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 1.5rem;background:#0d1117d9;border-bottom:1px solid var(--border);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.nav-logo[_ngcontent-%COMP%], .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .btn-nav[_ngcontent-%COMP%]{font-family:var(--mono)}.nav-logo[_ngcontent-%COMP%]{color:var(--bright);text-decoration:none;font-size:1rem;font-weight:700}.nav-logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--indigo)}.nav-links[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.25rem}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--muted);text-decoration:none;font-size:.875rem}.btn-nav[_ngcontent-%COMP%]{padding:.4rem .9rem;border-radius:6px;color:#fff!important;background:var(--indigo-fill)}"]})};var Jy=["content"],qy=r=>({open:r}),Pa=class r{constructor(n){this.router=n}service=p(Yn);platformId=p(wo);content;ngAfterViewInit(){Mo(this.platformId)&&this.router.events.pipe(Ke(n=>n instanceof To)).subscribe(()=>{requestAnimationFrame(()=>{this.content.nativeElement.scrollTop=0})})}static \u0275fac=function(e){return new(e||r)(Xs(Er))};static \u0275cmp=u({type:r,selectors:[["app-root"]],viewQuery:function(e,t){if(e&1&&Oe(Jy,5),e&2){let o;Q(o=Z())&&(t.content=o.first)}},decls:7,vars:5,consts:[["content",""],[1,"layout",3,"ngClass"],[1,"content"]],template:function(e,t){e&1&&(E(0,"app-toolbar"),a(1,"div",1),mt(2,"async"),E(3,"app-sidebar"),a(4,"main",2,0),E(6,"router-outlet"),l()()),e&2&&(s(),c("ngClass",X(3,qy,Cn(2,1,t.service.isOpen$))))},dependencies:[wl,Aa,Da,vr,Cr],styles:[".layout[_ngcontent-%COMP%]{display:flex;position:fixed;transition:left .1s;overflow:hidden;height:100%;width:100%;background:radial-gradient(circle at top,rgba(124,107,255,.12),transparent 35%),linear-gradient(180deg,#0d1117,#0b0f14)}.content[_ngcontent-%COMP%]{padding:0;overflow:auto;flex:1;min-width:0}@media only screen and (max-width:800px){.layout[_ngcontent-%COMP%]{left:-250px;width:calc(100vw + 250px)}.layout.open[_ngcontent-%COMP%]{left:0}}"]})};bl(Pa,mp).catch(r=>console.error(r));
