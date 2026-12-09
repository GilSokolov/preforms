import{a as uo,b as Xs,c as el,d as fo,e as Fr,f as tl,g as Tl,h as Eo,i as mn,j as Il,k as dn}from"./chunk-3ZK3WHDN.js";import{A as ul,B as zn,C as fl,D as gl,E as bl,F as hl,G as yl,H as ze,I as vl,J as _l,K as Co,L as Cl,M as an,N as xl,O as sn,P as G,Q as wl,R as El,S as Fl,T as ln,U as xo,V as wo,W as kl,X as Ml,Y as Pe,Z as S,a as go,b as bo,c as We,d as rl,e as kr,f as nl,g as ho,h as ol,i as il,j as al,k as sl,l as Fa,m as ll,n as cr,o as de,p as ml,q as yo,r as dl,s as pr,t as cl,u as vo,v as ur,x as pl,y as Be,z as _o}from"./chunk-DWC46VAR.js";import{$ as _a,$a as $s,$b as Ee,Ab as W,Ac as Le,B as ga,Ba as s,Bb as Te,C as Es,Ca as Lr,Cb as Ne,Da as et,Db as ee,Ea as $r,Eb as mr,F as Fs,Fa as Zt,Fb as R,G as ba,Ga as Ln,Gb as d,H as oo,Ha as Os,Hb as v,I as st,Ia as mt,Ib as ne,J as Rn,Ja as As,Jb as Xr,K as Se,Kb as zs,L as Qr,Lb as Vs,Ma as u,Mb as B,Na as Me,Nb as Q,O as ha,Oa as q,Ob as $n,P as K,Pb as js,Q as Fe,Qa as y,Qb as Je,Ra as xe,Rb as er,S as re,Sa as Zr,Sb as lo,T as Rr,Tb as Br,U as p,Ua as Ca,Vb as Hs,W as ya,Wa as Rs,Wb as dr,Xb as je,Y as V,Ya as xa,Z as j,Za as Ns,Zb as wa,_ as va,_a as Ls,_b as Bn,a as qe,aa as Xe,ab as Bs,ac as Gs,ba as ke,bb as T,bc as He,c as wr,ca as Ae,cb as E,cc as Z,d as ae,db as F,dc as Er,e as An,ea as P,eb as se,ec as Ea,f as hs,fa as pe,fb as we,g as ys,ga as io,gb as O,h as ce,hb as A,i as vs,ia as ks,ib as c,ic as en,ja as H,jb as a,jc as mo,ka as Ms,kb as l,kc as Us,l as at,la as lt,lb as x,lc as tn,ma as Ts,mb as N,mc as rn,na as Is,nb as L,nc as co,oa as Nr,ob as Xt,oc as nn,pa as w,pb as De,pc as po,q as _s,qb as Y,ra as ie,rb as Re,rc as qs,s as Cs,sa as ar,sb as C,sc as on,t as no,ta as Ss,tb as so,tc as Js,u as $e,ua as ao,ub as f,uc as Ws,v as fa,va as Ds,vb as Ce,vc as Ys,w as xs,wa as Ps,wb as ge,xa as Kr,xb as lr,xc as Qs,y as Yr,ya as Nn,yb as ve,yc as Ks,z as ws,za as sr,zb as J,zc as Zs}from"./chunk-ALIYMOCY.js";import{a as g,b as k,d as ro,h as M,i as h}from"./chunk-PGHOU3HN.js";var Sl=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Dl=`// Colours, radii and spacing come from the --preforms-* tokens set in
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
`;var Vn=class{static sum(r){return g({action:"sum"},r)}static count(r){return g({action:"count"},r)}static avg(r){return g({action:"avg"},r)}static product(r){return g({action:"product"},r)}static unique(r,e){return g({action:"unique"},typeof r=="string"?{field:r,message:e}:r)}};function ka({component:n,id:r}){return r||`${n}-${crypto.randomUUID()}`}function ko(n,r,e){let t=e&&typeof e=="object"?e:void 0;return n.map(o=>{let i=Mo(o,r);switch(i.kind){case"group":return k(g({},Fo(i,r)),{fields:ko(i.fields,r,i.key?t?.[i.key]:void 0)});case"array":{let m=i.key?t?.[i.key]:void 0,_=Fo(i,r);return Array.isArray(m)?k(g({},_),{value:m}):_}case"field":case"external":case"decorative":case"button":return Fo(i,r);case"wrapper":return k(g({},Fo(i,r)),{fields:ko(i.fields,r,t)});default:throw new Error(`Unsupported field kind: ${i.kind}`)}})}function Mo(n,r){if(typeof n=="string")return n.replace(/\[\$index\]/g,`[${r}]`);if(Array.isArray(n))return n.map(e=>Mo(e,r));if(n&&typeof n=="object"){let e={};for(let t in n)e[t]=Mo(n[t],r);return e}return n}function Fo(n,r){let e=ka(n),t=`[${r}]`;return k(g({},n),{id:e.endsWith(t)?e:`${e}${t}`})}function Ta(n,r,e,t){e!==t&&n.forEach((o,i)=>{let m=r[i];m&&wc(o,m,e,t)})}function wc(n,r,e,t){let o=`[${e}]`,i=r.id?.endsWith(o)?r.id.slice(0,-o.length):ka(n);r.id=`${i}[${t}]`;for(let $ in n){if($==="id"||$==="fields")continue;let te=n[$];Ma(te)&&(r[$]=Mo(te,t))}let m=n.fields,_=r.fields;Array.isArray(m)&&Array.isArray(_)&&Ta(m,_,e,t)}function Ma(n){return typeof n=="string"?n.includes("[$index]"):Array.isArray(n)?n.some(Ma):n&&typeof n=="object"?Object.values(n).some(Ma):!1}var cn=class extends cr{kind="array";key;fields;aggregates;minItems;maxItems;defaultRows;deferRowsAfter;addButton;removeButton;constructor(r){super(g({component:"array"},r)),this.key=r.key,this.fields=r.fields,this.aggregates=r.aggregates||[],this.value=r.value||[],this.minItems=r.minItems,this.maxItems=r.maxItems,this.defaultRows=r.defaultRows,this.deferRowsAfter=r.deferRowsAfter,this.addButton=r.addButton,this.removeButton=r.removeButton,r.uniqueBy&&this.aggregates.push({field:r.uniqueBy,action:"unique"})}};var Ve=class extends cr{kind="decorative";constructor(r){super(r)}};var tr=class extends cr{kind="group";fields;key;constructor(r){super(g({component:"group"},r)),this.fields=r.fields,this.key=r.key}};var Ye=class extends cr{kind="wrapper";fields;constructor(r){super(g({component:"wrapper"},r)),this.fields=r.fields}};var Ge=class extends cr{kind="button";type;formaction;formmethod;command;commandfor;constructor(r){super(k(g({},r),{type:r.type??"button",component:"button"})),this.type=r.type,this.formaction=r.formaction,this.formmethod=r.formmethod,this.command=r.command,this.commandfor=r.commandfor}};var Ie=class extends de{type;constructor(r){super(k(g({},r),{component:"input"})),this.type=r.type}};var z=class extends Ie{constructor(r,e,t=!1){let o=typeof r=="string"?{key:r,value:e,required:t}:r;super(k(g({},o),{key:o.key,type:"text"}))}};var tt=class extends de{constructor(r,e,t=!1){let o=typeof r=="string"?{key:r,value:e,required:t}:r;super(k(g({},o),{key:o.key,component:"textarea",type:"text"}))}};var zr=class extends Ie{constructor(r,e,t=!1){let o=typeof r=="string"?{key:r,value:e,required:t}:r;super(k(g({},o),{key:o.key,type:"date"}))}};var _e=class extends de{chips;constructor(r,e,t){let o=typeof r=="string"?{key:r,value:t,options:e}:r;super(k(g({},o),{key:o.key,component:"select"})),this.chips=o.chips}};var Mr=class extends de{constructor(r,e){let t=typeof r=="string"?{key:r,value:e}:r;super(k(g({},t),{type:"checkbox",component:"checkbox"}))}};var To=class extends cn{constructor(r,e,t){let o=typeof r=="string"?{key:r,value:t,options:e}:r,i=o.options.map(m=>new We(m)).map(m=>new Mr(m.value,m.value));super(k(g({},o),{fields:i,component:"checkbox-group"}))}};var pn=class extends de{constructor(r,e,t){let o=typeof r=="string"?{key:r,options:e,value:t}:r;super(k(g({},o),{component:"radio"}))}};var be=class extends de{constructor(r,e,t=!1){let o=typeof r=="string"?{key:r,value:e,required:t}:r;super(k(g({},o),{key:o.key,type:"number",component:"number"}))}};var Io=class extends de{maxSuggestions;constructor(r,e,t={}){super(k(g({},t),{key:r,value:t.value??"",options:e,component:"autocomplete"})),this.maxSuggestions=t.maxSuggestions??5}};var So=class extends de{defaultCountry;countries;constructor(r){super(k(g({autocomplete:"tel"},r),{value:r.value??"",type:"tel",component:"phone"})),this.defaultCountry=r.defaultCountry,this.countries=r.countries}};var Do=class extends de{currency;locale;constructor(r){super(k(g({},r),{value:r.value??"",type:"text",component:"money"})),this.currency=r.currency??"USD",this.locale=r.locale}};var Po=class extends de{constructor(r){super(k(g({},r),{value:r.value??null,max:r.max??5,component:"rating"}))}};var Oo=class extends de{length;numeric;masked;constructor(r){super(k(g({autocomplete:"one-time-code"},r),{value:r.value??"",component:"otp"})),this.length=r.length??6,this.numeric=r.numeric??!0,this.masked=r.masked??!1}};var un=class extends _e{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(k(g({},t),{key:"country",options:t.options??nl}))}};var fn=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"city",autocomplete:"address-level2",aria:{"aria-label":"City"}},t))}};var gn=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"postalCode",autocomplete:"postal-code",aria:{"aria-label":"Postal Code"}},t))}};var bn=class extends z{constructor(r="",e=!1){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"state",autocomplete:"address-level1",aria:{"aria-label":"State"}},t))}};var hn=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"street",autocomplete:"street-address",aria:{"aria-label":"Street"}},t))}};var Ao=class extends tr{constructor(r,e=!0,t="address"){let o=r&&"value"in r||r&&"fields"in r?r:{value:r,required:e,key:t},i=o.fields??[new hn(o.value?.street),new fn(o.value?.city),new bn(o.value?.state),new gn(o.value?.postalCode),new un(o.value?.country)];super(k(g({fields:i},o),{key:t}))}};var Pl=[{code:"AED",name:"UAE Dirham",symbol:"\u062F.\u0625"},{code:"AFN",name:"Afghan Afghani",symbol:"\u060B"},{code:"ALL",name:"Albanian Lek",symbol:"L"},{code:"AMD",name:"Armenian Dram",symbol:"\u058F"},{code:"ANG",name:"Netherlands Antillean Guilder",symbol:"\u0192"},{code:"AOA",name:"Angolan Kwanza",symbol:"Kz"},{code:"ARS",name:"Argentine Peso",symbol:"$"},{code:"AUD",name:"Australian Dollar",symbol:"$"},{code:"AWG",name:"Aruban Florin",symbol:"\u0192"},{code:"AZN",name:"Azerbaijani Manat",symbol:"\u20BC"},{code:"BAM",name:"Bosnia and Herzegovina Convertible Mark",symbol:"KM"},{code:"BBD",name:"Barbadian Dollar",symbol:"$"},{code:"BDT",name:"Bangladeshi Taka",symbol:"\u09F3"},{code:"BGN",name:"Bulgarian Lev",symbol:"\u043B\u0432"},{code:"BHD",name:"Bahraini Dinar",symbol:".\u062F.\u0628"},{code:"BIF",name:"Burundian Franc",symbol:"FBu"},{code:"BMD",name:"Bermudian Dollar",symbol:"$"},{code:"BND",name:"Brunei Dollar",symbol:"$"},{code:"BOB",name:"Bolivian Boliviano",symbol:"Bs."},{code:"BRL",name:"Brazilian Real",symbol:"R$"},{code:"BSD",name:"Bahamian Dollar",symbol:"$"},{code:"BTN",name:"Bhutanese Ngultrum",symbol:"Nu."},{code:"BWP",name:"Botswana Pula",symbol:"P"},{code:"BYN",name:"Belarusian Ruble",symbol:"Br"},{code:"BZD",name:"Belize Dollar",symbol:"$"},{code:"CAD",name:"Canadian Dollar",symbol:"$"},{code:"CDF",name:"Congolese Franc",symbol:"FC"},{code:"CHF",name:"Swiss Franc",symbol:"CHF"},{code:"CLP",name:"Chilean Peso",symbol:"$"},{code:"CNY",name:"Chinese Yuan",symbol:"\xA5"},{code:"COP",name:"Colombian Peso",symbol:"$"},{code:"CRC",name:"Costa Rican Col\xF3n",symbol:"\u20A1"},{code:"CUP",name:"Cuban Peso",symbol:"$"},{code:"CVE",name:"Cape Verdean Escudo",symbol:"$"},{code:"CZK",name:"Czech Koruna",symbol:"K\u010D"},{code:"DJF",name:"Djiboutian Franc",symbol:"Fdj"},{code:"DKK",name:"Danish Krone",symbol:"kr"},{code:"DOP",name:"Dominican Peso",symbol:"$"},{code:"DZD",name:"Algerian Dinar",symbol:"\u062F\u062C"},{code:"EGP",name:"Egyptian Pound",symbol:"\xA3"},{code:"ERN",name:"Eritrean Nakfa",symbol:"Nfk"},{code:"ETB",name:"Ethiopian Birr",symbol:"Br"},{code:"EUR",name:"Euro",symbol:"\u20AC"},{code:"FJD",name:"Fijian Dollar",symbol:"$"},{code:"GBP",name:"British Pound",symbol:"\xA3"},{code:"GEL",name:"Georgian Lari",symbol:"\u20BE"},{code:"GHS",name:"Ghanaian Cedi",symbol:"\u20B5"},{code:"GMD",name:"Gambian Dalasi",symbol:"D"},{code:"GNF",name:"Guinean Franc",symbol:"FG"},{code:"GTQ",name:"Guatemalan Quetzal",symbol:"Q"},{code:"GYD",name:"Guyanese Dollar",symbol:"$"},{code:"HKD",name:"Hong Kong Dollar",symbol:"$"},{code:"HNL",name:"Honduran Lempira",symbol:"L"},{code:"HRK",name:"Croatian Kuna",symbol:"kn"},{code:"HTG",name:"Haitian Gourde",symbol:"G"},{code:"HUF",name:"Hungarian Forint",symbol:"Ft"},{code:"IDR",name:"Indonesian Rupiah",symbol:"Rp"},{code:"ILS",name:"Israeli New Shekel",symbol:"\u20AA"},{code:"INR",name:"Indian Rupee",symbol:"\u20B9"},{code:"IQD",name:"Iraqi Dinar",symbol:"\u0639.\u062F"},{code:"IRR",name:"Iranian Rial",symbol:"\uFDFC"},{code:"ISK",name:"Icelandic Kr\xF3na",symbol:"kr"},{code:"JMD",name:"Jamaican Dollar",symbol:"$"},{code:"JPY",name:"Japanese Yen",symbol:"\xA5"},{code:"JOD",name:"Jordanian Dinar",symbol:"\u062F.\u0627"},{code:"KES",name:"Kenyan Shilling",symbol:"Sh"},{code:"KGS",name:"Kyrgyzstani Som",symbol:"\u0441"},{code:"KHR",name:"Cambodian Riel",symbol:"\u17DB"},{code:"KRW",name:"South Korean Won",symbol:"\u20A9"},{code:"KWD",name:"Kuwaiti Dinar",symbol:"\u062F.\u0643"},{code:"KZT",name:"Kazakhstani Tenge",symbol:"\u20B8"},{code:"LAK",name:"Lao Kip",symbol:"\u20AD"},{code:"LBP",name:"Lebanese Pound",symbol:"\xA3"},{code:"LKR",name:"Sri Lankan Rupee",symbol:"Rs"},{code:"LRD",name:"Liberian Dollar",symbol:"$"},{code:"LYD",name:"Libyan Dinar",symbol:"\u0644.\u062F"},{code:"MAD",name:"Moroccan Dirham",symbol:"\u062F.\u0645."},{code:"MDL",name:"Moldovan Leu",symbol:"L"},{code:"MGA",name:"Malagasy Ariary",symbol:"Ar"},{code:"MKD",name:"Macedonian Denar",symbol:"\u0434\u0435\u043D"},{code:"MMK",name:"Myanmar Kyat",symbol:"Ks"},{code:"MNT",name:"Mongolian T\xF6gr\xF6g",symbol:"\u20AE"},{code:"MOP",name:"Macanese Pataca",symbol:"P"},{code:"MUR",name:"Mauritian Rupee",symbol:"\u20A8"},{code:"MXN",name:"Mexican Peso",symbol:"$"},{code:"MYR",name:"Malaysian Ringgit",symbol:"RM"},{code:"NAD",name:"Namibian Dollar",symbol:"$"},{code:"NGN",name:"Nigerian Naira",symbol:"\u20A6"},{code:"NIO",name:"Nicaraguan C\xF3rdoba",symbol:"C$"},{code:"NOK",name:"Norwegian Krone",symbol:"kr"},{code:"NPR",name:"Nepalese Rupee",symbol:"\u20A8"},{code:"NZD",name:"New Zealand Dollar",symbol:"$"},{code:"OMR",name:"Omani Rial",symbol:"\u0631.\u0639."},{code:"PAB",name:"Panamanian Balboa",symbol:"B/."},{code:"PEN",name:"Peruvian Sol",symbol:"S/"},{code:"PHP",name:"Philippine Peso",symbol:"\u20B1"},{code:"PKR",name:"Pakistani Rupee",symbol:"\u20A8"},{code:"PLN",name:"Polish Z\u0142oty",symbol:"z\u0142"},{code:"PYG",name:"Paraguayan Guaran\xED",symbol:"\u20B2"},{code:"QAR",name:"Qatari Riyal",symbol:"\u0631.\u0642"},{code:"RON",name:"Romanian Leu",symbol:"lei"},{code:"RSD",name:"Serbian Dinar",symbol:"\u0434\u0438\u043D"},{code:"RUB",name:"Russian Ruble",symbol:"\u20BD"},{code:"RWF",name:"Rwandan Franc",symbol:"RF"},{code:"SAR",name:"Saudi Riyal",symbol:"\u0631.\u0633"},{code:"SEK",name:"Swedish Krona",symbol:"kr"},{code:"SGD",name:"Singapore Dollar",symbol:"$"},{code:"SLL",name:"Sierra Leonean Leone",symbol:"Le"},{code:"SOS",name:"Somali Shilling",symbol:"Sh"},{code:"SRD",name:"Surinamese Dollar",symbol:"$"},{code:"SSP",name:"South Sudanese Pound",symbol:"\xA3"},{code:"THB",name:"Thai Baht",symbol:"\u0E3F"},{code:"TND",name:"Tunisian Dinar",symbol:"\u062F.\u062A"},{code:"TRY",name:"Turkish Lira",symbol:"\u20BA"},{code:"TWD",name:"New Taiwan Dollar",symbol:"$"},{code:"UAH",name:"Ukrainian Hryvnia",symbol:"\u20B4"},{code:"UGX",name:"Ugandan Shilling",symbol:"Sh"},{code:"USD",name:"US Dollar",symbol:"$"},{code:"UYU",name:"Uruguayan Peso",symbol:"$"},{code:"UZS",name:"Uzbekistani So\u02BBm",symbol:"so\u02BBm"},{code:"VES",name:"Venezuelan Bol\xEDvar",symbol:"Bs."},{code:"VND",name:"Vietnamese \u0110\u1ED3ng",symbol:"\u20AB"},{code:"XAF",name:"Central African CFA Franc",symbol:"FCFA"},{code:"XOF",name:"West African CFA Franc",symbol:"CFA"},{code:"YER",name:"Yemeni Rial",symbol:"\uFDFC"},{code:"ZAR",name:"South African Rand",symbol:"R"},{code:"ZMW",name:"Zambian Kwacha",symbol:"ZK"},{code:"ZWL",name:"Zimbabwean Dollar",symbol:"$"}];var Ro=class extends _e{constructor(r={}){let m=r,{currencies:e=Pl,labelFormat:t="code-name"}=m,o=ro(m,["currencies","labelFormat"]),i=e.map(_=>new We(_.code,Fc(_,t)));super(g({key:"currency",label:"Currency",options:i},o))}};function Fc(n,r){switch(r){case"code":return n.code;case"name":return n.name;case"symbol-code":return n.symbol?`${n.symbol} ${n.code}`:n.code;default:return`${n.code} \u2014 ${n.name}`}}var No=class extends zr{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"dateOfBirth"},t))}};var Lo=class extends tt{constructor(r="",e=!1){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"description",aria:{"aria-label":"Description"}},t))}};var rt=class extends Ie{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(k(g({key:"email",autocomplete:"email"},t),{type:"email"}))}};var $o=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"firstName",autocomplete:"given-name",aria:{"aria-label":"First Name"}},t))}};var Bo=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"fullName",autocomplete:"name",aria:{"aria-label":"Full Name"}},t))}};var zo=class n extends pn{static OPTIONS=["male","female"];constructor(r="",e=!1){let t=typeof r=="string"?{value:r,required:e}:r;super(k(g({},t),{key:"gender",options:n.OPTIONS,aria:{"aria-label":"Gender"}}))}};var Vo=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"lastName",autocomplete:"family-name",aria:{"aria-label":"Last Name"}},t))}};var jo=class extends z{constructor(r="",e=!1){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"middleName",autocomplete:"additional-name",aria:{"aria-label":"Middle Name"}},t))}};var Ho=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"name",autocomplete:"name",aria:{"aria-label":"Name"}},t))}};var nt=class extends Ie{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(k(g({key:"password",autocomplete:"current-password"},t),{type:"password"}))}};var Go=class extends Ie{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"phoneNumber",autocomplete:"tel",type:"tel"},t))}};var yn=class extends z{constructor(r="",e=!0){let t=typeof r=="string"?{value:r,required:e}:r;super(g({key:"username",autocomplete:"username",aria:{"aria-label":"User Name"}},t))}};var fr=class extends de{for;calculation;constructor(r){super(k(g({},r),{component:"output"})),this.for=r.for,this.calculation=r.calculation}};var Uo=class extends Ge{constructor(r="Confirm"){let e=typeof r=="string"?{label:r,type:"submit"}:r;super(k(g({},e),{type:e.type??"submit"}))}};var qo=class extends Ge{constructor(r="Reset"){let e=typeof r=="string"?{label:r,type:"reset"}:r;super(k(g({},e),{type:"reset"}))}};var X=class extends Ge{constructor(r="Submit"){let e=typeof r=="string"?{type:"submit",label:r}:r;super(k(g({},e),{type:"submit"}))}};var dt=class extends Ve{constructor(r={}){super(k(g({},r),{component:"divider"}))}};var gr=class extends Ve{constructor(r){let e=typeof r=="string"?{value:r}:r;super(k(g({},e),{component:"caption"}))}};var vn=(m=>(m[m.H1=1]="H1",m[m.H2=2]="H2",m[m.H3=3]="H3",m[m.H4=4]="H4",m[m.H5=5]="H5",m[m.H6=6]="H6",m))(vn||{}),Ue=class extends Ve{level;constructor(r,e){let t=typeof r=="string"?{value:r,level:e}:r,o=t.level||1;super(k(g({className:t.className||"preforms-form-title"},t),{component:"title"})),this.level=o}};var Jo=class extends Ve{options;constructor(r){let e=Array.isArray(r)?{options:r}:r;super(k(g({className:e.className||"preforms-form-list"},e),{component:"list"})),this.options=e.options}};var _n=class extends Ve{src;alt;width;height;constructor(r){let e=typeof r=="string"?{src:r}:r;super(k(g({className:e.className||"preforms-form-image"},e),{component:"form-image"})),this.src=e.src,this.alt=e.alt,this.width=e.width,this.height=e.height}};var Wo=class extends Ve{constructor(r={}){super(k(g({},r),{component:"spacer"}))}};var br=class extends Ye{closeBtn;width;height;constructor(r){super(k(g({},r),{component:"dialog"})),this.closeBtn=r.closeBtn??!0,this.width=r.width,this.height=r.height}};var rr=class extends Ye{constructor(r,e){let t=typeof r=="string"?{label:r,fields:e}:r;if(!t.fields)throw new Error("Missing fields");super(k(g({},t),{component:"fieldset",fields:t.fields}))}};var Yo=class extends Ye{columns;rows;gap;alignControls;constructor(r,e={}){let t=Array.isArray(r)?k(g({},e),{fields:r}):r;super(k(g({},t),{component:"form-grid"})),this.columns=t.columns||"1fr",this.rows=t.rows||"1fr",this.gap=t.gap||"1rem",this.alignControls=t.alignControls??!1}};var ot=class extends Ye{gap;position;constructor(r,e={}){let t=Array.isArray(r)?k(g({},e),{fields:r}):r;super(k(g({},t),{component:"form-row"})),this.gap=t.gap??"5px",this.position=t.position??"start"}};var Qo=class extends Ve{title;constructor(r={}){let e=typeof r=="string"?{title:r}:r;super(k(g({},e),{component:"error-summary"})),this.title=e.title}};var Ko=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),kc=n=>{if(!Ko(n))return!1;let r=Object.getPrototypeOf(n);return r===Object.prototype||r===null},Tr=n=>typeof n=="string"&&n.length>0,Mc=new Set(["group"]),Tc=new Set(["array","checkbox-group"]),Ic=new Set(["wrapper","fieldset","form-row","form-grid","form-actions","details","dialog"]),Sc=new Set(["title","caption","divider","spacer","list","link","form-image","error-summary"]);function Dc(n,r){return Mc.has(n)?"group":Tc.has(n)?"array":n==="button"?"button":Ic.has(n)?"wrapper":Sc.has(n)?"decorative":Tr(r.key)?"field":void 0}function Ol(n){return typeof n=="string"||typeof n=="number"?{value:n,label:bo(String(n))}:Ko(n)?Array.isArray(n.options)&&!("value"in n)?k(g({},n),{options:n.options.map(Ol)}):"value"in n&&typeof n.label!="string"?k(g({},n),{label:bo(String(n.value))}):n:n}var Pc={email:"email",tel:"tel"};function jn(n){let r=0,e=t=>{if(!kc(t))return t;let o=g({},t),i=o.component,m=Tr(i)?yo(i):void 0;if(m!==void 0&&(o.component=m),m!==void 0&&!Tr(o.className)&&(o.className=m),m!==void 0&&!Tr(o.kind)){let $=Dc(m,o);$&&(o.kind=$)}let _=Tr(o.key)?o.key:void 0;if(Tr(o.id)||(_?o.id=_:m&&(o.id=`${m}-${++r}`)),_&&(Tr(o.name)||(o.name=_),typeof o.label!="string"&&(o.label=bo(_))),m==="input"&&!Tr(o.autocomplete)&&typeof o.type=="string"){let $=Pc[o.type];$&&(o.autocomplete=$)}if(Array.isArray(o.options)&&m!=="list"){let $=o.options.map(Ol);m==="checkbox-group"&&!Array.isArray(o.fields)?(o.fields=$.filter(Ko).filter(te=>"value"in te).map(te=>({component:"checkbox",type:"checkbox",key:String(te.value),value:te.value})),delete o.options):o.options=$}return Array.isArray(o.fields)&&(o.fields=o.fields.map(e)),o};return Array.isArray(n)?n.map(e):Ko(n)&&Array.isArray(n.fields)?k(g({},n),{fields:n.fields.map(e)}):n}function Cn(n){return go([`form:${ml(n)}`])}function xn(n){let r="form-field:event:keys",t=(Array.isArray(n.field)?n.field:[n.field]).map(o=>`field:${o}.${n.type}`);return go(t)}var Vr=class{static registry=new Map;static register(r,e,t={}){let o=this.registry.get(r);o&&o.loader!==e&&console.warn(`PreformsField '${r}' is already registered. Overwriting.`),this.registry.set(r,g({type:r,loader:e},t))}static resolve(r){return this.registry.get(r)??this.registry.get(yo(r))}static clear(){this.registry.clear()}static list(){return Array.from(this.registry.values())}};function D({component:n,asyncValidators:r,validators:e}){return function(t){Vr.register(n,()=>Promise.resolve(t),{asyncValidators:r,validators:e})}}var Qe=class n{ariaAttributes;el=p(ie);renderer=p(Zt);ngOnChanges(){this.ariaAttributes&&Object.entries(this.ariaAttributes).forEach(([r,e])=>{e?this.renderer.setAttribute(this.el.nativeElement,r,String(e)):this.renderer.removeAttribute(this.el.nativeElement,r)})}static \u0275fac=function(e){return new(e||n)};static \u0275dir=q({type:n,selectors:[["","preformsAria",""]],inputs:{ariaAttributes:[0,"preformsAria","ariaAttributes"]},features:[Nr]})};var le=class n{field;el=p(ie);ngAfterViewInit(){this.sync()}ngDoCheck(){this.sync()}mark(r){this.field&&(this.field.focused=r)}sync(){let r=this.field?.focused;if(r===void 0)return;let e=this.el.nativeElement,t=e.contains(e.ownerDocument.activeElement);r&&!t?e.focus():!r&&t&&e.ownerDocument.activeElement.blur()}static \u0275fac=function(e){return new(e||n)};static \u0275dir=q({type:n,selectors:[["","preformsFocused",""]],hostBindings:function(e,t){e&1&&C("focusin",function(){return t.mark(!0)})("focusout",function(){return t.mark(!1)})},inputs:{field:[0,"preformsFocused","field"]}})};var Zo=new re("PREFORMS_LAZY_FIELDS");var wn=new re("PREFORMS_ICON_VIEW");var Xo=new re("PREFORMS_FIELD_ACTIONS",{providedIn:"root",factory:()=>({})});var Al=new re("PREFORMS_FORM_TRANSLATION");var En=class n{cache=new Map;pending=new Map;lazy=p(Zo,{optional:!0});constructor(){this.lazy?.forEach(o=>{var i=o,{loader:r,type:e}=i,t=ro(i,["loader","type"]);Vr.register(e,r,t)})}resolve(r){let e=this.cache.get(r);if(e)return Promise.resolve(e);let t=this.pending.get(r);return t||(t=this.load(r).finally(()=>this.pending.delete(r)),this.pending.set(r,t)),t}async load(r){let e=Vr.resolve(r);if(!e)return{type:r,component:null};let t;try{t=await e.loader()}catch(i){return console.warn(`Failed to load lazy field: ${r}`,i),{type:r,component:null}}let o={component:t,type:r,validators:e.validators??[],asyncValidators:e.asyncValidators??[]};return this.cache.set(r,o),o}static \u0275fac=function(e){return new(e||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})};var ei=class n{field;control;events=new P;ref;destroyed=!1;vcr=p(mt);loaderService=p(En);pendingTasks=p(Ms);async ngOnInit(){let r=this.pendingTasks.add();try{await this.render()}finally{r()}}async render(){let{component:r,asyncValidators:e,validators:t}=await this.loaderService.resolve(this.field.component);if(!this.destroyed){if(!r)throw new Error(`Unknown field type: ${this.field.component}`);e&&this.control.addAsyncValidators(e),t&&this.control.addValidators(t),this.ref=this.vcr.createComponent(r),this.ref.instance.field=this.field,this.ref.instance.control=this.control}}ngOnDestroy(){this.destroyed=!0,this.ref?.destroy()}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-field"]],inputs:{field:"field",control:"control"},outputs:{events:"events"},decls:0,vars:0,template:function(e,t){},encapsulation:2})};function Ia(n,r){if(Object.is(n,r))return!0;if(typeof n!="object"||typeof r!="object"||n===null||r===null)return!1;if(n instanceof Date||r instanceof Date)return n instanceof Date&&r instanceof Date&&n.getTime()===r.getTime();if(Array.isArray(n)!==Array.isArray(r))return!1;let e=Object.keys(n);return e.length!==Object.keys(r).length?!1:e.every(t=>Object.prototype.hasOwnProperty.call(r,t)&&Ia(n[t],r[t]))}function Oc(n,r){if(n&1&&(a(0,"div",1),x(1,"preforms-field",2),l()),n&2){let e=r.$implicit,t=f();R(t.className),ee("preforms-row-item",t.rowLayout)("preforms-aligned-cell",t.alignControls),c("hidden",e.hidden),T("data-preforms-field",t.rowLayout?e.id:null)("data-preforms-row-size",t.rowLayout?t.rowSize(e):null),s(),c("field",e)("control",t.getControl(e))}}var fe=class n{className="";rowLayout=!1;alignControls=!1;fields=[];control;get columns(){return this.fields.filter(r=>!r.hidden).map(r=>{switch(this.rowSize(r)){case"compact":return"auto";case"select":return"minmax(0, var(--preforms-row-select-width, 11rem))";default:return"minmax(0, 1fr)"}}).join(" ")}rowSize(r){return r.kind==="button"||["button","checkbox","toggle"].includes(r.component)?"compact":r.component==="select"?"select":"grow"}getControl(r){if(r.kind==="button")return this.control;if("key"in r&&r.key){let e=this.control.get(r.key);if(!e)throw new Error(`Missing control for key: ${r.key}. Every keyed field needs a control in the form group. Buttons don't take one; use \`name\` or \`id\` for a button's identity.`);return e}return this.control}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-field-group"]],hostVars:6,hostBindings:function(e,t){e&2&&(Ne("grid-template-columns",t.rowLayout&&t.alignControls?t.columns:null),ee("preforms-row-layout",t.rowLayout)("preforms-row-aligned",t.alignControls))},inputs:{className:"className",rowLayout:"rowLayout",alignControls:"alignControls",fields:"fields",control:"control"},decls:2,vars:0,consts:[[3,"hidden","class","preforms-row-item","preforms-aligned-cell"],[3,"hidden"],[3,"field","control"]],template:function(e,t){e&1&&O(0,Oc,2,11,"div",0,we),e&2&&A(t.fields)},dependencies:[G,ei],styles:[`preforms-field-group>div[hidden]{display:none}preforms-field-group.preforms-row-layout{min-width:0;flex-wrap:wrap}preforms-field-group.preforms-row-layout>.preforms-row-item{flex:var(--preforms-row-field-flex, 1 1 0);min-width:0;max-width:100%;overflow-wrap:anywhere}preforms-field-group.preforms-row-layout>[data-preforms-row-size=select]{flex:var(--preforms-row-select-flex, 0 1 11rem)}preforms-field-group.preforms-row-layout>[data-preforms-row-size=compact]{flex:none}preforms-field-group.preforms-row-layout>.preforms-row-item>*{display:block;min-width:0;max-width:100%}preforms-field-group.preforms-row-aligned{display:grid;align-items:start}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell:not([hidden]){display:grid;grid-row:span 5;grid-template-rows:subgrid;align-items:start}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>preforms-field,preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>*:has(>preforms-form-field),preforms-field-group.preforms-row-aligned preforms-form-field{display:contents}preforms-field-group.preforms-row-aligned>.preforms-aligned-cell>*:not(preforms-field,preforms-dialog,preforms-mat-dialog):not(:has(>preforms-form-field)){display:block;grid-row:3}preforms-field-group.preforms-row-aligned .preforms-form-field{display:grid;grid-row:1 / span 5;grid-template-rows:subgrid;align-self:stretch}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-form-field-label{grid-row:1}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-description{grid-row:2}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-form-field-row{grid-row:3}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-hint{grid-row:4}preforms-field-group.preforms-row-aligned .preforms-form-field>.preforms-field-live{grid-row:5}preforms-field-group.preforms-row-layout .preforms-form-field,preforms-field-group.preforms-row-layout mat-form-field{width:100%;min-width:0;max-width:100%;box-sizing:border-box}preforms-field-group.preforms-row-layout .preforms-form-field-row{display:flex;min-width:0}preforms-field-group.preforms-row-layout .preforms-form-field-row>input,preforms-field-group.preforms-row-layout .preforms-form-field-row>select,preforms-field-group.preforms-row-layout .preforms-form-field-row>textarea{flex:1 1 0;width:100%;min-width:0;max-width:100%;box-sizing:border-box}
`],encapsulation:2})};var he=class extends Error{constructor(r){super(r),this.name="ExpressionError"}},Rl=2e3,Ac=50,Rc=2e4,Nc=1e5,Bl=new Set(["__proto__","constructor","prototype"]),Lc=new Set(["at","charAt","endsWith","includes","indexOf","localeCompare","replace","replaceAll","slice","split","startsWith","substring","toLowerCase","toString","toUpperCase","trim","trimEnd","trimStart"]),$c=new Set(["toFixed","toLocaleString","toPrecision","toString"]),Bc=new Set(["toString"]),zc=new Set(["at","every","filter","find","findIndex","includes","indexOf","join","map","reduce","reduceRight","slice","some"]),Da=new WeakSet;function ct(n){return Da.add(n),n}var Vc=["abs","ceil","floor","max","min","pow","round","sign","sqrt","trunc"],oi=Object.create(null);for(let n of Vc)oi[n]=ct(Math[n]);oi.PI=Math.PI;oi.E=Math.E;var jc=ct(Object.assign(n=>Number(n),{isFinite:ct(Number.isFinite),isInteger:ct(Number.isInteger),isNaN:ct(Number.isNaN)})),Nl=Object.assign(Object.create(null),{Math:Object.freeze(oi),Number:jc,String:ct(n=>String(n)),Boolean:ct(n=>!!n),parseInt:ct((n,r)=>parseInt(String(n),r)),parseFloat:ct(n=>parseFloat(String(n))),isNaN:ct(n=>Number.isNaN(Number(n))),Array:Object.freeze({isArray:ct(Array.isArray)}),NaN:NaN,Infinity:1/0}),Hc=["===","!==","**","=>","==","!=","<=",">=","&&","||","??","?.","++","--","+=","-=","*=","/=","+","-","*","/","%","<",">","!","?",":",".",",","(",")","[","]","="],Gc={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"};function Uc(n){let r=[],e=0;for(;e<n.length;){let t=n[e];if(/\s/.test(t)){e++;continue}if(/[0-9]/.test(t)||t==="."&&/[0-9]/.test(n[e+1]??"")){let i=/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(n.slice(e));r.push({type:"num",value:Number(i[0])}),e+=i[0].length;continue}if(t==='"'||t==="'"){let i="",m=e+1;for(;;){if(m>=n.length)throw new he("Unterminated string");let _=n[m];if(_===t)break;if(_==="\\"){if(m++,m>=n.length)throw new he("Unterminated string");i+=Gc[n[m]]??n[m]}else i+=_;m++}r.push({type:"str",value:i}),e=m+1;continue}if(/[A-Za-z_$]/.test(t)){let i=/^[A-Za-z_$][\w$]*/.exec(n.slice(e));r.push({type:"id",value:i[0]}),e+=i[0].length;continue}let o=Hc.find(i=>n.startsWith(i,e));if(o&&!(o==="?."&&/[0-9]/.test(n[e+2]??""))){r.push({type:"op",value:o}),e+=o.length;continue}if(t==="?"){r.push({type:"op",value:"?"}),e++;continue}throw new he(`Unexpected character '${t}' at position ${e}`)}return r.push({type:"eof"}),r}var qc={"??":1,"||":2,"&&":3,"==":4,"!=":4,"===":4,"!==":4,"<":5,">":5,"<=":5,">=":5,"+":6,"-":6,"*":7,"/":7,"%":7,"**":8},Jc=new Set(["=","+=","-=","*=","/="]),Sa=class{constructor(r){this.tokens=r}pos=0;depth=0;parse(){let r=this.assign();if(this.peek().type!=="eof")throw new he(`Unexpected token ${ti(this.peek())}`);return r}peek(r=0){return this.tokens[Math.min(this.pos+r,this.tokens.length-1)]}isOp(r,e=0){let t=this.peek(e);return t.type==="op"&&t.value===r}eat(r){return this.isOp(r)?(this.pos++,!0):!1}expect(r){if(!this.eat(r))throw new he(`Expected '${r}' but found ${ti(this.peek())}`)}nested(r){if(++this.depth>Ac)throw new he("Expression is nested too deeply");try{return r()}finally{this.depth--}}arrowParams(){let r=this.peek();if(r.type==="id"&&this.isOp("=>",1))return[r.value];if(!this.isOp("("))return null;let e=[],t=1;for(;;){let o=this.peek(t);if(o.type==="op"&&o.value===")")break;if(o.type!=="id")return null;if(e.push(o.value),t++,this.isOp(",",t))t++;else if(!this.isOp(")",t))return null}return this.isOp("=>",t+1)?e:null}assign(){return this.nested(()=>{let r=this.arrowParams();if(r){for(;!this.isOp("=>");)this.pos++;return this.pos++,{t:"arrow",params:r,body:this.assign()}}let e=this.ternary(),t=this.peek();return t.type==="op"&&Jc.has(t.value)?(this.pos++,{t:"assign",op:t.value,target:e,value:this.assign()}):e})}ternary(){let r=this.binary(0);if(!this.eat("?"))return r;let e=this.assign();this.expect(":");let t=this.assign();return{t:"cond",test:r,a:e,b:t}}binary(r){let e=this.unary();for(;;){let t=this.peek();if(t.type!=="op")return e;let o=qc[t.value];if(o===void 0||o<=r)return e;this.pos++;let i=this.binary(t.value==="**"?o-1:o);e={t:"bin",op:t.value,l:e,r:i}}}unary(){return this.nested(()=>{let r=this.peek();return r.type==="op"&&(r.value==="!"||r.value==="-"||r.value==="+")?(this.pos++,{t:"unary",op:r.value,arg:this.unary()}):r.type==="id"&&r.value==="typeof"?(this.pos++,{t:"unary",op:"typeof",arg:this.unary()}):r.type==="op"&&(r.value==="++"||r.value==="--")?(this.pos++,{t:"update",op:r.value,prefix:!0,target:this.unary()}):this.postfix()})}postfix(){let r=this.primary(),e=!1;for(;;)if(this.eat("."))r={t:"member",obj:r,key:this.propertyName(),optional:!1};else if(this.eat("?."))if(e=!0,this.eat("[")){let t=this.assign();this.expect("]"),r={t:"member",obj:r,key:t,optional:!0}}else this.eat("(")?r={t:"call",callee:r,args:this.args(),optional:!0}:r={t:"member",obj:r,key:this.propertyName(),optional:!0};else if(this.eat("[")){let t=this.assign();this.expect("]"),r={t:"member",obj:r,key:t,optional:!1}}else if(this.eat("("))r={t:"call",callee:r,args:this.args(),optional:!1};else if(this.isOp("++")||this.isOp("--")){let t=this.peek().value;this.pos++,r={t:"update",op:t,prefix:!1,target:r}}else break;return e?{t:"chain",e:r}:r}propertyName(){let r=this.peek();if(r.type!=="id")throw new he(`Expected a property name but found ${ti(r)}`);return this.pos++,{t:"lit",v:r.value}}args(){let r=[];if(this.eat(")"))return r;do r.push(this.assign());while(this.eat(","));return this.expect(")"),r}primary(){let r=this.peek();switch(this.pos++,r.type){case"num":case"str":return{t:"lit",v:r.value};case"id":return r.value==="true"?{t:"lit",v:!0}:r.value==="false"?{t:"lit",v:!1}:r.value==="null"?{t:"lit",v:null}:r.value==="undefined"?{t:"lit",v:void 0}:{t:"id",name:r.value};case"op":if(r.value==="("){let e=this.assign();return this.expect(")"),e}if(r.value==="["){let e=[];if(!this.eat("]")){do e.push(this.assign());while(this.eat(","));this.expect("]")}return{t:"arr",items:e}}}throw new he(`Unexpected token ${ti(r)}`)}};function ti(n){return n.type==="eof"?"end of expression":`'${String(n.value)}'`}var ri=Symbol("short-circuit");function zl(n){if(typeof n=="number")return n;let r=String(n);if(Bl.has(r))throw new he(`Access to '${r}' is not allowed`);return r}function Vl(n){return typeof n=="string"?Lc:typeof n=="number"?$c:typeof n=="boolean"?Bc:Array.isArray(n)?zc:null}function Ll(n,r){if(n==null)throw new he(`Cannot read '${String(r)}' of ${n===null?"null":"undefined"}`);let e=zl(r),t=n[e];if(typeof t=="function"&&!(Da.has(t)||Vl(n)?.has(String(e))))throw new he(`'${String(e)}' is not a function you can use`);return t}function $l(n,r,e){for(let t=r;t;t=t.parent)if(n in t.vars)return t.vars[n];if(!Bl.has(n)&&Object.prototype.hasOwnProperty.call(e.root,n))return e.root[n];if(n in Nl)return Nl[n];throw new he(`Unknown name '${n}'`)}function jl(n,r,e){switch(n){case"+":{let t=r+e;if(typeof t=="string"&&t.length>Nc)throw new he("String is too long");return t}case"-":return r-e;case"*":return r*e;case"/":return r/e;case"%":return r%e;case"**":return r**e;case"<":return r<e;case">":return r>e;case"<=":return r<=e;case">=":return r>=e;case"==":return r==e;case"!=":return r!=e;case"===":return r===e;case"!==":return r!==e}throw new he(`Unknown operator '${n}'`)}function ue(n,r,e){if(++e.steps>Rc)throw new he("Expression is too expensive to evaluate");switch(n.t){case"lit":return n.v;case"id":return $l(n.name,r,e);case"arr":return n.items.map(t=>ue(t,r,e));case"chain":try{return ue(n.e,r,e)}catch(t){if(t===ri)return;throw t}case"member":{let t=ue(n.obj,r,e);if(n.optional&&t==null)throw ri;return Ll(t,ue(n.key,r,e))}case"call":{let t,o;if(n.callee.t==="member"){if(o=ue(n.callee.obj,r,e),n.callee.optional&&o==null)throw ri;t=Ll(o,ue(n.callee.key,r,e))}else t=ue(n.callee,r,e);if(n.optional&&t==null)throw ri;if(typeof t!="function")throw new he("Not a function");if(!Da.has(t)&&!Vl(o))throw new he("This function cannot be called");let i=n.args.map(m=>ue(m,r,e));return t.apply(o,i)}case"unary":{if(n.op==="typeof"&&n.arg.t==="id")try{return typeof $l(n.arg.name,r,e)}catch{return"undefined"}let t=ue(n.arg,r,e);switch(n.op){case"!":return!t;case"-":return-t;case"+":return+t;default:return typeof t}}case"bin":{if(n.op==="&&"){let t=ue(n.l,r,e);return t&&ue(n.r,r,e)}if(n.op==="||"){let t=ue(n.l,r,e);return t||ue(n.r,r,e)}return n.op==="??"?ue(n.l,r,e)??ue(n.r,r,e):jl(n.op,ue(n.l,r,e),ue(n.r,r,e))}case"cond":return ue(n.test,r,e)?ue(n.a,r,e):ue(n.b,r,e);case"arrow":return ct((...o)=>{let i=Object.create(null);return n.params.forEach((m,_)=>i[m]=o[_]),ue(n.body,{vars:i,parent:r},e)});case"assign":case"update":return Wc(n,r,e)}}function Wc(n,r,e){if(!e.allowAssignment)throw new he("Assignment is not allowed in this expression");if(n.target.t!=="member")throw new he("Only properties can be assigned");let t=ue(n.target.obj,r,e);if(t===null||typeof t!="object")throw new he("Cannot assign to a property of a non-object");let o=zl(ue(n.target.key,r,e));if(n.t==="update"){let _=Number(t[o]),$=n.op==="++"?_+1:_-1;return t[o]=$,n.prefix?$:_}let i=ue(n.value,r,e),m=n.op==="="?i:jl(n.op[0],t[o],i);return t[o]=m,m}var Yc=500,ni=new Map;function Qc(n){let r=ni.get(n);if(r)return r;if(n.length>Rl)throw new he(`Expression is longer than ${Rl} characters`);let e=new Sa(Uc(n)).parse();return ni.size>=Yc&&ni.clear(),ni.set(n,e),e}function ii(n,r,e={}){let t={root:r,allowAssignment:e.allowAssignment??!1,steps:0};return ue(Qc(n),null,t)}function Pa(n,r,e,t){let o=new Proxy(n,{set(i,m,_){return m==="value"&&(e.setValue(_,{emitEvent:!1}),e.markAllAsTouched(),e.updateValueAndValidity()),i[m]=_,!0},get(i,m){return m==="value"?e.value:i[m]}});return ii(t,{field:o,icon:r},{allowAssignment:!0})}var ai=class n{customActions=p(Xo,{optional:!0});execute(r,e){if(this.customActions&&this.customActions[r]){this.customActions[r](e);return}switch(r){case"clear":e.control.setValue(null);break;case"copy":navigator.clipboard.writeText(e.control.value??"");break;case"togglePassword":e.field.type=e.field.type==="password"?"text":"password";break;default:console.warn(`Unknown action: ${r}`);break}}static \u0275fac=function(e){return new(e||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})};var si=class{#e=p(ln,{optional:!0});destroyRef=p(Ae);get __eventService(){if(!this.#e)throw new Error(`

        [FormHost Error] PreformsEventService not found!

        This usually happens if you did NOT add:
        providers: [PreformsEventService]
        to this component or any parent component.
        
        Quick Fix:
          1. Add 'providers: [PreformsEventService]' to this component, or
          2. Make sure a parent component provides PreformsEventService.

        Without PreformsEventService, @FormEvent and @FieldEvent decorators and form events will NOT work.
          `);return this.#e}constructor(){this.__eventService.bindDecoratedHandlers(this,this.destroyRef)}};var Zc=()=>[tn],Xc=n=>["preforms-array",n],Hl=(n,r)=>({i:n,formGroup:r});function ep(n,r){if(n&1&&(a(0,"p",3),d(1),l()),n&2){let e=f();s(),v(e.field.label)}}function tp(n,r){if(n&1&&(a(0,"p",4),d(1),l()),n&2){let e=f();s(),v(e.field.description)}}function rp(n,r){if(n&1){let e=Y();a(0,"button",9),C("click",function(){V(e);let o=f();return j(o.add())}),d(1," + Add Item "),l()}if(n&2){let e=f();c("disabled",e.addBtnDisabled)}}function np(n,r){if(n&1){let e=Y();a(0,"button",19),C("click",function(){V(e);let o=f().i,i=f();return j(i.remove(o))}),d(1," \u2715 "),l()}if(n&2){let e=f().i,t=f();c("disabled",t.removeBtnDisabled),T("aria-label","Remove item "+(e+1))}}function op(n,r){if(n&1){let e=Y();a(0,"div",10)(1,"div",11)(2,"button",12),C("click",function(){let o=V(e).i,i=f();return j(i.move(o,o-1))}),va(),a(3,"svg",13),x(4,"path",14),l()(),_a(),a(5,"button",15),C("click",function(){let o=V(e).i,i=f();return j(i.move(o,o+1))}),va(),a(6,"svg",13),x(7,"path",16),l()()(),_a(),x(8,"preforms-field-group",17),E(9,np,2,2,"button",18),l()}if(n&2){let e=r.i,t=r.formGroup,o=f();c("formGroupName",e),s(2),c("disabled",!o.canMove(e,-1)),T("aria-label","Move item "+(e+1)+" up"),s(3),c("disabled",!o.canMove(e,1)),T("aria-label","Move item "+(e+1)+" down"),s(3),c("fields",o.fields(e))("control",t),s(),F(o.field.removeButton?9:-1)}}function ip(n,r){n&1&&De(0)}function ap(n,r){if(n&1&&xe(0,ip,1,0,"ng-container",20),n&2){let e=f(2),t=e.$implicit,o=e.$index;f();let i=Te(8);c("ngTemplateOutlet",i)("ngTemplateOutletContext",$n(2,Hl,o,t))}}function sp(n,r){if(n&1&&x(0,"div",21),n&2){let e=f(3);Ne("min-height",e.rowHeight,"px")}}function lp(n,r){if(n&1&&(Zr(0,ap,1,5)(1,sp,1,2),Ns(2,0,Zc,null,1),$s(0,-1)),n&2){let e=f(2);s(2),Ls(e.showAllRows())}}function mp(n,r){n&1&&De(0)}function dp(n,r){if(n&1&&xe(0,mp,1,0,"ng-container",20),n&2){let e=f(),t=e.$implicit,o=e.$index;f();let i=Te(8);c("ngTemplateOutlet",i)("ngTemplateOutletContext",$n(2,Hl,o,t))}}function cp(n,r){if(n&1&&E(0,lp,4,1)(1,dp,1,5,"ng-container"),n&2){let e=r.$index,t=f();F(t.isDeferred(e)?0:1)}}function Oa(n,r,e){n.splice(e,0,...n.splice(r,1))}var pt=class extends S{factoryService=p(wo);stateService=p(xo);formService=p(Pe);cd=p(He);unregisterRows;rows=[];get deferFrom(){return this.field.deferRowsAfter}isDeferred(r){return this.deferFrom!==void 0&&r>=this.deferFrom}showAllRows(){return this.formService.submitted()&&this.array.invalid}rowHeight=56;get group(){return this.control.parent}get array(){return this.control}get addBtnDisabled(){return this.array.disabled?!0:this.field.maxItems===void 0?!1:this.array.length>=this.field.maxItems}get removeBtnDisabled(){return this.array.disabled?!0:this.field.minItems===void 0?!1:this.array.length<=this.field.minItems}ngOnInit(){this.field.value=Array.isArray(this.field.value)?this.field.value:[],this.field.value.forEach(o=>this.add(o));let r=Math.min(this.field.defaultRows??this.field.minItems??0,this.field.maxItems??1/0);for(;this.rows.length<r;)this.add();this.array.patchValue(this.field.value);let{pending:e,unregister:t}=this.formService.registerRows(this.array,o=>this.syncRows(o));this.unregisterRows=t,e&&this.syncRows(e),this.formService.rowsSeeded(this.array)}syncRows(r){for(;this.rows.length>r.length;)this.remove(this.rows.length-1,!1);for(;this.rows.length<r.length;)this.add(r[this.rows.length],!1);this.array.patchValue(r),this.cd.markForCheck()}ngOnDestroy(){this.unregisterRows?.(),this.rows.forEach(r=>this.unregister(r))}add(r,e=!0){if(!this.field.fields)throw new Error("Missing template configuration");let t=this.rows.length,o=ko(this.field.fields,t,r),{group:i,registrations:m}=this.factoryService.buildRow(o);this.array.disabled&&i.disable({emitEvent:!1}),this.rows.push({fields:o,registrations:m,index:t}),this.array.push(i),this.array.markAsTouched(),e&&this.emit("input")}remove(r,e=!0){this.array.removeAt(r);let[t]=this.rows.splice(r,1);t&&this.unregister(t),this.syncIndices(),e&&this.emit("input")}fields(r){return this.rows[r]?.fields??[]}canMove(r,e){if(this.array.disabled)return!1;let t=r+e;return t>=0&&t<this.array.length}move(r,e){r!==e&&(Oa(this.array.controls,r,e),Oa(this.array.value,r,e),Oa(this.rows,r,e),this.syncIndices(),this.emit("input"))}syncIndices(){let r=this.rows.filter((e,t)=>e.index!==t);r.length&&(r.forEach(e=>this.unregister(e)),r.forEach(e=>{let t=this.rows.indexOf(e);Ta(this.field.fields,e.fields,e.index,t),e.index=t,e.registrations.forEach(({field:o,control:i})=>this.stateService.set(o,i))}))}unregister(r){r.registrations.forEach(({field:e})=>this.stateService.unregister(e))}};h(pt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(pt)))(t||pt)}})()),h(pt,"\u0275cmp",u({type:pt,selectors:[["preforms-array"]],features:[y],decls:15,vars:11,consts:[["rowTpl",""],[1,"preforms-array-container",3,"formGroup"],[1,"preforms-array-header"],[1,"preforms-array-label"],[1,"preforms-array-description"],["type","button",1,"preforms-array-add",3,"disabled"],[3,"formArrayName"],[1,"preforms-field-hint"],[1,"preforms-field-error"],["type","button",1,"preforms-array-add",3,"click","disabled"],[1,"preforms-array-item",3,"formGroupName"],[1,"preforms-array-move"],["type","button",1,"preforms-array-move-up",3,"click","disabled"],["viewBox","0 0 16 16","width","14","height","14","aria-hidden","true"],["d","M3.5 10 8 5.5 12.5 10","fill","none","stroke","currentColor","stroke-width","1.5","stroke-linecap","round","stroke-linejoin","round"],["type","button",1,"preforms-array-move-down",3,"click","disabled"],["d","M3.5 6 8 10.5 12.5 6","fill","none","stroke","currentColor","stroke-width","1.5","stroke-linecap","round","stroke-linejoin","round"],[1,"preforms-array-group",3,"fields","control"],["type","button",1,"preforms-array-remove",3,"disabled"],["type","button",1,"preforms-array-remove",3,"click","disabled"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"preforms-array-item","preforms-array-item-pending"]],template:function(e,t){e&1&&(a(0,"section",1)(1,"header",2)(2,"div"),E(3,ep,2,1,"p",3),E(4,tp,2,1,"p",4),l(),E(5,rp,2,1,"button",5),l(),a(6,"div",6),xe(7,op,10,8,"ng-template",null,0,Br),O(9,cp,2,1,null,null,we),a(11,"div",7),d(12),l(),a(13,"div",8),d(14),l()()()),e&2&&(c("formGroup",t.group),s(3),F(t.field.label?3:-1),s(),F(t.field.description?4:-1),s(),F(t.field.addButton?5:-1),s(),R(Q(9,Xc,t.field.className)),c("formArrayName",t.field.key),s(3),A(t.array.controls),s(3),v(t.field.hint),s(2),v(t.error))},dependencies:[nn,tn,G,_o,Co,vl,_l,fe],styles:[".preforms-array-label[_ngcontent-%COMP%]{margin:var(--preforms-gap, 1rem) 0;display:block}.preforms-array-item[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--preforms-gap, 1rem);min-width:0;padding:var(--preforms-array-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}.preforms-array-group[_ngcontent-%COMP%]{flex:1 1 0;min-width:0}.preforms-array-header[_ngcontent-%COMP%]{display:flex;gap:var(--preforms-gap, 1rem);align-items:center}.preforms-array-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-array-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}.preforms-array-move[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px;margin-inline-end:.5rem}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:grid;place-items:center;width:1.75rem;height:1.5rem;padding:0;border:1px solid transparent;border-radius:var(--preforms-radius, .5rem);background:transparent;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));cursor:pointer}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled){border-color:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));color:inherit}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:1px;color:inherit}.preforms-array-move[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{opacity:.3;cursor:default}"]})),pt=M([D({component:"array"})],pt);var ut=class extends S{};h(ut,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(ut)))(t||ut)}})()),h(ut,"\u0275cmp",u({type:ut,selectors:[["preforms-form-grid"]],features:[y],decls:1,vars:13,consts:[[1,"preforms-form-grid",3,"alignControls","fields","control"]],template:function(e,t){e&1&&x(0,"preforms-field-group",0),e&2&&(Ne("display","grid")("grid-template-columns",t.field.columns)("grid-template-rows",t.field.alignControls?null:t.field.rows)("gap",t.field.alignControls?null:t.field.gap)("column-gap",t.field.alignControls?t.field.gap:null),c("alignControls",t.field.alignControls)("fields",t.field.fields)("control",t.control))},dependencies:[G,fe],encapsulation:2})),ut=M([D({component:"form-grid"})],ut);var ft=class extends S{};h(ft,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(ft)))(t||ft)}})()),h(ft,"\u0275cmp",u({type:ft,selectors:[["preforms-group"]],features:[y],decls:1,vars:2,consts:[[3,"fields","control"]],template:function(e,t){e&1&&x(0,"preforms-field-group",0),e&2&&c("fields",t.field.fields)("control",t.control)},dependencies:[G,fe],encapsulation:2})),ft=M([D({component:"group"})],ft);var pp=n=>[n,"preforms-form-actions"],gt=class extends S{};h(gt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(gt)))(t||gt)}})()),h(gt,"\u0275cmp",u({type:gt,selectors:[["preforms-form-actions"]],features:[y],decls:1,vars:10,consts:[["role","group",3,"control","fields","rowLayout"]],template:function(e,t){e&1&&x(0,"preforms-field-group",0),e&2&&(mr(t.field.style),R(Q(8,pp,t.field.className)),c("control",t.control)("fields",t.field.fields)("rowLayout",!0),T("aria-label",t.field.label||null))},dependencies:[G,fe],styles:["preforms-field-group.preforms-form-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--preforms-form-actions-gap, 20px)}"]})),gt=M([D({component:"form-actions"})],gt);var up=n=>[n,"preforms-form-row"],bt=class extends S{};h(bt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(bt)))(t||bt)}})()),h(bt,"\u0275cmp",u({type:bt,selectors:[["preforms-form-row"]],features:[y],decls:1,vars:14,consts:[[3,"control","fields","rowLayout","alignControls"]],template:function(e,t){e&1&&x(0,"preforms-field-group",0),e&2&&(mr(t.field.style),R(Q(12,up,t.field.className)),Ne("column-gap",t.field.gap)("justify-content",t.field.position),c("control",t.control)("fields",t.field.fields)("rowLayout",!0)("alignControls",!0))},dependencies:[G,fe],encapsulation:2})),bt=M([D({component:"form-row"})],bt);var fp=n=>[n,"preforms-wrapper"],ht=class extends S{};h(ht,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(ht)))(t||ht)}})()),h(ht,"\u0275cmp",u({type:ht,selectors:[["preforms-wrapper"]],features:[y],decls:1,vars:6,consts:[[3,"control","fields"]],template:function(e,t){e&1&&x(0,"preforms-field-group",0),e&2&&(R(Q(4,fp,t.field.className)),c("control",t.control)("fields",t.field.fields))},dependencies:[G,fe],encapsulation:2})),ht=M([D({component:"wrapper"})],ht);var Gl=[bt,gt,ut,ft,pt,ht];var gp=["native"],li=class n extends S{native;lifetime=p(Ae);ngOnInit(){this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(()=>{!this.chosen.length&&this.native&&(this.native.nativeElement.value="")})}get chosen(){let r=this.control.value;return Array.isArray(r)?r:r?[r]:[]}choose(r){let e=Array.from(r??[]);this.control.setValue(this.field.multiple?e:e[0]??null),this.control.markAsDirty(),this.control.markAsTouched()}clear(){this.control.setValue(this.field.multiple?[]:null),this.control.markAsDirty()}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-file-base"]],viewQuery:function(e,t){if(e&1&&ve(gp,5),e&2){let o;J(o=W())&&(t.native=o.first)}},features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var mi=class n extends S{country=H("");national=H("");lifetime=p(Ae);composed;get countries(){let r=this.field.countries;return r?ho.filter(e=>r.includes(e.code)):ho}ngOnInit(){this.country.set(this.field.defaultCountry??this.field.countries?.[0]??"US"),this.read(this.control.value),this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(r=>{r!==this.composed&&this.read(r)})}pick(r){this.country.set(r),this.write()}type(r){this.national.set(r),this.write()}read(r){let{country:e,national:t}=il(r??"",this.country(),this.field.countries);this.country.set(e??this.country()),this.national.set(t),this.composed=void 0}write(){let r=ho.find(e=>e.code===this.country())?.dial??"";this.composed=ol(r,this.national()),this.control.setValue(this.composed),this.control.markAsDirty()}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-phone-base"]],features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var di=class n extends S{value=H(null);lifetime=p(Ae);get stars(){return Array.from({length:this.field.max??5},(r,e)=>e+1)}ngOnInit(){this.value.set(this.control.value),this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(r=>this.value.set(r))}pick(r){this.isReadonly||(this.control.setValue(this.control.value===r?null:r),this.control.markAsDirty())}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-rating-base"]],features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var ci=class n extends S{shown=H("");symbol={symbol:"",before:!0};lifetime=p(Ae);focused=!1;composed;ngOnInit(){this.symbol=ll(this.field.currency,this.field.locale),this.show(this.control.value),this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(r=>{r!==this.composed&&this.show(r),this.composed=void 0})}type(r){this.shown.set(r),this.composed=al(r,this.field.locale),this.control.setValue(this.composed),this.control.markAsDirty()}focus(){this.focused=!0,this.shown.set(Fa(this.control.value??"",this.field.locale))}blur(){this.focused=!1,this.control.errors?.money||this.show(this.control.value)}show(r){let e=r??"";this.shown.set(this.focused?Fa(e,this.field.locale):sl(e,this.field.currency,this.field.locale))}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-money-base"]],features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};var bp=["box"],pi=class n extends S{chars=H([]);boxes;lifetime=p(Ae);composed;ngOnInit(){this.read(this.control.value),this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(r=>{r!==this.composed&&this.read(r),this.composed=void 0})}type(r,e){let t=this.allowed(e.value);if(!t){this.set(r,""),e.value="";return}let o=this.fill(r,t);e.value=this.chars()[r],this.focus(o)}press(r,e){e.key==="Backspace"&&!this.chars()[r]&&r>0?(e.preventDefault(),this.set(r-1,""),this.focus(r-1)):(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.preventDefault(),this.focus(r+(e.key==="ArrowLeft"?-1:1)))}paste(r,e){if(e.preventDefault(),this.isReadonly)return;let t=this.allowed(e.clipboardData?.getData("text")??"");t&&this.focus(this.fill(t.length>=this.chars().length?0:r,t))}allowed(r){return r.replace(this.field.numeric?/\D/g:/[^0-9a-z]/gi,"")}fill(r,e){let t=[...this.chars()],o=r;for(let i of e){if(o>=t.length)break;t[o++]=i}return this.write(t),Math.min(o,t.length-1)}set(r,e){let t=[...this.chars()];t[r]=e,this.write(t)}focus(r){this.boxes.get(Math.max(0,Math.min(r,this.chars().length-1)))?.nativeElement.focus()}read(r){let e=this.field.length;this.chars.set(Array.from({length:e},(t,o)=>(r??"")[o]??""))}write(r){this.isReadonly||(this.chars.set(r),this.composed=r.join(""),this.control.setValue(this.composed),this.control.markAsDirty())}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-otp-base"]],viewQuery:function(e,t){if(e&1&&ve(bp,5),e&2){let o;J(o=W())&&(t.boxes=o)}},features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};function hp(n,r){if(n===r)return!0;if(n.includes("[*]")){let e=n.replace("[*]","");return r.startsWith(e+"[")}return!1}function Ul(n,r){for(let e=n;e;e=e.parent)if(e===r)return!0;return!1}var Fn=class Fn extends S{output=null;formService=p(Pe);ngOnInit(){this.calculate()}onInput(r){this.dependsOn(r.id)&&this.calculate()}dependsOn(r){if(this.field.for.some(m=>hp(m,r)))return!0;let e=this.formService.controlOf(r);if(e?this.field.for.some(m=>{let _=m.includes(".")?this.formService.controlAt(m):void 0;return!!_&&Ul(e,_)}):!1)return!0;let o=this.row(),i=o&&e;return!o||!i?!1:this.field.for.some(m=>{let _=m.includes("[")?null:o.group.get(m);return!!_&&Ul(i,_)})}row(){for(let r=this.control;r?.parent;r=r.parent)if(r.parent instanceof yl)return{group:r,index:r.parent.controls.indexOf(r)}}calculate(){if(this.field.disabled)return;let r=this.formService.values(),e=this.row(),t=e?.group.value;if(this.field.calculation)try{let o=this.field.calculation,i=typeof o=="function"?o(r,{row:t,index:e?.index}):ii(o,e?g(g({},r),t):r);this.control.setValue(i,{emitEvent:!1}),this.output!==i&&this.emit("change"),this.output=i}catch(o){console.error("Error evaluating output calculation",o),this.output=null}}static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(Fn)))(t||Fn)}})();static \u0275cmp=u({type:Fn,selectors:[["preforms-output-base"]],features:[y],decls:0,vars:0,template:function(e,t){},encapsulation:2})};M([xn({type:"input",field:"*"})],Fn.prototype,"onInput",1);var ui=Fn;var Ke=class extends S{};h(Ke,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ke)))(t||Ke)}})()),h(Ke,"\u0275cmp",u({type:Ke,selectors:[["preforms-caption"]],features:[y],decls:2,vars:3,consts:[[1,"preforms-description"]],template:function(e,t){e&1&&(N(0,"p",0),d(1),L()),e&2&&(R(t.field.className),s(),ne(" ",t.field.value," "))},styles:[".preforms-description[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));margin:.25rem 0 var(--preforms-gap, 1rem)}"]})),Ke=M([D({component:"caption"})],Ke);var yp=n=>[n,"preforms-divider"];function vp(n,r){if(n&1&&(N(0,"span",1),d(1),L()),n&2){let e=f();s(),ne(" ",e.field.label," ")}}var yt=class extends S{};h(yt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(yt)))(t||yt)}})()),h(yt,"\u0275cmp",u({type:yt,selectors:[["preforms-divider"]],features:[y],decls:2,vars:7,consts:[["role","separator"],[1,"preforms-divider-label"]],template:function(e,t){e&1&&(N(0,"div",0),E(1,vp,2,1,"span",1),L()),e&2&&(R(Q(5,yp,t.field.className)),Ne("gap",t.field.label?"0.75rem":""),s(),F(t.field.label?1:-1))},styles:['.preforms-divider[_ngcontent-%COMP%]{display:flex;align-items:center;width:100%}.preforms-divider[_ngcontent-%COMP%]:before, .preforms-divider[_ngcontent-%COMP%]:after{content:"";flex:1;height:1px;background:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent))}.preforms-divider[_ngcontent-%COMP%]   .preforms-divider-label[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));white-space:nowrap}']})),yt=M([D({component:"divider"})],yt);var vt=class extends S{};h(vt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(vt)))(t||vt)}})()),h(vt,"\u0275cmp",u({type:vt,selectors:[["preforms-form-image"]],features:[y],decls:2,vars:6,consts:[[1,"preforms-image"],["loading","lazy",3,"src","alt"]],template:function(e,t){e&1&&(N(0,"div",0),Xt(1,"img",1),L()),e&2&&(R(t.field.className),s(),Re("src",t.field.src||t.control.value,sr)("alt",t.field.alt||""),T("width",t.field.width||null)("height",t.field.height||null))},styles:[".preforms-image[_ngcontent-%COMP%]{margin:.5rem 0 var(--preforms-gap, 1rem)}.preforms-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{max-width:100%;height:auto;display:block;border-radius:var(--preforms-radius, .5rem)}"]})),vt=M([D({component:"form-image"})],vt);var fi=class n{name;title;interactive=!1;command;commandFor;static \u0275fac=function(e){return new(e||n)};static \u0275dir=q({type:n,inputs:{name:"name",title:"title",interactive:"interactive",command:"command",commandFor:"commandFor"}})};function _p(n,r){n&1&&De(0)}function Cp(n,r){if(n&1){let e=Y();a(0,"span",1),C("click",function(){V(e);let o=f().$implicit,i=f(2);return j(i.activate(o))}),xe(1,_p,1,0,"ng-container",2),l()}if(n&2){let e=f().$implicit,t=f(2);s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}function xp(n,r){if(n&1&&E(0,Cp,2,2,"span",0),n&2){let e=r.$implicit,t=f(2);F(t.isVisible(e)?0:-1)}}function wp(n,r){if(n&1&&O(0,xp,1,1,null,null,we),n&2){let e=f();A(e.list)}}var Ir=class n{side;field;control;list=[];lastIcons;lastSide;view=p(wn,{optional:!0});injector=p(Xe);inputs=new WeakMap;fallbackControl=new zn(null);ngDoCheck(){let r=this.field?.icons;(r!==this.lastIcons||this.side!==this.lastSide)&&(this.lastIcons=r,this.lastSide=this.side,this.list=(r??[]).filter(e=>(!e.slot||e.slot==="control")&&e.side===this.side))}isInteractive(r){return!!(r.expressions||r.action||r.emit||r.command)}isVisible(r){if(!r.visible)return!0;try{return!!Pa(this.field,r,this.ctrl,r.visible)}catch{return!1}}inputsFor(r){let e=this.inputs.get(r);return e||(e={name:r.name,title:r.title,interactive:this.isInteractive(r),command:r.command,commandFor:r.commandfor},this.inputs.set(r,e)),e}activate(r){if(!this.isInteractive(r))return;let e=this.injector.get(Pe),t=this.field,o=this.ctrl.value;if(r.emit){e.emitFieldEvent(r.emit,t,o);return}r.action&&this.injector.get(ai).execute(r.action,{field:t,control:this.ctrl,icon:r});for(let i of r.expressions??[])try{Pa(t,r,this.ctrl,i)}catch(m){console.error("Safe expression error:",m)}this.ctrl.value!==o&&e.emitFieldEvent("change",t,this.ctrl)}get ctrl(){return this.control??this.fallbackControl}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-control-icons"]],inputs:{side:"side",field:"field",control:"control"},decls:1,vars:1,consts:[[1,"preforms-icon-host"],[1,"preforms-icon-host",3,"click"],[4,"ngComponentOutlet","ngComponentOutletInputs"]],template:function(e,t){e&1&&E(0,wp,2,0),e&2&&F(t.view?0:-1)},dependencies:[mo],styles:["preforms-control-icons[_ngcontent-%COMP%], .preforms-icon-host[_ngcontent-%COMP%]{display:contents}"]})};var Ep=["preformsIconSlot",""],Fp=["*"];function kp(n,r){n&1&&De(0)}function Mp(n,r){if(n&1&&(a(0,"span",0),xe(1,kp,1,0,"ng-container",2),l()),n&2){let e=r.$implicit,t=f();s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}function Tp(n,r){n&1&&De(0)}function Ip(n,r){if(n&1&&(a(0,"span",1),xe(1,Tp,1,0,"ng-container",2),l()),n&2){let e=r.$implicit,t=f();s(),c("ngComponentOutlet",t.view)("ngComponentOutletInputs",t.inputsFor(e))}}var _t=class n{slot;field;left=[];right=[];lastIcons;lastSlot;view=p(wn,{optional:!0});inputs=new WeakMap;ngDoCheck(){let r=this.field?.icons;if(r===this.lastIcons&&this.slot===this.lastSlot)return;this.lastIcons=r,this.lastSlot=this.slot;let e=this.view?(r??[]).filter(t=>t.slot===this.slot):[];this.left=e.filter(t=>t.side==="left"),this.right=e.filter(t=>t.side==="right")}inputsFor(r){let e=this.inputs.get(r);return e||(e={name:r.name,title:r.title,interactive:!1},this.inputs.set(r,e)),e}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["","preformsIconSlot",""]],inputs:{slot:[0,"preformsIconSlot","slot"],field:"field"},attrs:Ep,ngContentSelectors:Fp,decls:5,vars:0,consts:[[1,"preforms-icon-slot-host","preforms-icon-slot-left"],[1,"preforms-icon-slot-host","preforms-icon-slot-right"],[4,"ngComponentOutlet","ngComponentOutletInputs"]],template:function(e,t){e&1&&(Ce(),O(0,Mp,2,2,"span",0,we),ge(2),O(3,Ip,2,2,"span",1,we)),e&2&&(A(t.left),s(3),A(t.right))},dependencies:[mo],styles:[".preforms-icon-slot-host[_ngcontent-%COMP%]{display:inline-block}.preforms-icon-slot-left[_ngcontent-%COMP%]{margin-inline-end:var(--preforms-icon-gap, .35em)}.preforms-icon-slot-right[_ngcontent-%COMP%]{margin-inline-start:var(--preforms-icon-gap, .35em)}"]})};var Sp=n=>["preforms-link",n],Ct=class extends S{};h(Ct,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ct)))(t||Ct)}})()),h(Ct,"\u0275cmp",u({type:Ct,selectors:[["preforms-link"]],features:[y],decls:4,vars:14,consts:[[3,"href"],["side","left",3,"field","control"],["side","right",3,"field","control"]],template:function(e,t){e&1&&(a(0,"a",0),x(1,"preforms-control-icons",1),d(2),x(3,"preforms-control-icons",2),l()),e&2&&(mr(t.field.style),R(Q(12,Sp,t.field.className)),c("href",t.field.href,sr),T("target",t.field.target)("rel",t.field.rel),s(),c("field",t.field)("control",t.control),s(),ne(" ",t.field.label," "),s(),c("field",t.field)("control",t.control))},dependencies:[Ir],encapsulation:2})),Ct=M([D({component:"link"})],Ct);function Dp(n,r){if(n&1&&(N(0,"li"),d(1),L()),n&2){let e=r.$implicit;s(),v(e)}}var xt=class extends S{};h(xt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(xt)))(t||xt)}})()),h(xt,"\u0275cmp",u({type:xt,selectors:[["preforms-list"]],features:[y],decls:3,vars:0,consts:[[1,"preforms-form-list"]],template:function(e,t){e&1&&(N(0,"ul",0),O(1,Dp,2,1,"li",null,se),L()),e&2&&(s(),A(t.field.options))},styles:[".preforms-form-list[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));margin:.25rem 0 var(--preforms-gap, 1rem)}"]})),xt=M([D({component:"list"})],xt);var wt=class extends S{};h(wt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(wt)))(t||wt)}})()),h(wt,"\u0275cmp",u({type:wt,selectors:[["preforms-spacer"]],features:[y],decls:1,vars:0,consts:[[1,"preforms-spacer"]],template:function(e,t){e&1&&Xt(0,"div",0)},styles:[".preforms-spacer[_ngcontent-%COMP%]{height:var(--preforms-gap, 1rem)}"],changeDetection:0})),wt=M([D({component:"spacer"})],wt);function Pp(n,r){if(n&1&&(N(0,"h1"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function Op(n,r){if(n&1&&(N(0,"h2"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function Ap(n,r){if(n&1&&(N(0,"h3"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function Rp(n,r){if(n&1&&(N(0,"h4"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function Np(n,r){if(n&1&&(N(0,"h5"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function Lp(n,r){if(n&1&&(N(0,"h6"),d(1),L()),n&2){let e=f();R(e.field.className),s(),v(e.field.value)}}function $p(n,r){if(n&1&&(N(0,"span"),d(1),L()),n&2){let e=f();s(),v(e.field.value)}}var Et=class extends S{TitleLevel=vn};h(Et,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Et)))(t||Et)}})()),h(Et,"\u0275cmp",u({type:Et,selectors:[["preforms-title"]],features:[y],decls:7,vars:1,consts:[[3,"class"]],template:function(e,t){if(e&1&&E(0,Pp,2,3,"h1",0)(1,Op,2,3,"h2",0)(2,Ap,2,3,"h3",0)(3,Rp,2,3,"h4",0)(4,Np,2,3,"h5",0)(5,Lp,2,3,"h6",0)(6,$p,2,1,"span"),e&2){let o;F((o=t.field.level)===t.TitleLevel.H1?0:o===t.TitleLevel.H2?1:o===t.TitleLevel.H3?2:o===t.TitleLevel.H4?3:o===t.TitleLevel.H5?4:o===t.TitleLevel.H6?5:6)}},encapsulation:2})),Et=M([D({component:"title"})],Et);var gi=[xt,vt,Et,wt,yt,Ke,Ct];function ql(){return[Gl,gi,Pe,xo,wo,Ml,{provide:ln,useFactory:n=>n??new ln,deps:[[new Ts,new Is,ln]]}]}var Bp=["label","placeholder","description","hint","patternMessage","title"],Jl=new WeakMap;function Aa(n){let r=Object.assign(Object.create(Object.getPrototypeOf(n)),n);return Jl.set(r,n),r}function Hn(n,r,e,t,o,i){if(typeof i!="string"||!i)return i;let m=e.key??e.id;return n(`${m}.${o}`,i,{scope:r,field:e,prop:t})??i}function Wl(n,r,e,t,o){for(let m of Bp)m in r&&(n[m]=Hn(e,t,o,m,m,r[m]));o.kind==="decorative"&&"value"in r&&(n.value=Hn(e,t,o,"value","value",r.value));let i=r.options;Array.isArray(i)&&Array.isArray(n.options)&&i.forEach((m,_)=>{let $=n.options[_];if(typeof m=="string")n.options[_]=Hn(e,t,o,"option",`option.${m}`,m);else if(m&&typeof m=="object"&&$&&typeof $=="object"){let te=m,me=Hn(e,t,o,"option",`option.${String(te.value??te.label)}`,te.label);$.label=me,Array.isArray(te.options)&&Array.isArray($.options)&&te.options.forEach((ir,yr)=>{$.options[yr].label=Hn(e,t,o,"option",`option.${String(ir.value??ir.label)}`,ir.label)})}})}function Yl(n,r,e){let t=Aa(n),o=n;return Array.isArray(o.options)&&(t.options=o.options.map(i=>{if(!i||typeof i!="object")return i;let m=Aa(i);return Array.isArray(m.options)&&(m.options=m.options.map(_=>Aa(_))),m})),Array.isArray(o.fields)&&(t.fields=o.fields.map(i=>Yl(i,r,e))),Wl(t,o,r,e,n),t}function Ql(n,r,e){return n.map(t=>Yl(t,r,e))}function Ra(n,r,e){for(let t of n){let o=Jl.get(t);if(!o)continue;Wl(t,o,r,e,t);let i=t.fields;Array.isArray(i)&&Ra(i,r,e)}}function zp(n,r){if(n&1){let e=Y();a(0,"div",2),C("click",function(o){V(e);let i=f();return j(i.onEmbeddedClick(o))}),x(1,"preforms-field-group",3),l()}if(n&2){let e=f();R(e.className()),c("id",e.id())("formGroup",e.form),T("aria-label",e.formSchema().title||null),s(),c("fields",e.fields)("control",e.form)}}function Vp(n,r){if(n&1){let e=Y();a(0,"form",4),C("reset",function(o){V(e);let i=f();return j(i.onReset(o))})("ngSubmit",function(o){V(e);let i=f();return j(i.onSubmit(o))}),x(1,"preforms-field-group",3),l()}if(n&2){let e=f();R(e.className()),c("id",e.id())("formGroup",e.form),T("aria-label",e.formSchema().title||null)("action",e.formSchema().action||null,sr)("method",e.methodAttribute)("target",e.formSchema().target||null)("enctype",e.formSchema().enctype||null)("autocomplete",e.formSchema().autocomplete||null)("name",e.formSchema().name||null)("rel",e.formSchema().rel||null),s(),c("fields",e.fields)("control",e.form)}}function Na(n){return n.some(r=>r.component==="error-summary"||Na(r.fields??[]))}var Sr=class Sr extends si{initialValue;lastValueInput;lastDisabled=!1;ready=!1;builtFrom=[];reportedIssues=new Set;loader=p(En);parentForm=p(Sr,{skipSelf:!0,optional:!0});embeddedByControl=H(!1);disabledByControl=H(void 0);window=p(ke).defaultView;onBeforeUnload=r=>{r.preventDefault(),r.returnValue=""};formId=Ee(`preforms-${crypto.randomUUID()}`);className=Ee("");embedded=Ee(!1,{transform:Z});errorSummary=Ee(!1,{transform:Z});errorTiming=Ee("touched");disableSubmitWhilePending=Ee(!1,{transform:Z});focusFirstInvalid=Ee(!1,{transform:Z});warnOnUnload=Ee(!1,{transform:Z});disabled=Ee(!1,{transform:Z});readonly=Ee(!1,{transform:Z});debug=Ee(void 0,{transform:r=>r===void 0?void 0:Z(r)});trusted=Ee(!0,{transform:Z});errorSummaryTitle=Ee("There is a problem");validate=Ee(!0,{transform:Z});inputFields=Ee(void 0,{alias:"fields"});schema=Ee(void 0);value=Ee(void 0);valueChange=Bn();submitted=Bn();submittedData=Bn();fieldChange=Bn();formSchema=je(()=>{let r=this.schema(),e=r?jn(r):{fields:jn(this.inputFields()??[])};if(this.trusted())return e;let t=this.formService.effectivePolicy??wl,o=m=>console.error(m),i=Fl(e.fields??[],o);return k(g({},e),{fields:El(i,t,o)})});id=je(()=>this.formSchema().id||this.formId());isEmbedded=je(()=>this.embedded()||this.embeddedByControl());isDisabled=je(()=>this.disabledByControl()??this.disabled());get form(){return this.formService.form}get fields(){return this.formService.fields}get dirty(){return this.form.dirty}get isInvalid(){return this.form.invalid}tick=H(0);read(r,e){return je(()=>(this.tick(),this.formService.form?r(this.formService.form):e))}state={value:this.read(()=>this.formService.values(),{}),valid:this.read(r=>r.valid,!0),dirty:this.read(r=>r.dirty,!1),touched:this.read(r=>r.touched,!1),pending:this.read(r=>r.pending,!1),errors:this.read(()=>this.formService.errors(),[])};get traces(){return this.formService.traces.asReadonly()}formService=p(Pe);destroy=p(Ae);statusSub;pristineSub;valueSub;applying=!1;stateSub;translation=p(Al,{optional:!0});changeDetector=p(He);constructor(){super(),lt(()=>this.applySettings()),lt(()=>{let r=[this.formSchema(),this.errorSummary(),this.errorSummaryTitle()];dr(()=>{this.ready&&r.some((e,t)=>e!==this.builtFrom[t])&&this.init()})}),lt(()=>{this.value(),dr(()=>this.takeValueInput())}),lt(()=>{let r=this.isDisabled();dr(()=>{!this.ready||r===this.lastDisabled||(this.lastDisabled=r,this.formService.setFormDisabled(r))})}),lt(()=>{this.warnOnUnload(),dr(()=>this.ready&&this.syncUnloadGuard())}),this.destroy.onDestroy(()=>this.window?.removeEventListener("beforeunload",this.onBeforeUnload)),lt(()=>{this.translation?.language?.(),dr(()=>{!this.ready||!this.translation||(Ra(this.formService.fields,this.translation.translate,this.formSchema().id),this.tick.update(r=>r+1),this.changeDetector.markForCheck())})})}applySettings(){let r=this.errorTiming(),e=this.disableSubmitWhilePending(),t=this.readonly(),o=this.debug(),i=!this.trusted();dr(()=>{this.formService.untrusted=i,this.formService.errorTiming.set(r),this.formService.holdSubmit.set(e),this.formService.readOnly.set(t),this.formService.setDebug(o)})}takeValueInput(){let r=this.value();r!==this.lastValueInput&&(this.lastValueInput=r,this.writeValue(r))}writeValue(r){this.initialValue=r,r&&this.formService.form&&!Ia(r,this.formService.values())&&this.applyInitialValue(r)}embedInControl(){this.embeddedByControl.set(!0)}writeControlValue(r){this.writeValue(r)}setControlDisabled(r){this.disabledByControl.set(r)}syncUnloadGuard(){this.warnOnUnload()&&this.form.dirty?this.window?.addEventListener("beforeunload",this.onBeforeUnload):this.window?.removeEventListener("beforeunload",this.onBeforeUnload)}setErrors(r){let e=this.formService.setServerErrors(r);return e.length<Object.keys(r).length&&(this.showSummary(),this.focusFirstError(),this.tick.update(t=>t+1)),e}clearErrors(){this.formService.clearServerErrors(),this.summary().length&&this.summary.set(this.formService.errors())}touchAll(){this.formService.touchAll(),this.tick.update(r=>r+1)}fieldState(r){return this.formService.fieldState(r)}summary=this.formService.summary;onEmbeddedClick(r){let e=r.target instanceof Element?r.target.closest("button"):null;!e||e.formMethod==="dialog"||(e.type==="submit"?(r.preventDefault(),this.formService.submitted.set(!0),this.touchAll()):e.type==="reset"&&this.onReset(r))}get methodAttribute(){let r=this.formSchema().method;return r==="get"||r==="post"||r==="dialog"?r:null}keepDialogOpen(r){this.formSchema().method==="dialog"&&r instanceof Event&&r.preventDefault()}onReset(r){r?.preventDefault(),this.formService.reset(),this.formService.submitted.set(!1),this.summary.set([]),this.__eventService.emitFormEvent("reset",{type:"reset"})}onSubmit(r){let e=r&&"submitter"in r?r.submitter:null,t=e instanceof HTMLButtonElement&&e.formNoValidate,o=t||!!r&&"skipValidation"in r&&!!r.skipValidation;if(this.formService.submitBlocked()){this.keepDialogOpen(r);return}if(!o&&(this.formService.submitted.set(!0),this.formService.touchAll(),this.form.updateValueAndValidity(),this.isInvalid)){this.keepDialogOpen(r),this.showSummary(),this.focusFirstError();return}this.summary.set([]);let i=this.formService.getMetadata(r),m=k(g({},i),{action:i.action??this.formSchema().action??null,method:i.method??this.formSchema().method??null,enctype:i.enctype??this.formSchema().enctype??null,target:i.target??this.formSchema().target??null});i.method==="dialog"&&e instanceof HTMLButtonElement&&e.closest("dialog")?.close(e.value),!(t&&m.method==="dialog")&&(this.formService.markSaved(),this.submitted.emit(g(g({},this.formService.getEventPayload(m)),o?{validated:!1}:{})),this.submittedData.emit(this.formService.values(m.buttonData)),this.__eventService.emitFormEvent("submit",{type:"submit"}))}onFieldChange(r){this.fieldChange.emit(r)}focusFirstError(){if(!this.focusFirstInvalid()||Na(this.formService.fields))return;let r=this.formService.errors()[0];r&&this.formService.update(r.id,{focused:!0})}showSummary(){this.summary.set(this.formService.errors()),this.formService.summaryFocus.update(r=>r+1)}ngOnInit(){this.ready=!0,this.applySettings(),this.takeValueInput(),this.init()}applyInitialValue(r){this.applying=!0;try{this.formService.setInitialValue(r)}finally{this.applying=!1}}init(){let r=this.formSchema(),e=this.errorSummary(),t=this.errorSummaryTitle();this.builtFrom=[r,e,t],this.validate()&&this.parentForm;let o=r.fields;e&&!Na(o)&&(o=[new Qo({title:t}),...o]),this.translation&&(o=Ql(o,this.translation.translate,r.id)),this.formService.init(o),this.formService.setFormTriggers(r.triggers),this.statusSub?.unsubscribe(),this.summary.set([]),this.statusSub=this.form.statusChanges.pipe(Le(this.destroy)).subscribe(()=>{this.summary().length&&this.summary.set(this.formService.errors())}),this.pristineSub?.unsubscribe();let i=this.form.pristine;this.pristineSub=this.form.events.pipe($e(m=>m instanceof ul),Le(this.destroy)).subscribe(()=>{if(this.form.pristine!==i){i=this.form.pristine;let m=i?"becomePristine":"becomeDirty";this.__eventService.emitFormEvent(m,{type:m})}this.syncUnloadGuard()}),this.stateSub?.unsubscribe(),this.stateSub=this.form.events.pipe(Le(this.destroy)).subscribe(()=>this.tick.update(m=>m+1)),this.lastDisabled=this.isDisabled(),this.lastDisabled&&this.formService.setFormDisabled(!0),this.valueSub?.unsubscribe(),this.valueSub=this.form.valueChanges.pipe(Le(this.destroy)).subscribe(()=>{this.applying||this.valueChange.emit(this.formService.values())}),this.initialValue&&this.applyInitialValue(this.initialValue),this.tick.update(m=>m+1),this.syncUnloadGuard()}static \u0275fac=function(e){return new(e||Sr)};static \u0275cmp=u({type:Sr,selectors:[["preforms"]],inputs:{formId:[1,"formId"],className:[1,"className"],embedded:[1,"embedded"],errorSummary:[1,"errorSummary"],errorTiming:[1,"errorTiming"],disableSubmitWhilePending:[1,"disableSubmitWhilePending"],focusFirstInvalid:[1,"focusFirstInvalid"],warnOnUnload:[1,"warnOnUnload"],disabled:[1,"disabled"],readonly:[1,"readonly"],debug:[1,"debug"],trusted:[1,"trusted"],errorSummaryTitle:[1,"errorSummaryTitle"],validate:[1,"validate"],inputFields:[1,"fields","inputFields"],schema:[1,"schema"],value:[1,"value"]},outputs:{valueChange:"valueChange",submitted:"submitted",submittedData:"submittedData",fieldChange:"fieldChange"},exportAs:["preforms"],features:[B([ql()]),y],decls:2,vars:1,consts:[["role","group",3,"id","formGroup","class"],[3,"id","formGroup","class"],["role","group",3,"click","id","formGroup"],[3,"fields","control"],[3,"reset","ngSubmit","id","formGroup"]],template:function(e,t){e&1&&E(0,zp,2,7,"div",0)(1,Vp,2,14,"form",1),e&2&&F(t.isEmbedded()?0:1)},dependencies:[G,fl,_o,Co,fe],encapsulation:2,changeDetection:0})};M([Cn("request:reset")],Sr.prototype,"onReset",1),M([Cn("request:submit")],Sr.prototype,"onSubmit",1),M([xn({field:"*",type:"change"})],Sr.prototype,"onFieldChange",1);var U=Sr;function Zl(n){return{provide:Zo,useValue:n}}function Xl(n){return{provide:kl,useClass:n,multi:!0}}var jp=(n,r)=>r.id;function Hp(n,r){if(n&1){let e=Y();N(0,"li")(1,"a",2),so("click",function(o){let i=V(e).$implicit,m=f();return j(m.focusField(o,i.id))}),d(2),L()()}if(n&2){let e=r.$implicit;s(),Re("href","#"+e.id,sr),s(),ne(" ",e.message," ")}}var Gp=0,bi=class n{errors=[];title="There is a problem";titleId=`preforms-error-summary-title-${Gp++}`;host=p(ie).nativeElement;service=p(Pe,{optional:!0});constructor(){Lr(()=>this.focus()),lt(()=>{this.service?.summaryFocus(),dr(()=>this.focus())})}focus(){this.host.focus()}focusField(r,e){r.preventDefault(),this.service?.update(e,{focused:!0})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-error-summary-panel"]],hostAttrs:["role","alert","tabindex","-1",1,"preforms-error-summary"],hostVars:1,hostBindings:function(e,t){e&2&&T("aria-labelledby",t.titleId)},inputs:{errors:"errors",title:"title"},decls:5,vars:2,consts:[[1,"preforms-error-summary-title",3,"id"],[1,"preforms-error-summary-list"],[3,"click","href"]],template:function(e,t){e&1&&(N(0,"h2",0),d(1),L(),N(2,"ul",1),O(3,Hp,3,2,"li",null,jp),L()),e&2&&(Re("id",t.titleId),s(),v(t.title),s(2),A(t.errors))},styles:["[_nghost-%COMP%]{display:block;margin-bottom:1rem;padding:.75rem 1rem;border:2px solid var(--preforms-danger, #dc2626);border-radius:var(--preforms-radius, .5rem)}[_nghost-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px}h2[_ngcontent-%COMP%]{margin:0 0 .5rem;font-size:1.1em}ul[_ngcontent-%COMP%]{margin:0;padding-inline-start:1.25rem}a[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"],changeDetection:0})};var em=n=>n.trim().toLowerCase(),hi=class n{options=H([]);set optionList(r){this.options.set(r??[])}value=H(null);typed=H(null);disabled=H(!1);text=je(()=>{let r=this.typed();if(r!==null)return r;let e=this.value(),t=this.options().find(o=>o.value===e);return t?t.label:e==null?"":String(e)});onChange=()=>{};onTouched=()=>{};onInput(r){let e=em(r),t=this.options(),o=t.find(m=>em(String(m.label))===e)??t.find(m=>String(m.value)===r.trim()),i=o?o.value:r;this.typed.set(r),this.value.set(i),this.onChange(i)}writeValue(r){this.typed.set(null),this.value.set(r)}registerOnChange(r){this.onChange=r}registerOnTouched(r){this.onTouched=r}setDisabledState(r){this.disabled.set(r)}static \u0275fac=function(e){return new(e||n)};static \u0275dir=q({type:n,selectors:[["input","preformsOptionLabels",""]],hostVars:2,hostBindings:function(e,t){e&1&&C("input",function(i){return t.onInput(i.target.value)})("blur",function(){return t.onTouched()}),e&2&&Re("value",t.text())("disabled",t.disabled())},inputs:{optionList:[0,"preformsOptionLabels","optionList"]},features:[B([{provide:cl,useExisting:ha(()=>n),multi:!0}])]})};var Up=["*"],qp=n=>["preforms-form-field",n];function Jp(n,r){if(n&1&&(a(0,"label",0),d(1),l()),n&2){let e=f();c("for",e.field.id)("field",e.field),s(),v(e.field.label)}}function Wp(n,r){if(n&1&&(a(0,"small",1),d(1),l()),n&2){let e=f();c("id",e.descriptionId)("field",e.field),s(),v(e.field.description)}}function Yp(n,r){if(n&1&&(a(0,"small",5),d(1),l()),n&2){let e=f();c("id",e.hintId)("field",e.field),s(),v(e.field.hint)}}function Qp(n,r){if(n&1&&(a(0,"small",7),d(1),l()),n&2){let e=f();c("id",e.errorId),s(),ne(" ",e.error," ")}}function Kp(n,r){if(n&1&&(a(0,"small",8),d(1),l()),n&2){let e=f();s(),v(e.checkingText)}}var Zp="Checking\u2026",ye=class n{field;control;error;forms=p(Pe,{optional:!0});get busy(){return this.forms?.isBusy(this.field.id)??!1}get checking(){return this.forms?.isValidating(this.field.id)??!1}get hasControlIcons(){return!!this.field.icons?.some(r=>!r.slot||r.slot==="control")}checkingText=Zp;get descriptionId(){return`${this.field.id}-description`}get hintId(){return`${this.field.id}-hint`}get errorId(){return`${this.field.id}-error`}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-form-field"]],inputs:{field:"field",control:"control",error:"error"},ngContentSelectors:Up,decls:11,vars:14,consts:[["preformsIconSlot","label",1,"preforms-form-field-label",3,"for","field"],["preformsIconSlot","description",1,"preforms-field-description",3,"id","field"],[1,"preforms-form-field-row"],["side","left",3,"field","control"],["side","right",3,"field","control"],["preformsIconSlot","hint",1,"preforms-field-hint",3,"id","field"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(Ce(),a(0,"div"),E(1,Jp,2,3,"label",0),E(2,Wp,2,3,"small",1),a(3,"div",2),x(4,"preforms-control-icons",3),ge(5),x(6,"preforms-control-icons",4),l(),E(7,Yp,2,3,"small",5),a(8,"span",6),E(9,Qp,2,2,"small",7)(10,Kp,2,1,"small",8),l()()),e&2&&(R(Q(12,qp,t.field.className)),s(),F(t.field.label?1:-1),s(),F(t.field.description?2:-1),s(),ee("preforms-form-field-row-icons",t.hasControlIcons),s(),c("field",t.field)("control",t.control),s(2),c("field",t.field)("control",t.control),s(),F(t.field.hint?7:-1),s(2),F(t.error?9:t.checking?10:-1))},dependencies:[Ir,_t],styles:[".preforms-form-field[_ngcontent-%COMP%]{margin-bottom:var(--preforms-gap, 1rem)}.preforms-form-field-row-icons[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.35rem}.preforms-form-field-row-icons[_ngcontent-%COMP%] > preforms-control-icons[_ngcontent-%COMP%]{display:flex;flex:none;gap:.35rem}.preforms-form-field-label[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-description[_ngcontent-%COMP%], .preforms-field-checking[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-form-field-label[_ngcontent-%COMP%], .preforms-field-checking[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})},tm=new Set,Ft=class n{wrapper=p(ye,{optional:!0});ngOnInit(){let r=this.wrapper?.field;if(!r||!Gs()||r.hidden||tm.has(r.id))return;let e=r.aria??{};r.label||r.placeholder||e["aria-label"]||e["aria-labelledby"]||(tm.add(r.id),console.warn(`[preforms] Field "${r.name||r.key||r.id}" has no accessible name: it renders an input with no label, placeholder or aria-label. Set \`label\`, or \`aria: { "aria-label": "..." }\`.`))}get invalid(){let r=this.wrapper?.field.aria;return r&&"aria-invalid"in r?r["aria-invalid"]||null:this.wrapper?.error?"true":null}get busy(){return this.wrapper?.busy?"true":null}get describedBy(){let r=this.wrapper;if(!r)return null;let e=[r.field.aria?.["aria-describedby"],r.field.description?r.descriptionId:void 0,r.field.hint?r.hintId:void 0,r.error?r.errorId:void 0].filter(Boolean);return e.length?e.join(" "):null}static \u0275fac=function(e){return new(e||n)};static \u0275dir=q({type:n,selectors:[["input","formControl",""],["select","formControl",""],["textarea","formControl",""]],hostVars:3,hostBindings:function(e,t){e&2&&T("aria-invalid",t.invalid)("aria-describedby",t.describedBy)("aria-busy",t.busy)}})};function Xp(n,r){if(n&1&&x(0,"option",3),n&2){let e=r.$implicit;c("value",e.label)}}function eu(n,r){if(n&1&&(a(0,"datalist",2),O(1,Xp,1,1,"option",3,se),l()),n&2){let e=f();c("id",e.listName),s(),A(e.flatOptions)}}var kt=class extends S{get flatOptions(){return kr(this.field.options)}get listName(){return this.field.options?`${this.field.id}-list`:void 0}};h(kt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(kt)))(t||kt)}})()),h(kt,"\u0275cmp",u({type:kt,selectors:[["preforms-autocomplete"]],features:[y],decls:3,vars:16,consts:[[3,"field","control","error"],[1,"preforms-input",3,"preformsFocused","id","type","name","preformsAria","formControl","preformsOptionLabels"],[1,"preforms-datalist",3,"id"],[1,"preforms-datalist-option",3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),x(1,"input",1),E(2,eu,3,1,"datalist",2),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("type",t.field.type||"text")("name",t.field.name)("preformsAria",t.field.aria)("formControl",t.control)("preformsOptionLabels",t.flatOptions),T("list",t.listName)("multiple",t.field.multiple?"":null)("spellcheck",t.field.spellcheck)("placeholder",t.field.placeholder)("autocomplete",t.field.autocomplete),s(),F(t.field.options?2:-1))},dependencies:[ye,Ft,G,an,sn,ur,Be,ze,Qe,le,hi],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),kt=M([D({component:"autocomplete"})],kt);var tu=n=>["preforms-button",n],Mt=class extends S{forms=p(Pe,{optional:!0})};h(Mt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Mt)))(t||Mt)}})()),h(Mt,"\u0275cmp",u({type:Mt,selectors:[["preforms-button"]],features:[y],decls:4,vars:20,consts:[[3,"preformsFocused","type","value","disabled"],["side","left",3,"field","control"],["side","right",3,"field","control"]],template:function(e,t){e&1&&(a(0,"button",0),x(1,"preforms-control-icons",1),d(2),x(3,"preforms-control-icons",2),l()),e&2&&(mr(t.field.style),R(Q(18,tu,t.field.className)),c("preformsFocused",t.field)("type",t.field.type)("value",t.field.value)("disabled",t.field.disabled||t.field.type==="submit"&&(t.forms==null?null:t.forms.submitBlocked())),T("name",t.field.name)("command",t.field.command)("commandfor",t.field.commandfor)("formaction",t.field.formaction,sr)("formmethod",t.field.formmethod),s(),c("field",t.field)("control",t.control),s(),ne(" ",t.field.label," "),s(),c("field",t.field)("control",t.control))},dependencies:[G,Ir,le],styles:[".preforms-button[_ngcontent-%COMP%]{padding:var(--preforms-control-pad, .5rem) calc(var(--preforms-control-pad, .5rem) * 2);border:1px solid var(--preforms-accent, AccentColor);border-radius:var(--preforms-radius, .5rem);background:var(--preforms-accent, AccentColor);color:var(--preforms-on-accent, AccentColorText);font:inherit;cursor:pointer}.preforms-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px}.preforms-button[_ngcontent-%COMP%]:disabled{opacity:.5;cursor:not-allowed}"]})),Mt=M([D({component:"button"})],Mt);var ru=n=>["preforms-choice",n];function nu(n,r){if(n&1){let e=Y();a(0,"label")(1,"input",7),C("change",function(o){V(e);let i=f();return j(i.update(o.target))}),l(),a(2,"span",8),d(3),l(),a(4,"span",9),d(5),l()()}if(n&2){let e=r.$implicit,t=r.$index,o=f();R(Q(9,ru,o.field.className)),s(),c("preformsFocused",t===0?o.field:null)("value",e.value)("checked",o.isSelected(e.value)),T("aria-invalid",o.error?"true":null)("aria-describedby",o.describedBy),s(2),v(e.label),s(2),v(e.description)}}function ou(n,r){if(n&1&&(a(0,"small",3),d(1),l()),n&2){let e=f();c("id",e.hintId),s(),v(e.field.hint)}}function iu(n,r){if(n&1&&(a(0,"small",5),d(1),l()),n&2){let e=f();c("id",e.errorId),s(),v(e.error)}}function au(n,r){if(n&1&&(a(0,"small",6),d(1),l()),n&2){let e=f();s(),v(e.checkingText)}}var Tt=class extends S{ngOnInit(){this.field.value&&this.field.value.forEach(r=>this.control.push(new zn(r)))}update(r){r.checked?this.control.push(new zn(r.value)):this.control.removeAt(this.control.value.indexOf(r.value))}isSelected(r){return this.control.value.includes(r)}};h(Tt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Tt)))(t||Tt)}})()),h(Tt,"\u0275cmp",u({type:Tt,selectors:[["preforms-checkbox-group"]],features:[y],decls:9,vars:5,consts:[[1,"preforms-checkbox-group","preforms-choice-group"],["preformsIconSlot","label",1,"preforms-checkbox-group-header",3,"field"],[3,"class"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"],["type","checkbox",3,"change","preformsFocused","value","checked"],[1,"preforms-checkbox-label"],[1,"preforms-checkbox-description"]],template:function(e,t){e&1&&(a(0,"fieldset",0)(1,"legend",1),d(2),l(),O(3,nu,6,11,"label",2,se),E(5,ou,2,2,"small",3),a(6,"span",4),E(7,iu,2,2,"small",5)(8,au,2,1,"small",6),l()()),e&2&&(T("aria-busy",t.busy||null),s(),c("field",t.field),s(),ne(" ",t.field.label," "),s(),A(t.field.fields),s(2),F(t.field.hint?5:-1),s(2),F(t.error?7:t.checking?8:-1))},dependencies:[le,_t],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),Tt=M([D({component:"checkbox-group"})],Tt);var su=n=>["preforms-date-range",n];function lu(n,r){if(n&1&&(a(0,"legend",0),d(1),l()),n&2){let e=f();c("field",e.field),s(),v(e.field.label)}}function mu(n,r){if(n&1&&(a(0,"small",2),d(1),l()),n&2){let e=f();c("id",e.hintId),s(),ne(" ",e.field.hint," ")}}var It=class extends S{};h(It,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(It)))(t||It)}})()),h(It,"\u0275cmp",u({type:It,selectors:[["preforms-date-range"]],features:[y],decls:4,vars:14,consts:[["preformsIconSlot","label",3,"field"],[3,"control","fields","rowLayout"],[1,"preforms-field-hint","preforms-date-range-hint",3,"id"]],template:function(e,t){e&1&&(a(0,"fieldset"),E(1,lu,2,2,"legend",0),x(2,"preforms-field-group",1),E(3,mu,2,2,"small",2),l()),e&2&&(R(Q(12,su,t.field.className)),T("aria-describedby",t.field.hint?t.hintId:null),s(),F(t.field.label?1:-1),s(),Ne("display","flex")("gap","var(--preforms-gap, 1rem)"),c("control",t.control)("fields",t.field.fields)("rowLayout",!0),s(),F(t.field.hint?3:-1))},dependencies:[G,fe,_t],styles:["fieldset[_ngcontent-%COMP%]{margin:0;padding:0;border:0;min-width:0}legend[_ngcontent-%COMP%]{padding:0;margin-bottom:.25rem}.preforms-date-range-hint[_ngcontent-%COMP%]{display:block;margin-top:.25rem;color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}"]})),It=M([D({component:"date-range"})],It);var St=class extends S{};h(St,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(St)))(t||St)}})()),h(St,"\u0275cmp",u({type:St,selectors:[["preforms-details"]],features:[y],decls:6,vars:4,consts:[[1,"preforms-field-hint"],[3,"fields","control"]],template:function(e,t){e&1&&(a(0,"details")(1,"summary"),d(2),l(),a(3,"div",0),d(4),l(),x(5,"preforms-field-group",1),l()),e&2&&(s(2),v(t.field.label),s(2),v(t.field.hint),s(),c("fields",t.field.fields)("control",t.control))},dependencies:[G,fe],styles:["details[_ngcontent-%COMP%]{border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}summary[_ngcontent-%COMP%]{padding:var(--preforms-control-pad, .5rem);color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent));cursor:pointer}details[open][_ngcontent-%COMP%] > [_ngcontent-%COMP%]:not(summary){padding:var(--preforms-gap, 1rem);background:var(--preforms-surface, Canvas);border-radius:0 0 var(--preforms-radius, .5rem) var(--preforms-radius, .5rem)}"]})),St=M([D({component:"details"})],St);var du=["dialog"],cu=n=>["preforms-dialog",n],pu=(n,r)=>({width:n,height:r});function uu(n,r){if(n&1){let e=Y();a(0,"div",3)(1,"button",6),C("click",function(){V(e);let o=f();return j(o.closeDialog())}),d(2," \u2715 "),l()()}}var Ze=class extends S{dialog;closeDialog(){this.dialog.nativeElement.close()}submit(r){this.control.patchValue(r),this.closeDialog()}handleOpen(r){this.handleDialogEvent(r,"open")}handleClose(r){this.handleDialogEvent(r,"close")}handleDialogEvent(r,e){if(!("target"in r)||r.target!==this.field.id)return;let t=this.dialog.nativeElement;e==="open"&&!t.open&&t.showModal(),e==="close"&&t.open&&t.close()}};h(Ze,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ze)))(t||Ze)}})()),h(Ze,"\u0275cmp",u({type:Ze,selectors:[["preforms-dialog"]],viewQuery:function(e,t){if(e&1&&ve(du,5),e&2){let o;J(o=W())&&(t.dialog=o.first)}},hostAttrs:["ngSkipHydration","true"],features:[y],decls:6,vars:11,consts:[["dialog",""],[3,"id","ngStyle"],[1,"preforms-dialog-panel"],[1,"preforms-dialog-header"],[1,"preforms-dialog-content"],[3,"submittedData","fields"],["type","button","aria-label","Close dialog",1,"preforms-dialog-close-btn",3,"click"]],template:function(e,t){e&1&&(a(0,"dialog",1,0)(2,"div",2),E(3,uu,3,0,"div",3),a(4,"div",4)(5,"preforms",5),C("submittedData",function(i){return t.submit(i)}),l()()()()),e&2&&(R(Q(6,cu,t.field.className)),c("id",t.field.id)("ngStyle",$n(8,pu,t.field.width||"350px",t.field.height||"250px")),s(3),F(t.field.closeBtn?3:-1),s(2),c("fields",t.field.fields))},dependencies:[G,U,nn,Us],styles:[".preforms-dialog[_ngcontent-%COMP%]{border:0;border-radius:var(--preforms-dialog-radius, var(--preforms-radius, .5rem));padding:0;max-width:var(--preforms-dialog-width, min(90vw, 500px));background:var(--preforms-surface, Canvas);color:inherit;box-shadow:var(--preforms-shadow, 0 8px 24px rgba(0, 0, 0, .2));max-height:90vh;overflow:hidden}.preforms-dialog-panel[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%;background:var(--preforms-surface, Canvas)}.preforms-dialog-header[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;padding:var(--preforms-control-pad, .5rem)}.preforms-dialog-close-btn[_ngcontent-%COMP%]{width:2rem;height:2rem;border:0;border-radius:var(--preforms-pill-radius, 999px);background:transparent;cursor:pointer;display:grid;place-items:center;color:inherit;font:inherit;line-height:1}.preforms-dialog-content[_ngcontent-%COMP%]{padding:var(--preforms-gap, 1rem);flex:1;overflow:auto}.preforms-dialog[_ngcontent-%COMP%]::backdrop{background:var(--preforms-backdrop, rgba(0, 0, 0, .45))}@media(forced-colors:active){.preforms-dialog[_ngcontent-%COMP%]{border:1px solid CanvasText}}"]})),M([Cn("openDialog")],Ze.prototype,"handleOpen",1),M([Cn("closeDialog")],Ze.prototype,"handleClose",1),Ze=M([D({component:"dialog"})],Ze);function fu(n,r){if(n&1&&x(0,"preforms-error-summary-panel",0),n&2){let e=f();c("errors",e.service.summary())("title",e.field.title??"There is a problem")}}var Dt=class extends S{service=p(Pe)};h(Dt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Dt)))(t||Dt)}})()),h(Dt,"\u0275cmp",u({type:Dt,selectors:[["preforms-error-summary"]],features:[y],decls:1,vars:1,consts:[[3,"errors","title"]],template:function(e,t){e&1&&E(0,fu,1,2,"preforms-error-summary-panel",0),e&2&&F(t.service.summary().length?0:-1)},dependencies:[bi],encapsulation:2,changeDetection:0})),Dt=M([D({component:"error-summary"})],Dt);var Pt=class extends S{};h(Pt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Pt)))(t||Pt)}})()),h(Pt,"\u0275cmp",u({type:Pt,selectors:[["preforms-fieldset"]],features:[y],decls:4,vars:6,consts:[["preformsIconSlot","label",3,"field"],[3,"fields","control"]],template:function(e,t){e&1&&(a(0,"fieldset")(1,"legend",0),d(2),l(),x(3,"preforms-field-group",1),l()),e&2&&(R(t.field.className),s(),c("field",t.field),s(),v(t.field.label),s(),c("fields",t.field.fields)("control",t.control))},dependencies:[G,fe,_t],styles:["fieldset[_ngcontent-%COMP%]{margin:0;padding:var(--preforms-gap, 1rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem)}.preforms-card[_ngcontent-%COMP%]{margin-block-end:var(--preforms-gap, 1rem);padding:0}.preforms-card[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{float:inline-start;box-sizing:border-box;width:100%;padding:var(--preforms-card-header-pad, .7rem 1rem);border-block-end:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-start-start-radius:inherit;border-start-end-radius:inherit;background:var(--preforms-card-header, color-mix(in srgb, currentColor 5%, transparent));color:inherit;font-weight:700}.preforms-card[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%] + *[_ngcontent-%COMP%]{display:block;clear:both;padding:var(--preforms-card-body-pad, .75rem)}legend[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}"]})),Pt=M([D({component:"fieldset"})],Pt);function gu(n,r){if(n&1&&(a(0,"li",4),d(1),l()),n&2){let e=r.$implicit;s(),v(e.name)}}function bu(n,r){if(n&1){let e=Y();a(0,"button",6),C("click",function(){V(e);let o=f(2);return j(o.clear())}),d(1,"Clear"),l()}}function hu(n,r){if(n&1&&(a(0,"ul",3),O(1,gu,2,1,"li",4,se),l(),E(3,bu,2,0,"button",5)),n&2){let e=f();s(),A(e.chosen),s(2),F(!e.control.disabled&&!e.isReadonly?3:-1)}}var Ot=class extends li{};h(Ot,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ot)))(t||Ot)}})()),h(Ot,"\u0275cmp",u({type:Ot,selectors:[["preforms-file"]],features:[y],decls:4,vars:11,consts:[["native",""],[3,"field","control","error"],["type","file",1,"preforms-input",3,"change","blur","preformsFocused","id","name","preformsAria","disabled"],[1,"preforms-file-list"],[1,"preforms-file-name"],["type","button",1,"preforms-file-clear"],["type","button",1,"preforms-file-clear",3,"click"]],template:function(e,t){if(e&1){let o=Y();a(0,"preforms-form-field",1)(1,"input",2,0),C("change",function(){V(o);let m=Te(2);return j(t.choose(m.files))})("blur",function(){return t.control.markAsTouched()}),l(),E(3,hu,4,1),l()}e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("name",t.field.name)("preformsAria",t.field.aria)("disabled",t.control.disabled||t.isReadonly),T("accept",t.field.accept||null)("multiple",t.field.multiple?"":null),s(2),F(t.chosen.length?3:-1))},dependencies:[ye,Qe,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),Ot=M([D({component:"file"})],Ot);function yu(n,r){if(n&1&&(x(0,"input",3),a(1,"output",4),d(2),l()),n&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("name",e.field.name)("preformsAria",e.field.aria)("formControl",e.control),T("min",e.field.min)("max",e.field.max)("step",e.field.step),s(),T("for",e.field.id),s(),v(e.control.value)}}function vu(n,r){if(n&1&&x(0,"input",1),n&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("type",e.field.type||"text")("name",e.field.name)("preformsAria",e.field.aria)("formControl",e.control)("readOnly",e.isReadonly),T("list",e.listName)("multiple",e.field.multiple?"":null)("spellcheck",e.field.spellcheck)("placeholder",e.field.placeholder)("autocomplete",e.field.autocomplete)}}function _u(n,r){if(n&1&&(a(0,"option",5),d(1),l()),n&2){let e=r.$implicit;c("value",e.value),s(),ne(" ",e.label," ")}}function Cu(n,r){if(n&1&&(a(0,"datalist",2),O(1,_u,2,2,"option",5,se),l()),n&2){let e=f();c("id",e.listName),s(),A(e.flatOptions)}}var At=class extends S{get flatOptions(){return kr(this.field.options)}get listName(){return this.field.options?`${this.field.id}-list`:void 0}};h(At,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(At)))(t||At)}})()),h(At,"\u0275cmp",u({type:At,selectors:[["preforms-input"]],features:[y],decls:4,vars:5,consts:[[3,"field","control","error"],[1,"preforms-input",3,"preformsFocused","id","type","name","preformsAria","formControl","readOnly"],[1,"preforms-datalist",3,"id"],["type","range",1,"preforms-input",3,"preformsFocused","id","name","preformsAria","formControl"],[1,"preforms-range-value"],[1,"preforms-datalist-option",3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),E(1,yu,3,10)(2,vu,1,12,"input",1),E(3,Cu,3,1,"datalist",2),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),F(t.field.type==="range"?1:2),s(2),F(t.field.options?3:-1))},dependencies:[ye,Ft,G,an,sn,ur,hl,Be,ze,Qe,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),At=M([D({component:"input"})],At);function xu(n,r){if(n&1&&(a(0,"span",2),d(1),l()),n&2){let e=f();s(),v(e.symbol.symbol)}}function wu(n,r){if(n&1&&(a(0,"span",2),d(1),l()),n&2){let e=f();s(),v(e.symbol.symbol)}}var Rt=class extends ci{};h(Rt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Rt)))(t||Rt)}})()),h(Rt,"\u0275cmp",u({type:Rt,selectors:[["preforms-money"]],features:[y],decls:5,vars:13,consts:[[3,"field","control","error"],[1,"preforms-money"],[1,"preforms-money-symbol"],["type","text","inputmode","decimal","autocomplete","off",1,"preforms-input","preforms-money-input",3,"input","focus","blur","preformsFocused","id","preformsAria","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1),E(2,xu,2,1,"span",2),a(3,"input",3),C("input",function(i){return t.type(i.target.value)})("focus",function(){return t.focus()})("blur",function(){return t.blur()}),l(),E(4,wu,2,1,"span",2),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(2),F(t.symbol.before?2:-1),s(),c("preformsFocused",t.field)("id",t.field.id)("preformsAria",t.field.aria)("value",t.shown())("disabled",t.control.disabled),T("name",t.field.name)("readonly",t.isReadonly?"":null)("placeholder",t.field.placeholder),s(),F(t.symbol.before?-1:4))},dependencies:[ye,Qe,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-money[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.5rem}.preforms-money-input[_ngcontent-%COMP%]{min-inline-size:0;text-align:end}"]})),Rt=M([D({component:"money"})],Rt);function Eu(n,r){if(n&1){let e=Y();a(0,"input",4,0),C("input",function(o){let i=V(e).$index,m=f();return j(m.type(i,o.target))})("keydown",function(o){let i=V(e).$index,m=f();return j(m.press(i,o))})("paste",function(o){let i=V(e).$index,m=f();return j(m.paste(i,o))})("focus",function(o){return o.target.select()}),l()}if(n&2){let e=r.$implicit,t=r.$index,o=f();c("type",o.field.masked?"password":"text")("id",t===0?o.field.id:o.field.id+"-"+t)("value",e)("disabled",o.control.disabled),T("inputmode",o.field.numeric?"numeric":"text")("autocomplete",t===0?"one-time-code":"off")("aria-label",o.field.label+", "+(o.field.numeric?"digit":"character")+" "+(t+1)+" of "+o.chars().length)("readonly",o.isReadonly?"":null)}}var Nt=class extends pi{};h(Nt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Nt)))(t||Nt)}})()),h(Nt,"\u0275cmp",u({type:Nt,selectors:[["preforms-otp"]],features:[y],decls:4,vars:4,consts:[["box",""],[3,"field","control","error"],["role","group",1,"preforms-otp"],[1,"preforms-input","preforms-otp-box",3,"type","id","value","disabled"],[1,"preforms-input","preforms-otp-box",3,"input","keydown","paste","focus","type","id","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",1)(1,"div",2),O(2,Eu,2,8,"input",3,se),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),T("aria-label",t.field.label),s(),A(t.chars()))},dependencies:[ye],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-otp[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem}.preforms-otp-box[_ngcontent-%COMP%]{inline-size:2.5rem;min-inline-size:0;padding-inline:0;text-align:center}"]})),Nt=M([D({component:"otp"})],Nt);var Fu=(n,r)=>r.code;function ku(n,r){if(n&1&&(a(0,"option",3),d(1),l()),n&2){let e=r.$implicit,t=f();c("value",e.code)("selected",e.code===t.country()),s(),Xr(" ",e.name," (+",e.dial,") ")}}var Lt=class extends mi{};h(Lt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Lt)))(t||Lt)}})()),h(Lt,"\u0275cmp",u({type:Lt,selectors:[["preforms-phone"]],features:[y],decls:6,vars:14,consts:[[3,"field","control","error"],[1,"preforms-phone"],["aria-label","Country calling code",1,"preforms-select-field","preforms-phone-country",3,"change","id","disabled"],[3,"value","selected"],["type","tel",1,"preforms-input","preforms-phone-number",3,"input","preformsFocused","id","preformsAria","value","disabled"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1)(2,"select",2),C("change",function(i){return t.pick(i.target.value)}),O(3,ku,2,4,"option",3,Fu),l(),a(5,"input",4),C("input",function(i){return t.type(i.target.value)}),l()()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(2),c("id",t.field.id+"-country")("disabled",t.control.disabled||t.isReadonly),s(),A(t.countries),s(2),c("preformsFocused",t.field)("id",t.field.id)("preformsAria",t.field.aria)("value",t.national())("disabled",t.control.disabled),T("name",t.field.name)("readonly",t.isReadonly?"":null)("placeholder",t.field.placeholder)("autocomplete","tel-national"))},dependencies:[ye,Qe,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-phone[_ngcontent-%COMP%]{display:inline-flex;gap:var(--preforms-gap, 1rem)}.preforms-phone-country[_ngcontent-%COMP%]{inline-size:11rem;min-inline-size:0}.preforms-phone-number[_ngcontent-%COMP%]{min-inline-size:0}"]})),Lt=M([D({component:"phone"})],Lt);var Mu=n=>["preforms-choice",n];function Tu(n,r){if(n&1&&(a(0,"label"),x(1,"input",7),a(2,"span",8),d(3),l(),a(4,"span",9),d(5),l()()),n&2){let e=r.$implicit,t=r.$index,o=r.$index,i=f();R(Q(11,Mu,i.field.className)),s(),c("preformsFocused",o===0?i.field:null)("id",t===0?i.field.id:i.field.id+"-"+t)("name",i.field.key)("value",e.value)("formControl",i.control),T("aria-invalid",i.error?"true":null)("aria-describedby",i.describedBy),s(2),v(e.label),s(2),v(e.description)}}function Iu(n,r){if(n&1&&(a(0,"small",3),d(1),l()),n&2){let e=f();c("id",e.hintId),s(),ne(" ",e.field.hint," ")}}function Su(n,r){if(n&1&&(a(0,"small",5),d(1),l()),n&2){let e=f();c("id",e.errorId),s(),ne(" ",e.error," ")}}function Du(n,r){if(n&1&&(a(0,"small",6),d(1),l()),n&2){let e=f();s(),v(e.checkingText)}}var $t=class extends S{get flatOptions(){return kr(this.field.options)}};h($t,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w($t)))(t||$t)}})()),h($t,"\u0275cmp",u({type:$t,selectors:[["preforms-radio"]],features:[y],decls:9,vars:5,consts:[[1,"preforms-radio-group","preforms-choice-group"],["preformsIconSlot","label",1,"preforms-radio-field-header",3,"field"],[3,"class"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"],["type","radio",3,"preformsFocused","id","name","value","formControl"],[1,"preforms-radio-label"],[1,"preforms-radio-description"]],template:function(e,t){e&1&&(a(0,"fieldset",0)(1,"legend",1),d(2),l(),O(3,Tu,6,13,"label",2,se),E(5,Iu,2,2,"small",3),a(6,"span",4),E(7,Su,2,2,"small",5)(8,Du,2,1,"small",6),l()()),e&2&&(T("aria-busy",t.busy||null),s(),c("field",t.field),s(),ne(" ",t.field.label," "),s(),A(t.flatOptions),s(2),F(t.field.hint?5:-1),s(2),F(t.error?7:t.checking?8:-1))},dependencies:[G,ur,bl,Be,ze,le,_t],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),$t=M([D({component:"radio"})],$t);function Pu(n,r){if(n&1){let e=Y();a(0,"label",3)(1,"input",4),C("click",function(){let o=V(e).$implicit,i=f();return j(i.pick(o))}),l(),a(2,"span",5),d(3,"\u2605"),l(),a(4,"span",6),d(5),l()()}if(n&2){let e=r.$implicit,t=f();ee("preforms-star-filled",e<=(t.value()??0)),s(),c("name",t.field.id)("value",e)("id",e===1?t.field.id:null)("checked",e===t.value())("disabled",t.control.disabled),s(4),Xr("",e," of ",t.field.max)}}var Bt=class extends di{};h(Bt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Bt)))(t||Bt)}})()),h(Bt,"\u0275cmp",u({type:Bt,selectors:[["preforms-rating"]],features:[y],decls:4,vars:4,consts:[[3,"field","control","error"],["role","radiogroup",1,"preforms-rating"],[1,"preforms-star",3,"preforms-star-filled"],[1,"preforms-star"],["type","radio",1,"preforms-star-input",3,"click","name","value","id","checked","disabled"],["aria-hidden","true",1,"preforms-star-glyph"],[1,"preforms-star-text"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"div",1),O(2,Pu,6,9,"label",2,we),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),T("aria-label",t.field.label),s(),A(t.stars))},dependencies:[ye],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-rating[_ngcontent-%COMP%]{display:inline-flex;gap:.125rem}.preforms-star[_ngcontent-%COMP%]{position:relative;cursor:pointer;font-size:1.75rem;line-height:1;color:var(--preforms-star-off, #9ca3af)}.preforms-star-filled[_ngcontent-%COMP%]{color:var(--preforms-star-on, #f59e0b)}.preforms-star-input[_ngcontent-%COMP%]{position:absolute;inset:0;margin:0;opacity:0;cursor:inherit}.preforms-star-input[_ngcontent-%COMP%]:focus-visible + .preforms-star-glyph[_ngcontent-%COMP%]{outline:2px solid var(--preforms-accent, AccentColor);outline-offset:2px;border-radius:2px}.preforms-star-text[_ngcontent-%COMP%]{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)}"]})),Bt=M([D({component:"rating"})],Bt);var Ou=(n,r)=>r.value;function Au(n,r){if(n&1){let e=Y();a(0,"button",7),C("click",function(){V(e);let o=f().$implicit,i=f(2);return j(i.remove(o.value))}),d(1," \xD7 "),l()}if(n&2){let e=f().$implicit;T("aria-label","Remove "+e.label)}}function Ru(n,r){if(n&1&&(a(0,"li",4)(1,"span",5),d(2),l(),E(3,Au,2,1,"button",6),l()),n&2){let e=r.$implicit,t=f(2);s(2),v(e.label),s(),F(!t.isReadonly&&t.control.enabled?3:-1)}}function Nu(n,r){if(n&1&&(a(0,"ul",1),O(1,Ru,4,2,"li",4,Ou),l()),n&2){let e=f();s(),A(e.chips)}}function Lu(n,r){if(n&1&&(a(0,"option",9),d(1),l()),n&2){let e=r.$implicit;c("ngValue",e.value),s(),v(e.label)}}function $u(n,r){if(n&1&&(a(0,"optgroup",8),O(1,Lu,2,2,"option",9,se),l()),n&2){let e=f().$implicit;c("label",e.label)("disabled",e.disabled),s(),A(e.options)}}function Bu(n,r){if(n&1&&(a(0,"option",9),d(1),l()),n&2){let e=f().$implicit;c("ngValue",e.value),s(),v(e.label)}}function zu(n,r){if(n&1&&E(0,$u,3,2,"optgroup",8)(1,Bu,2,2,"option",9),n&2){let e=r.$implicit,t=f(2);F(t.isOptionGroup(e)?0:1)}}function Vu(n,r){if(n&1&&(a(0,"select",2),O(1,zu,2,1,null,null,se),l()),n&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("formControl",e.control)("autofocus",e.field.autofocus),T("name",e.field.name)("size",e.field.size)("autocomplete",e.field.autocomplete)("aria-readonly",e.isReadonly||null),s(),A(e.field.options)}}function ju(n,r){if(n&1&&(a(0,"option",10),d(1),l()),n&2){let e=r.$implicit;c("value",e.value),s(),v(e.label)}}function Hu(n,r){if(n&1&&(a(0,"optgroup",8),O(1,ju,2,2,"option",10,se),l()),n&2){let e=f().$implicit;c("label",e.label)("disabled",e.disabled),s(),A(e.options)}}function Gu(n,r){if(n&1&&(a(0,"option",10),d(1),l()),n&2){let e=f().$implicit;c("value",e.value),s(),v(e.label)}}function Uu(n,r){if(n&1&&E(0,Hu,3,2,"optgroup",8)(1,Gu,2,2,"option",10),n&2){let e=r.$implicit,t=f(2);F(t.isOptionGroup(e)?0:1)}}function qu(n,r){if(n&1&&(a(0,"select",3),O(1,Uu,2,1,null,null,se),l()),n&2){let e=f();c("preformsFocused",e.field)("id",e.field.id)("formControl",e.control)("autofocus",e.field.autofocus),T("name",e.field.name)("size",e.field.size)("autocomplete",e.field.autocomplete)("aria-readonly",e.isReadonly||null),s(),A(e.field.options)}}var zt=class extends S{changes=H(0);lifetime=p(Ae);ngOnInit(){this.control.valueChanges.pipe(Le(this.lifetime)).subscribe(()=>this.changes.update(r=>r+1))}isOptionGroup=rl;get chips(){this.changes();let r=Array.isArray(this.control.value)?this.control.value:[],e=new Map(kr(this.field.options).map(t=>[t.value,t.label]));return r.map(t=>({value:t,label:String(e.get(t)??t)}))}remove(r){this.control.setValue(this.chips.filter(e=>e.value!==r).map(e=>e.value)),this.control.markAsDirty(),this.emit("change")}};h(zt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(zt)))(t||zt)}})()),h(zt,"\u0275cmp",u({type:zt,selectors:[["preforms-select"]],features:[y],decls:4,vars:5,consts:[[3,"field","control","error"],[1,"preforms-chips"],["multiple","",1,"preforms-select-field",3,"preformsFocused","id","formControl","autofocus"],[1,"preforms-select-field",3,"preformsFocused","id","formControl","autofocus"],[1,"preforms-chip"],[1,"preforms-chip-label"],["type","button",1,"preforms-chip-remove"],["type","button",1,"preforms-chip-remove",3,"click"],[3,"label","disabled"],[3,"ngValue"],[3,"value"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),E(1,Nu,3,0,"ul",1),E(2,Vu,3,8,"select",2)(3,qu,3,8,"select",3),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),F(t.field.chips&&t.field.multiple&&t.chips.length?1:-1),s(),F(t.field.multiple?2:3))},dependencies:[G,an,sn,Cl,xl,Be,ze,ye,Ft,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}",".preforms-chips[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem;margin:0 0 .25rem;padding:0;list-style:none}.preforms-chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.25rem;padding-inline:.5rem;border-radius:1rem;background:var(--preforms-chip-bg, #e8eaf0);color:var(--preforms-chip-color, #1a1a1a)}.preforms-chip-remove[_ngcontent-%COMP%]{border:0;background:none;cursor:pointer;font:inherit;color:inherit}"]})),zt=M([D({component:"select"})],zt);var Vt=class extends S{};h(Vt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Vt)))(t||Vt)}})()),h(Vt,"\u0275cmp",u({type:Vt,selectors:[["preforms-textarea"]],features:[y],decls:3,vars:15,consts:[[3,"field","control","error"],[1,"preforms-textarea",3,"preformsFocused","id","formControl","readonly","autofocus","spellcheck"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0)(1,"textarea",1),d(2,"      "),l()()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("formControl",t.control)("readonly",t.isReadonly)("autofocus",t.field.autofocus)("spellcheck",t.field.spellcheck),T("name",t.field.name)("rows",t.field.rows)("cols",t.field.cols)("wrap",t.field.wrap)("placeholder",t.field.placeholder)("autocapitalize",t.field.autocapitalize))},dependencies:[G,ur,Be,ze,nn,ye,Ft,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),Vt=M([D({component:"textarea"})],Vt);var Ju=n=>["preforms-choice","preforms-toggle",n];function Wu(n,r){if(n&1&&(a(0,"small",3),d(1),l()),n&2){let e=f();c("id",e.hintId),s(),v(e.field.hint)}}function Yu(n,r){if(n&1&&(a(0,"small",5),d(1),l()),n&2){let e=f();c("id",e.errorId),s(),v(e.error)}}function Qu(n,r){if(n&1&&(a(0,"small",6),d(1),l()),n&2){let e=f();s(),v(e.checkingText)}}var jt=class extends S{};h(jt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(jt)))(t||jt)}})()),h(jt,"\u0275cmp",u({type:jt,selectors:[["preforms-toggle"]],features:[y],decls:10,vars:13,consts:[["type","checkbox","role","switch",1,"preforms-toggle-input",3,"formControl","preformsFocused"],[1,"preforms-toggle-label"],[1,"preforms-toggle-description"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(a(0,"label"),x(1,"input",0),a(2,"span",1),d(3),l(),a(4,"span",2),d(5),l()(),E(6,Wu,2,2,"small",3),a(7,"span",4),E(8,Yu,2,2,"small",5)(9,Qu,2,1,"small",6),l()),e&2&&(R(Q(11,Ju,t.field.className)),s(),c("formControl",t.control)("preformsFocused",t.field),T("aria-readonly",t.isReadonly||null)("aria-invalid",t.error?"true":null)("aria-describedby",t.describedBy),s(2),v(t.field.label),s(2),v(t.field.description),s(),F(t.field.hint?6:-1),s(2),F(t.error?8:t.checking?9:-1))},dependencies:[G,vo,Be,ze,le],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}",".preforms-toggle-input[_ngcontent-%COMP%]{appearance:none;flex:none;box-sizing:border-box;inline-size:2.25em;block-size:1.25em;margin:0;border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-pill-radius, 999px);background-color:var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));background-image:radial-gradient(circle closest-side,var(--preforms-surface, Canvas) 80%,transparent 85%);background-repeat:no-repeat;background-size:1.1em 1.1em;background-position:left .05em center;cursor:pointer;transition:background-color .15s,background-position .15s}.preforms-toggle-input[_ngcontent-%COMP%]:checked{border-color:var(--preforms-accent, AccentColor);background-color:var(--preforms-accent, AccentColor);background-position:right .05em center}.preforms-toggle-input[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:2px}.preforms-toggle-input[_ngcontent-%COMP%]:disabled{cursor:not-allowed;opacity:.5}.preforms-toggle-input[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}@media(prefers-reduced-motion:reduce){.preforms-toggle-input[_ngcontent-%COMP%]{transition:none}}@media(forced-colors:active){.preforms-toggle-input[_ngcontent-%COMP%]{forced-color-adjust:none;border-color:CanvasText;background-color:Canvas;background-image:radial-gradient(circle closest-side,CanvasText 80%,transparent 85%)}.preforms-toggle-input[_ngcontent-%COMP%]:checked{border-color:Highlight;background-color:Highlight;background-image:radial-gradient(circle closest-side,HighlightText 80%,transparent 85%)}}"]})),jt=M([D({component:"toggle"})],jt);function Ku(n,r){if(n&1&&(N(0,"button",0),d(1),L()),n&2){let e=f();T("title",e.title)("command",e.command)("commandfor",e.commandFor),s(),ne(" ",e.name," ")}}function Zu(n,r){if(n&1&&(N(0,"span",1),d(1),L()),n&2){let e=f();T("title",e.title),s(),v(e.name)}}var yi=class n extends fi{static \u0275fac=(()=>{let r;return function(t){return(r||(r=w(n)))(t||n)}})();static \u0275cmp=u({type:n,selectors:[["preforms-icon-view"]],features:[y],decls:2,vars:1,consts:[["type","button",1,"preforms-icon"],[1,"preforms-icon"]],template:function(e,t){e&1&&E(0,Ku,2,4,"button",0)(1,Zu,2,2,"span",1),e&2&&F(t.interactive?0:1)},styles:["button.preforms-icon[_ngcontent-%COMP%]{border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}"]})};var Xu=n=>["preforms-choice",n];function ef(n,r){if(n&1&&(a(0,"small",3),d(1),l()),n&2){let e=f();c("id",e.hintId),s(),v(e.field.hint)}}function tf(n,r){if(n&1&&(a(0,"small",5),d(1),l()),n&2){let e=f();c("id",e.errorId),s(),v(e.error)}}function rf(n,r){if(n&1&&(a(0,"small",6),d(1),l()),n&2){let e=f();s(),v(e.checkingText)}}var Ht=class extends S{};h(Ht,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ht)))(t||Ht)}})()),h(Ht,"\u0275cmp",u({type:Ht,selectors:[["preforms-checkbox"]],features:[y],decls:10,vars:13,consts:[["type","checkbox",3,"formControl","preformsFocused"],[1,"preforms-checkbox-label"],[1,"preforms-checkbox-description"],[1,"preforms-field-hint",3,"id"],["aria-live","polite",1,"preforms-field-live"],[1,"preforms-field-error",3,"id"],[1,"preforms-field-checking"]],template:function(e,t){e&1&&(a(0,"label"),x(1,"input",0),a(2,"span",1),d(3),l(),a(4,"span",2),d(5),l()(),E(6,ef,2,2,"small",3),a(7,"span",4),E(8,tf,2,2,"small",5)(9,rf,2,1,"small",6),l()),e&2&&(R(Q(11,Xu,t.field.className)),s(),c("formControl",t.control)("preformsFocused",t.field),T("aria-readonly",t.isReadonly||null)("aria-invalid",t.error?"true":null)("aria-describedby",t.describedBy),s(2),v(t.field.label),s(2),v(t.field.description),s(),F(t.field.hint?6:-1),s(2),F(t.error?8:t.checking?9:-1))},dependencies:[G,vo,Be,ze,le],styles:[".preforms-choice-group[_ngcontent-%COMP%]{border:0;margin:0;padding:0;min-width:0}.preforms-choice-group[_ngcontent-%COMP%] > legend[_ngcontent-%COMP%]{padding:0}input[type=checkbox][_ngcontent-%COMP%], input[type=radio][_ngcontent-%COMP%]{accent-color:var(--preforms-accent, AccentColor);color:inherit;font:inherit}.preforms-choice[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:var(--preforms-choice-pad, 0);border-radius:var(--preforms-radius, .5rem)}.preforms-choice[_ngcontent-%COMP%] > input[_ngcontent-%COMP%]{margin:0}.preforms-choice[_ngcontent-%COMP%]:has(>input:checked){background:var(--preforms-choice-checked, transparent)}.preforms-choice[_ngcontent-%COMP%] > .preforms-radio-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-checkbox-description[_ngcontent-%COMP%], .preforms-choice[_ngcontent-%COMP%] > .preforms-toggle-description[_ngcontent-%COMP%]{margin-inline-start:auto}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%], .preforms-field-error[_ngcontent-%COMP%]{font-size:var(--preforms-font-size-sm, .85rem);line-height:var(--preforms-line-height, 1.4)}.preforms-field-hint[_ngcontent-%COMP%], .preforms-field-live[_ngcontent-%COMP%]{display:block}.preforms-checkbox-description[_ngcontent-%COMP%], .preforms-radio-description[_ngcontent-%COMP%], .preforms-toggle-description[_ngcontent-%COMP%], .preforms-field-hint[_ngcontent-%COMP%]{color:var(--preforms-muted, color-mix(in srgb, currentColor 60%, transparent))}.preforms-field-error[_ngcontent-%COMP%]{color:var(--preforms-danger, #dc2626)}"]})),Ht=M([D({component:"checkbox"})],Ht);var Gt=class extends S{get listName(){return this.field.options?`${this.field.id}-list`:void 0}};h(Gt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Gt)))(t||Gt)}})()),h(Gt,"\u0275cmp",u({type:Gt,selectors:[["preforms-number"]],features:[y],decls:2,vars:14,consts:[[3,"field","control","error"],["type","number",1,"preforms-input",3,"preformsFocused","id","name","preformsAria","formControl","readOnly","autofocus"]],template:function(e,t){e&1&&(a(0,"preforms-form-field",0),x(1,"input",1),l()),e&2&&(c("field",t.field)("control",t.control)("error",t.error),s(),c("preformsFocused",t.field)("id",t.field.id)("name",t.field.name)("preformsAria",t.field.aria)("formControl",t.control)("readOnly",t.isReadonly)("autofocus",!!t.field.autofocus),T("list",t.listName)("step",t.field.step)("placeholder",t.field.placeholder)("autocomplete",t.field.autocomplete))},dependencies:[ye,Ft,G,ur,gl,Be,ze,Qe,le],styles:[".preforms-input[_ngcontent-%COMP%], .preforms-select-field[_ngcontent-%COMP%], .preforms-textarea[_ngcontent-%COMP%]{box-sizing:border-box;width:var(--preforms-field-width, 100%);min-width:0;padding:var(--preforms-control-pad, .5rem);border:1px solid var(--preforms-border, color-mix(in srgb, currentColor 25%, transparent));border-radius:var(--preforms-radius, .5rem);background:var(--preforms-field, Field);color:inherit;font:inherit}.preforms-input[_ngcontent-%COMP%]:focus-visible, .preforms-select-field[_ngcontent-%COMP%]:focus-visible, .preforms-textarea[_ngcontent-%COMP%]:focus-visible{outline:var(--preforms-focus-outline, 2px solid var(--preforms-accent, AccentColor));outline-offset:1px}.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-color:var(--preforms-danger, #dc2626)}.preforms-input[aria-busy=true][_ngcontent-%COMP%], .preforms-select-field[aria-busy=true][_ngcontent-%COMP%], .preforms-textarea[aria-busy=true][_ngcontent-%COMP%]{cursor:progress;opacity:.7}@media(forced-colors:active){.preforms-input[aria-invalid=true][_ngcontent-%COMP%], .preforms-select-field[aria-invalid=true][_ngcontent-%COMP%], .preforms-textarea[aria-invalid=true][_ngcontent-%COMP%]{border-width:3px}}"]})),Gt=M([D({component:"number"})],Gt);var Ut=class extends ui{};h(Ut,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Ut)))(t||Ut)}})()),h(Ut,"\u0275cmp",u({type:Ut,selectors:[["preforms-output"]],features:[y],decls:4,vars:5,consts:[["aria-live","polite",3,"for"]],template:function(e,t){e&1&&(N(0,"label"),d(1),N(2,"output",0),d(3),L()()),e&2&&(R(t.field.className),s(),ne(" ",t.field.label," "),s(),Re("htmlFor",t.field.for.join(",")),s(),v(t.output))},dependencies:[G],encapsulation:2})),Ut=M([D({component:"output"})],Ut);var oe=[Ht,jt,kt,At,$t,Ut,Ze,Mt,zt,Gt,St,It,Vt,Pt,Ot,Rt,Nt,Lt,Bt,Ke,Tt,Dt];function vi(){return[oe,{provide:wn,useValue:yi}]}var _i=class n{formChange=new P;fields=[new cn({key:"items",label:"Shopping Cart",minItems:1,maxItems:8,addButton:!0,removeButton:!0,value:[{name:"Wireless Mouse",price:25,qty:1}],fields:[new Yo({className:"cart-row",gap:"1rem",alignControls:!0,fields:[new z({key:"name",placeholder:"Product name",required:!0}),new be({key:"price",label:"Price",min:1,value:0,required:!0}),new be({key:"qty",label:"Qty",min:1,value:1,required:!0}),new Ge({type:"button",label:"Comment",command:"show-modal",commandfor:"comment-dialog[$index]",className:"comment-btn"}),new fr({key:"totalPrice",calculation:'"$"+(Number(price) * Number(qty)).toFixed(2)',for:["price","qty"],className:"subtotal"}),new br({id:"comment-dialog[$index]",width:"420px",height:"320px",fields:[new tt({key:"comment",rows:5}),new ot([new X("Save"),new Ge({label:"Close",type:"button",command:"close",commandfor:"comment-dialog[$index]"})])]})],columns:"minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto 7rem"})],aggregates:[Vn.product({field:["price","qty"],value:2e3,operator:"lte",message:"total cannot exceed $2000"}),Vn.unique("name")]}),new dt({label:"Summary"}),new fr({key:"total",calculation:`
        "$" + items.reduce(
          (sum, i) => sum + (Number(i.price) * Number(i.qty)),
          0
        )
      `,for:["price[*]","qty[*]","items"]}),new X({label:"Checkout",className:"checkout-btn"})];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-cart-builder"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[["className","cart-form",2,"max-width","900px",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],styles:[`.cart-form{max-width:900px}.cart-form .preforms-array-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem}.cart-form .preforms-array-label{margin:0;font-size:1.5rem;font-weight:700;letter-spacing:-.02em;color:var(--bright)}.cart-form .preforms-array-add{padding:.5rem 1rem;border:1px solid var(--preforms-accent);border-radius:var(--preforms-radius);background:var(--indigo-dim);color:var(--preforms-accent);font:inherit;font-weight:600;cursor:pointer;transition:background .15s}.cart-form .preforms-array-add:hover:not(:disabled){background:var(--preforms-accent);color:var(--preforms-on-accent)}.cart-form .preforms-array-add:disabled{opacity:.4;cursor:not-allowed}.cart-form .preforms-array-item{background:var(--surface);transition:border-color .15s}.cart-form .preforms-array-item:hover{border-color:var(--preforms-accent)}.cart-form .preforms-array-item .preforms-form-grid{--preforms-gap: 0}.cart-form .preforms-array-item .preforms-form-grid>div:last-child{display:contents}.cart-form .preforms-input{width:100%;min-width:0}.cart-form .preforms-form-field-label{display:block;margin-bottom:.375rem;font-weight:600}.cart-form .preforms-button.comment-btn{padding:var(--preforms-control-pad, .5rem) .875rem;border:1px solid var(--muted);border-radius:var(--preforms-radius);background:transparent;color:var(--body);font:inherit;cursor:pointer}.cart-form .preforms-button.comment-btn:hover{border-color:var(--preforms-accent);color:var(--bright)}.cart-form .subtotal{display:flex;flex-direction:column;align-items:flex-end;font-size:var(--preforms-font-size-sm, .85rem);color:var(--preforms-muted);white-space:nowrap}.cart-form .subtotal output{font-size:1.125rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--bright)}.cart-form .preforms-array-remove{margin-left:.5rem;border:0;background:transparent;color:var(--preforms-muted);font-size:1.125rem;cursor:pointer}.cart-form .preforms-array-remove:hover:not(:disabled){color:var(--preforms-danger)}.cart-form label.output{display:flex;justify-content:flex-end;align-items:baseline;gap:.75rem;margin:.5rem 0 1rem;color:var(--preforms-muted)}.cart-form label.output output{font-size:1.75rem;font-weight:700;font-variant-numeric:tabular-nums;color:var(--bright)}.cart-form preforms-button:has(.checkout-btn){display:block;text-align:right}.cart-form .preforms-button.checkout-btn{padding:.75rem 1.75rem;border:0;border-radius:var(--preforms-radius);background:var(--preforms-accent);color:var(--preforms-on-accent);font:inherit;font-weight:700;cursor:pointer;transition:transform .1s}.cart-form .preforms-button.checkout-btn:active{transform:scale(.97)}
`],encapsulation:2})};var rm={id:"cart-builder",title:"Dynamic FieldArray",description:`
  A realistic **dynamic shopping cart** built entirely with Preforms.

  This example demonstrates how to use **FieldArray**, **FormRow**, **OutputField** for real-time calculations, 
  and the powerful **aggregates** system to enforce business rules all declaratively.

Users can add up to 8 items, remove items, edit product names, prices, and quantities. Subtotals and the grand total update automatically. 
Validation prevents duplicate product names and ensures the cart total does not exceed $2000.
### Features Demonstrated
- Dynamic array of items with **add** and **remove** buttons
- Per-item real-time subtotal calculation
- Grand total calculation using JavaScript expressions
- Cross-item validation using **aggregates**
- Clean tabular layout with **FormRow**
- Initial value seeding
### How It Works
#### 1 FieldArray
The FieldArray manages a dynamic list of cart items.
- minItems: 1 and maxItems: 8 enforce limits.
- addButton and removeButton provide built-in UI controls.
- value seeds the array with an initial item.

#### 2. Per-Item Row (FormRow)
Each row contains:
- TextField for product name
- NumberField for price and quantity
- OutputField for subtotal (read-only)

Inside a row, the subtotal names the row's own fields directly (\`price\`, \`qty\`), and so does its **for** list.
#### 3. Real-Time Calculations
- Subtotal (inside array): Number(price) * Number(qty)
- Grand Total (outside array): Uses .reduce() over all items with the **[*]** wildcard to watch every price and quantity.
The **for** property tells Preforms which fields should trigger recalculation.
#### 4. Aggregates (Advanced Validation)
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
`,category:"Advanced Components",component:_i,assets:[{label:"TS",language:"typescript",content:Sl},{label:"SCSS",language:"css",content:Dl}]};var nm=`import { Component, EventEmitter, Output } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Ci=class n{formChange=new P;fields=[new yn({triggers:[{on:"change",do:"validateAsync",fetchUrl:"/api/check-username/$value"}],required:!0}),new X];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-async-validate"]],outputs:{formChange:"formChange"},features:[B([oe,{provide:pr,useValue:r=>{if(r.includes("/check-username/")){let t=r.split("/").pop()==="admin"?{taken:{message:"already taken"}}:null;return ce([{errors:t,id:"username"}])}return ce([])}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var om={id:"async-validation",title:"Async Validation",description:`
Demonstrates how to use fetch triggers to perform asynchronous validation.
This example shows a username field that checks availability via an API endpoint
and displays validation hints dynamically.
  `,category:"Reactivity & Validation",component:Ci,assets:[{label:"TS",language:"typescript",content:nm}]};var xi=class n{formChange=new P;fields=[new z({key:"name",label:"Full name",placeholder:"John Doe",required:!0}),new rt({placeholder:"you@example.com"}),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-basic-form"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[["errorSummary","",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var im=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();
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
  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var am={id:"basic-form",title:"Basic Form Example",description:"Minimal form with text and email fields to get started quickly.",category:"Getting Started",component:xi,assets:[{label:"TS",language:"typescript",content:im}]};var sm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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
      fields: [new Street(), new City(), new State(), new PostalCode(), new Country()],
    }),
    new Currency(),
    new Description(),

    new FormRow([new Submit(), new Reset(), new Confirm()]),
  ];

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var wi=class n{formChange=new P;fields=[new ot([new $o,new jo,new Vo]),new Bo,new Ho,new yn,new rt,new nt,new Go,new No,new zo,new rr({label:"Address",fields:[new Ao]}),new rr({label:"Address composed",fields:[new hn,new fn,new bn,new gn,new un]}),new Ro,new Lo,new ot([new X,new qo,new Uo])];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-common-fields"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var lm={id:"common-fields",title:"Common Fields",description:`Displays all the prebuilt common fields available in the library, including
    name, email, address, phone, date of birth, gender, currency, description, and action buttons.
    Ideal for reference and testing.`,category:"Form Fields",component:wi,assets:[{label:"TS",language:"typescript",content:sm}]};var mm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Ei=class n{formChange=new P;fields=[new nt({minLength:8,hint:"At least 8 characters"}),new nt({key:"confirmPassword",label:"Confirm password",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"password",message:"must match password"}}]}),new rt({placeholder:"you@example.com"}),new rt({key:"confirmEmail",label:"Confirm Email",triggers:[{on:"input",do:"validate",validation:{operator:"eq",compareTo:"email",message:"must match email"}}]}),new zr({key:"startDate",label:"Start date"}),new zr({key:"endDate",label:"End date",triggers:[{on:"change",do:"validate",validation:{operator:"gt",compareTo:"startDate",message:"must be after start date"},source:["startDate","endDate"]}]}),new be({key:"orderAmount",label:"Order amount ($)",min:0}),new be({key:"discount",label:"Discount ($)",triggers:[{on:"blur",do:"validate",validation:{operator:"lt",compareTo:"orderAmount",message:"cannot exceed order amount"},source:["orderAmount","discount"]}]}),new X("Create Account")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-cross-validation-form"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var dm={id:"cross-field-validation",title:"Cross Field Validation",description:"Demonstrates real-world validation scenarios such as password confirmation, email confirmation, date ranges, and order validation.",category:"Reactivity & Validation",component:Ei,assets:[{label:"TS",language:"typescript",content:mm}]};var cm=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var pm=`import { Component } from '@angular/core';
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
`;var um=`import { FixedTypeInputConfig } from '@preforms/ts';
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
`;var Fi=class extends be{component="password-strength";low;high;optimum;constructor(r){super(r),this.low=r.low,this.high=r.high,this.optimum=r.optimum}};var it=class extends S{hint="-";get score(){return this.control.value??0}handlePasswordChange(r){let e=this.calculateStrength(r.value);this.control.setValue(e,{emitEvent:!1}),this.hint=this.getHint(e)}calculateStrength(r){let e=0;return r?(r.length>=8&&e++,/[0-9]/.test(r)&&e++,/[A-Z]/.test(r)&&e++,/[^A-Za-z0-9]/.test(r)&&e++,Math.min(e,4)):0}getHint(r){return["Very weak","Weak","Okay","Good","Strong"][r]}};h(it,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(it)))(t||it)}})()),h(it,"\u0275cmp",u({type:it,selectors:[["app-password-strength"]],features:[y],decls:5,vars:7,consts:[[1,"small",2,"margin-top","0.4rem"],[3,"min","max","value","low","high","optimum"],[1,"hint"]],template:function(e,t){e&1&&(N(0,"div",0),d(1," Strength: "),Xt(2,"meter",1),N(3,"span",2),d(4),L()()),e&2&&(s(2),Re("min",t.field.min)("max",t.field.max)("value",t.score)("low",t.field.low)("high",t.field.high)("optimum",t.field.optimum),s(2),ne(" ",t.hint))},dependencies:[G],encapsulation:2})),M([xn({type:"input",field:"password"})],it.prototype,"handlePasswordChange",1),it=M([D({component:"password-strength"})],it);var ki=class n{formChange=new P;fields=[new nt({key:"password",hint:"At least 8 characters"}),new Fi({key:"passwordStrength",min:0,max:4,low:1,high:4,optimum:4}),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-extensible-form"]],outputs:{formChange:"formChange"},features:[B([oe,it])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var fm={id:"extensibility",title:"Custom Fields",description:"Shows custom fields like PasswordStrengthField and how to use the event system.",category:"Extensibility",component:ki,assets:[{label:"TS",language:"typescript",content:cm},{label:"Custom Component",language:"typescript",content:pm},{label:"Extened Field",language:"typescript",content:um}]};function Gn(n){return n.buttons===0||n.detail===0}function Un(n){let r=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!r&&r.identifier===-1&&(r.radiusX==null||r.radiusX===1)&&(r.radiusY==null||r.radiusY===1)}var La;function gm(){if(La==null){let n=typeof document<"u"?document.head:null;La=!!(n&&(n.createShadowRoot||n.attachShadow))}return La}function $a(n){if(gm()){let r=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&r instanceof ShadowRoot)return r}return null}function Ba(){let n=typeof document<"u"&&document?document.activeElement:null;for(;n&&n.shadowRoot;){let r=n.shadowRoot.activeElement;if(r===n)break;n=r}return n}function nr(n){return n.composedPath?n.composedPath()[0]:n.target}var za;try{za=typeof Intl<"u"&&Intl.v8BreakIterator}catch{za=!1}var Oe=(()=>{class n{_platformId=p(ao);isBrowser=this._platformId?po(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||za)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var qn;function bm(){if(qn==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>qn=!0}))}finally{qn=qn||!1}return qn}function kn(n){return bm()?n:!!n.capture}function Mi(n,r=0){return hm(n)?Number(n):arguments.length===2?r:0}function hm(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}function qt(n){return n instanceof ie?n.nativeElement:n}var ym=new re("cdk-input-modality-detector-options"),vm={ignoreKeys:[18,17,224,91,16]},_m=650,Va={passive:!0,capture:!0},Cm=(()=>{class n{_platform=p(Oe);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new An(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=nr(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<_m||(this._modality.next(Gn(e)?"keyboard":"mouse"),this._mostRecentTarget=nr(e))};_onTouchstart=e=>{if(Un(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=nr(e)};constructor(){let e=p(pe),t=p(ke),o=p(ym,{optional:!0});if(this._options=g(g({},vm),o),this.modalityDetected=this._modality.pipe(oo(1)),this.modalityChanged=this.modalityDetected.pipe(ga()),this._platform.isBrowser){let i=p($r).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[i.listen(t,"keydown",this._onKeydown,Va),i.listen(t,"mousedown",this._onMousedown,Va),i.listen(t,"touchstart",this._onTouchstart,Va)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Jn=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(Jn||{}),xm=new re("cdk-focus-monitor-default-options"),Ti=kn({passive:!0,capture:!0}),jr=(()=>{class n{_ngZone=p(pe);_platform=p(Oe);_inputModalityDetector=p(Cm);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=p(ke);_stopInputModalityDetector=new ae;constructor(){let e=p(xm,{optional:!0});this._detectionMode=e?.detectionMode||Jn.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=nr(e);for(let o=t;o;o=o.parentElement)e.type==="focus"?this._onFocus(e,o):this._onBlur(e,o)};monitor(e,t=!1){let o=qt(e);if(!this._platform.isBrowser||o.nodeType!==1)return ce();let i=$a(o)||this._document,m=this._elementInfo.get(o);if(m)return t&&(m.checkChildren=!0),m.subject;let _={checkChildren:t,subject:new ae,rootNode:i};return this._elementInfo.set(o,_),this._registerGlobalListeners(_),_.subject}stopMonitoring(e){let t=qt(e),o=this._elementInfo.get(t);o&&(o.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(o))}focusVia(e,t,o){let i=qt(e),m=this._document.activeElement;i===m?this._getClosestElementsInfo(i).forEach(([_,$])=>this._originChanged(_,t,$)):(this._setOrigin(t),typeof i.focus=="function"&&i.focus(o))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Jn.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle("cdk-focused",!!t),e.classList.toggle("cdk-touch-focused",t==="touch"),e.classList.toggle("cdk-keyboard-focused",t==="keyboard"),e.classList.toggle("cdk-mouse-focused",t==="mouse"),e.classList.toggle("cdk-program-focused",t==="program")}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&t,this._detectionMode===Jn.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?_m:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(e,t){let o=this._elementInfo.get(t),i=nr(e);!o||!o.checkChildren&&t!==i||this._originChanged(t,this._getFocusOrigin(i),o)}_onBlur(e,t){let o=this._elementInfo.get(t);!o||o.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(o,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,o=this._rootNodeFocusListenerCount.get(t)||0;o||this._ngZone.runOutsideAngular(()=>{t.addEventListener("focus",this._rootNodeFocusAndBlurListener,Ti),t.addEventListener("blur",this._rootNodeFocusAndBlurListener,Ti)}),this._rootNodeFocusListenerCount.set(t,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Se(this._stopInputModalityDetector)).subscribe(i=>{this._setOrigin(i,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let o=this._rootNodeFocusListenerCount.get(t);o>1?this._rootNodeFocusListenerCount.set(t,o-1):(t.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Ti),t.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Ti),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,o){this._setClasses(e,t),this._emitOrigin(o,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((o,i)=>{(i===e||o.checkChildren&&i.contains(e))&&t.push([i,o])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:o}=this._inputModalityDetector;if(o!=="mouse"||!t||t===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let i=e.labels;if(i){for(let m=0;m<i.length;m++)if(i[m].contains(t))return!0}return!1}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),ja=(()=>{class n{_elementRef=p(ie);_focusMonitor=p(jr);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new P;constructor(){}get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let e=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(e,e.nodeType===1&&e.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(t=>{this._focusOrigin=t,this.cdkFocusChange.emit(t)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return n})();var Ii=new WeakMap,_r=(()=>{class n{_appRef;_injector=p(Xe);_environmentInjector=p(ya);load(e){let t=this._appRef=this._appRef||this._injector.get(xa),o=Ii.get(t);o||(o={loaders:new Set,refs:[]},Ii.set(t,o),t.onDestroy(()=>{Ii.get(t)?.refs.forEach(i=>i.destroy()),Ii.delete(t)})),o.loaders.has(e)||(o.loaders.add(e),o.refs.push(Ea(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var wm=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(t,o){},styles:[`.cdk-visually-hidden{border:0;clip:rect(0 0 0 0);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;width:1px;white-space:nowrap;outline:0;-webkit-appearance:none;-moz-appearance:none;left:0}[dir=rtl] .cdk-visually-hidden{left:auto;right:0}
`],encapsulation:2,changeDetection:0})}return n})(),Si;function cf(){if(Si===void 0&&(Si=null,typeof window<"u")){let n=window;n.trustedTypes!==void 0&&(Si=n.trustedTypes.createPolicy("angular#components",{createHTML:r=>r}))}return Si}function Mn(n){return cf()?.createHTML(n)||n}var Em=new Set,Hr,Ha=(()=>{class n{_platform=p(Oe);_nonce=p(Ps,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):uf}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&pf(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function pf(n,r){if(!Em.has(n))try{Hr||(Hr=document.createElement("style"),r&&Hr.setAttribute("nonce",r),Hr.setAttribute("type","text/css"),document.head.appendChild(Hr)),Hr.sheet&&(Hr.sheet.insertRule(`@media ${n} {body{ }}`,0),Em.add(n))}catch(e){console.error(e)}}function uf(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}function ff(n){if(n.type==="characterData"&&n.target instanceof Comment)return!0;if(n.type==="childList"){for(let r=0;r<n.addedNodes.length;r++)if(!(n.addedNodes[r]instanceof Comment))return!1;for(let r=0;r<n.removedNodes.length;r++)if(!(n.removedNodes[r]instanceof Comment))return!1;return!0}return!1}var gf=(()=>{class n{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),bf=(()=>{class n{_mutationObserverFactory=p(gf);_observedElements=new Map;_ngZone=p(pe);constructor(){}ngOnDestroy(){this._observedElements.forEach((e,t)=>this._cleanupObserver(t))}observe(e){let t=qt(e);return new wr(o=>{let m=this._observeElement(t).pipe(at(_=>_.filter($=>!ff($))),$e(_=>!!_.length)).subscribe(_=>{this._ngZone.run(()=>{o.next(_)})});return()=>{m.unsubscribe(),this._unobserveElement(t)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let t=new ae,o=this._mutationObserverFactory.create(i=>t.next(i));o&&o.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:o,stream:t,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:t,stream:o}=this._observedElements.get(e);t&&t.disconnect(),o.complete(),this._observedElements.delete(e)}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Fm=(()=>{class n{_contentObserver=p(bf);_elementRef=p(ie);event=new P;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=Mi(e),this._subscribe()}_debounce;_currentSubscription=null;constructor(){}ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(Yr(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",Z],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return n})();var Ga={},Gr=class n{_appId=p(Ss);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(r,e=!1){return this._appId!=="ng"&&(r+=this._appId),Ga.hasOwnProperty(r)||(Ga[r]=0),`${r}${e?n._infix+"-":""}${Ga[r]++}`}static \u0275fac=function(e){return new(e||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})};var hf=200,Di=class{_letterKeyStream=new ae;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new ae;selectedItem=this._selectedItem;constructor(r,e){let t=typeof e?.debounceInterval=="number"?e.debounceInterval:hf;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(r),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(r){this._selectedItemIndex=r}setItems(r){this._items=r}handleKey(r){let e=r.keyCode;r.key&&r.key.length===1?this._letterKeyStream.next(r.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(r){this._letterKeyStream.pipe(Qr(e=>this._pressedLetters.push(e)),Yr(r),$e(()=>this._pressedLetters.length>0),at(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let o=(this._selectedItemIndex+t)%this._items.length,i=this._items[o];if(!this._skipPredicateFn?.(i)&&i.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(i);break}}this._pressedLetters=[]})}};function Tn(n,...r){return r.length?r.some(e=>n[e]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Pi=class{_items;_activeItemIndex=H(-1);_activeItem=H(null);_wrap=!1;_typeaheadSubscription=qe.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=r=>r.disabled;constructor(r,e){this._items=r,r instanceof ar?this._itemChangesSubscription=r.changes.subscribe(t=>this._itemsChanged(t.toArray())):Ca(r)&&(this._effectRef=lt(()=>this._itemsChanged(r()),{injector:e}))}tabOut=new ae;change=new ae;skipPredicate(r){return this._skipPredicateFn=r,this}withWrap(r=!0){return this._wrap=r,this}withVerticalOrientation(r=!0){return this._vertical=r,this}withHorizontalOrientation(r){return this._horizontal=r,this}withAllowedModifierKeys(r){return this._allowedModifierKeys=r,this}withTypeAhead(r=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Di(e,{debounceInterval:typeof r=="number"?r:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(r=!0){return this._homeAndEnd=r,this}withPageUpDown(r=!0,e=10){return this._pageUpAndDown={enabled:r,delta:e},this}setActiveItem(r){let e=this._activeItem();this.updateActiveItem(r),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(r){let e=r.keyCode,o=["altKey","ctrlKey","metaKey","shiftKey"].every(i=>!r[i]||this._allowedModifierKeys.indexOf(i)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&o){this.setNextItemActive();break}else return;case 38:if(this._vertical&&o){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&o){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&o){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&o){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&o){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(i>0?i:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&o){let i=this._activeItemIndex()+this._pageUpAndDown.delta,m=this._getItemsArray().length;this._setActiveItemByIndex(i<m?i:m-1,-1);break}else return;default:(o||Tn(r,"shiftKey"))&&this._typeahead?.handleKey(r);return}this._typeahead?.reset(),r.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(r){let e=this._getItemsArray(),t=typeof r=="number"?r:e.indexOf(r),o=e[t];this._activeItem.set(o??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(r){this._wrap?this._setActiveInWrapMode(r):this._setActiveInDefaultMode(r)}_setActiveInWrapMode(r){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let o=(this._activeItemIndex()+r*t+e.length)%e.length,i=e[o];if(!this._skipPredicateFn(i)){this.setActiveItem(o);return}}}_setActiveInDefaultMode(r){this._setActiveItemByIndex(this._activeItemIndex()+r,r)}_setActiveItemByIndex(r,e){let t=this._getItemsArray();if(t[r]){for(;this._skipPredicateFn(t[r]);)if(r+=e,!t[r])return;this.setActiveItem(r)}}_getItemsArray(){return Ca(this._items)?this._items():this._items instanceof ar?this._items.toArray():this._items}_itemsChanged(r){this._typeahead?.setItems(r);let e=this._activeItem();if(e){let t=r.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var Ur=class extends Pi{_origin="program";setFocusOrigin(r){return this._origin=r,this}setActiveItem(r){super.setActiveItem(r),this.activeItem&&this.activeItem.focus(this._origin)}};var or=(function(n){return n[n.NORMAL=0]="NORMAL",n[n.NEGATED=1]="NEGATED",n[n.INVERTED=2]="INVERTED",n})(or||{}),Oi,qr;function km(){if(qr==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return qr=!1,qr;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)qr=!0;else{let n=Element.prototype.scrollTo;n?qr=!/\{\s*\[native code\]\s*\}/.test(n.toString()):qr=!1}}return qr}function In(){if(typeof document!="object"||!document)return or.NORMAL;if(Oi==null){let n=document.createElement("div"),r=n.style;n.dir="rtl",r.width="1px",r.overflow="auto",r.visibility="hidden",r.pointerEvents="none",r.position="absolute";let e=document.createElement("div"),t=e.style;t.width="2px",t.height="1px",n.appendChild(e),document.body.appendChild(n),Oi=or.NORMAL,n.scrollLeft===0&&(n.scrollLeft=1,Oi=n.scrollLeft===0?or.NEGATED:or.INVERTED),n.remove()}return Oi}var yf=new re("MATERIAL_ANIMATIONS"),Mm=null;function vf(){return p(yf,{optional:!0})?.animationsDisabled||p(Ds,{optional:!0})==="NoopAnimations"?"di-disabled":(Mm??=p(Ha).matchMedia("(prefers-reduced-motion)").matches,Mm?"reduced-motion":"enabled")}function Jt(){return vf()!=="enabled"}var Wt=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(Wt||{}),Ua=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Wt.HIDDEN;constructor(r,e,t,o=!1){this._renderer=r,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}},Tm=kn({passive:!0,capture:!0}),qa=class{_events=new Map;addHandler(r,e,t,o){let i=this._events.get(e);if(i){let m=i.get(t);m?m.add(o):i.set(t,new Set([o]))}else this._events.set(e,new Map([[t,new Set([o])]])),r.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Tm)})}removeHandler(r,e,t){let o=this._events.get(r);if(!o)return;let i=o.get(e);i&&(i.delete(t),i.size===0&&o.delete(e),o.size===0&&(this._events.delete(r),document.removeEventListener(r,this._delegateEventHandler,Tm)))}_delegateEventHandler=r=>{let e=nr(r);e&&this._events.get(r.type)?.forEach((t,o)=>{(o===e||o.contains(e))&&t.forEach(i=>i.handleEvent(r))})}},Wn={enterDuration:225,exitDuration:150},_f=800,Im=kn({passive:!0,capture:!0}),Sm=["mousedown","touchstart"],Dm=["mouseup","mouseleave","touchend","touchcancel"],Cf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(t,o){},styles:[`.mat-ripple{overflow:hidden;position:relative}.mat-ripple:not(:empty){transform:translateZ(0)}.mat-ripple.mat-ripple-unbounded{overflow:visible}.mat-ripple-element{position:absolute;border-radius:50%;pointer-events:none;transition:opacity,transform 0ms cubic-bezier(0, 0, 0.2, 1);transform:scale3d(0, 0, 0);background-color:var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent))}@media(forced-colors: active){.mat-ripple-element{display:none}}.cdk-drag-preview .mat-ripple-element,.cdk-drag-placeholder .mat-ripple-element{display:none}
`],encapsulation:2,changeDetection:0})}return n})(),Yn=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new qa;constructor(r,e,t,o,i){this._target=r,this._ngZone=e,this._platform=o,o.isBrowser&&(this._containerElement=qt(t)),i&&i.get(_r).load(Cf)}fadeInRipple(r,e,t={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=g(g({},Wn),t.animation);t.centered&&(r=o.left+o.width/2,e=o.top+o.height/2);let m=t.radius||xf(r,e,o),_=r-o.left,$=e-o.top,te=i.enterDuration,me=document.createElement("div");me.classList.add("mat-ripple-element"),me.style.left=`${_-m}px`,me.style.top=`${$-m}px`,me.style.height=`${m*2}px`,me.style.width=`${m*2}px`,t.color!=null&&(me.style.backgroundColor=t.color),me.style.transitionDuration=`${te}ms`,this._containerElement.appendChild(me);let ir=window.getComputedStyle(me),yr=ir.transitionProperty,xr=ir.transitionDuration,Kt=yr==="none"||xr==="0s"||xr==="0s, 0s"||o.width===0&&o.height===0,Ar=new Ua(this,me,t,Kt);me.style.transform="scale3d(1, 1, 1)",Ar.state=Wt.FADING_IN,t.persistent||(this._mostRecentTransientRipple=Ar);let to=null;return!Kt&&(te||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let gs=()=>{to&&(to.fallbackTimer=null),clearTimeout(bs),this._finishRippleTransition(Ar)},ua=()=>this._destroyRipple(Ar),bs=setTimeout(ua,te+100);me.addEventListener("transitionend",gs),me.addEventListener("transitioncancel",ua),to={onTransitionEnd:gs,onTransitionCancel:ua,fallbackTimer:bs}}),this._activeRipples.set(Ar,to),(Kt||!te)&&this._finishRippleTransition(Ar),Ar}fadeOutRipple(r){if(r.state===Wt.FADING_OUT||r.state===Wt.HIDDEN)return;let e=r.element,t=g(g({},Wn),r.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity="0",r.state=Wt.FADING_OUT,(r._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(r)}fadeOutAll(){this._getActiveRipples().forEach(r=>r.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(r=>{r.config.persistent||r.fadeOut()})}setupTriggerEvents(r){let e=qt(r);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Sm.forEach(t=>{n._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(r){r.type==="mousedown"?this._onMousedown(r):r.type==="touchstart"?this._onTouchStart(r):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Dm.forEach(e=>{this._triggerElement.addEventListener(e,this,Im)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(r){r.state===Wt.FADING_IN?this._startFadeOutTransition(r):r.state===Wt.FADING_OUT&&this._destroyRipple(r)}_startFadeOutTransition(r){let e=r===this._mostRecentTransientRipple,{persistent:t}=r.config;r.state=Wt.VISIBLE,!t&&(!e||!this._isPointerDown)&&r.fadeOut()}_destroyRipple(r){let e=this._activeRipples.get(r)??null;this._activeRipples.delete(r),this._activeRipples.size||(this._containerRect=null),r===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),r.state=Wt.HIDDEN,e!==null&&(r.element.removeEventListener("transitionend",e.onTransitionEnd),r.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),r.element.remove()}_onMousedown(r){let e=Gn(r),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+_f;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(r.clientX,r.clientY,this._target.rippleConfig))}_onTouchStart(r){if(!this._target.rippleDisabled&&!Un(r)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=r.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(r=>{let e=r.state===Wt.VISIBLE||r.config.terminateOnPointerUp&&r.state===Wt.FADING_IN;!r.config.persistent&&e&&r.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let r=this._triggerElement;r&&(Sm.forEach(e=>n._eventManager.removeHandler(e,r,this)),this._pointerUpEventsRegistered&&(Dm.forEach(e=>r.removeEventListener(e,this,Im)),this._pointerUpEventsRegistered=!1))}};function xf(n,r,e){let t=Math.max(Math.abs(n-e.left),Math.abs(n-e.right)),o=Math.max(Math.abs(r-e.top),Math.abs(r-e.bottom));return Math.sqrt(t*t+o*o)}var Ai=new re("mat-ripple-global-options"),Qn=(()=>{class n{_elementRef=p(ie);_animationsDisabled=Jt();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=p(pe),t=p(Oe),o=p(Ai,{optional:!0}),i=p(Xe);this._globalOptions=o||{},this._rippleRenderer=new Yn(this,e,this._elementRef,t,i)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,o){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,t,g(g({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(t,o){t&2&&ee("mat-ripple-unbounded",o.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return n})();var wf={capture:!0},Ef=["focus","mousedown","mouseenter","touchstart"],Ja="mat-ripple-loader-uninitialized",Wa="mat-ripple-loader-class-name",Pm="mat-ripple-loader-centered",Ri="mat-ripple-loader-disabled",Om=(()=>{class n{_document=p(ke);_animationsDisabled=Jt();_globalRippleOptions=p(Ai,{optional:!0});_platform=p(Oe);_ngZone=p(pe);_injector=p(Xe);_eventCleanups;_hosts=new Map;constructor(){let e=p($r).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Ef.map(t=>e.listen(this._document,t,this._onInteraction,wf)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(Ja,this._globalRippleOptions?.namespace??""),(t.className||!e.hasAttribute(Wa))&&e.setAttribute(Wa,t.className||""),t.centered&&e.setAttribute(Pm,""),t.disabled&&e.setAttribute(Ri,"")}setDisabled(e,t){let o=this._hosts.get(e);o?(o.target.rippleDisabled=t,!t&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(e))):t?e.setAttribute(Ri,""):e.removeAttribute(Ri)}_onInteraction=e=>{let t=nr(e);if(t instanceof HTMLElement){let o=t.closest(`[${Ja}="${this._globalRippleOptions?.namespace??""}"]`);o&&this._createRipple(o)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let t=this._document.createElement("span");t.classList.add("mat-ripple",e.getAttribute(Wa)),e.append(t);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??Wn.enterDuration,m=this._animationsDisabled?0:o?.animation?.exitDuration??Wn.exitDuration,_={rippleDisabled:this._animationsDisabled||o?.disabled||e.hasAttribute(Ri),rippleConfig:{centered:e.hasAttribute(Pm),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:m}}},$=new Yn(_,this._ngZone,t,this._platform,this._injector),te=!_.rippleDisabled;te&&$.setupTriggerEvents(e),this._hosts.set(e,{target:_,renderer:$,hasSetUpEvents:te}),e.removeAttribute(Ja)}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Sn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(t,o){},styles:[`.mat-focus-indicator{position:relative}.mat-focus-indicator::before{top:0;left:0;right:0;bottom:0;position:absolute;box-sizing:border-box;pointer-events:none;display:var(--mat-focus-indicator-display, none);border-width:var(--mat-focus-indicator-border-width, 3px);border-style:var(--mat-focus-indicator-border-style, solid);border-color:var(--mat-focus-indicator-border-color, transparent);border-radius:var(--mat-focus-indicator-border-radius, 4px)}.mat-focus-indicator:focus-visible::before{content:""}@media(forced-colors: active){html{--mat-focus-indicator-display: block}}
`],encapsulation:2,changeDetection:0})}return n})();var Ff=new re("MAT_BUTTON_CONFIG");function Am(n){return n==null?void 0:Er(n)}var Rm=(()=>{class n{_elementRef=p(ie);_ngZone=p(pe);_animationsDisabled=Jt();_config=p(Ff,{optional:!0});_focusMonitor=p(jr);_cleanupClick;_renderer=p(Zt);_rippleLoader=p(Om);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){p(_r).load(Sn);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(t,o){t&2&&(T("disabled",o._getDisabledAttribute())("aria-disabled",o._getAriaDisabled())("tabindex",o._getTabIndex()),R(o.color?"mat-"+o.color:""),ee("mat-mdc-button-disabled",o.disabled)("mat-mdc-button-disabled-interactive",o.disabledInteractive)("mat-unthemed",!o.color)("_mat-animation-noopable",o._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",Z],disabled:[2,"disabled","disabled",Z],ariaDisabled:[2,"aria-disabled","ariaDisabled",Z],disabledInteractive:[2,"disabledInteractive","disabledInteractive",Z],tabIndex:[2,"tabIndex","tabIndex",Am],_tabindex:[2,"tabindex","_tabindex",Am]}})}return n})();var kf=new re("cdk-dir-doc",{providedIn:"root",factory:()=>p(ke)}),Mf=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Nm(n){let r=n?.toLowerCase()||"";return r==="auto"&&typeof navigator<"u"&&navigator?.language?Mf.test(navigator.language)?"rtl":"ltr":r==="rtl"?"rtl":"ltr"}var Dr=(()=>{class n{get value(){return this.valueSignal()}valueSignal=H("ltr");change=new P;constructor(){let e=p(kf,{optional:!0});if(e){let t=e.body?e.body.dir:null,o=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(Nm(t||o||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Yt=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({})}return n})();var Ni=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({imports:[Yt]})}return n})();var Tf=["matButton",""],If=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],Sf=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var Lm=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),$m=(()=>{class n extends Rm{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=Df(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,o=this._appearance?Lm.get(this._appearance):null,i=Lm.get(e);o&&t.remove(...o),t.add(...i),this._appearance=e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[y],attrs:Tf,ngContentSelectors:Sf,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,o){t&1&&(Ce(If),Xt(0,"span",0),ge(1),N(2,"span",1),ge(3,1),L(),ge(4,2),Xt(5,"span",2)(6,"span",3)),t&2&&ee("mdc-button__ripple",!o._isFab)("mdc-fab__ripple",o._isFab)},styles:[`.mat-mdc-button-base{text-decoration:none}.mat-mdc-button-base .mat-icon{min-height:fit-content;flex-shrink:0}@media(hover: none){.mat-mdc-button-base:hover>span.mat-mdc-button-persistent-ripple::before{opacity:0}}.mdc-button{-webkit-user-select:none;user-select:none;position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:64px;border:none;outline:none;line-height:inherit;-webkit-appearance:none;overflow:visible;vertical-align:middle;background:rgba(0,0,0,0);padding:0 8px}.mdc-button::-moz-focus-inner{padding:0;border:0}.mdc-button:active{outline:none}.mdc-button:hover{cursor:pointer}.mdc-button:disabled{cursor:default;pointer-events:none}.mdc-button[hidden]{display:none}.mdc-button .mdc-button__label{position:relative}.mat-mdc-button{padding:0 var(--mat-button-text-horizontal-padding, 12px);height:var(--mat-button-text-container-height, 40px);font-family:var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-text-label-text-transform);font-weight:var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight))}.mat-mdc-button,.mat-mdc-button .mdc-button__ripple{border-radius:var(--mat-button-text-container-shape, var(--mat-sys-corner-full))}.mat-mdc-button:not(:disabled){color:var(--mat-button-text-label-text-color, var(--mat-sys-primary))}.mat-mdc-button[disabled],.mat-mdc-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-button:has(.material-icons,mat-icon,[matButtonIcon]){padding:0 var(--mat-button-text-with-icon-horizontal-padding, 16px)}.mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}[dir=rtl] .mat-mdc-button>.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}.mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-offset, -4px);margin-left:var(--mat-button-text-icon-spacing, 8px)}[dir=rtl] .mat-mdc-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-text-icon-spacing, 8px);margin-left:var(--mat-button-text-icon-offset, -4px)}.mat-mdc-button .mat-ripple-element{background-color:var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-state-layer-color, var(--mat-sys-primary))}.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-text-touch-target-size, 48px);display:var(--mat-button-text-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-filled-container-height, 40px);font-family:var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-filled-label-text-transform);font-weight:var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-filled-horizontal-padding, 24px)}.mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}[dir=rtl] .mat-mdc-unelevated-button>.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}.mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-offset, -8px);margin-left:var(--mat-button-filled-icon-spacing, 8px)}[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-filled-icon-spacing, 8px);margin-left:var(--mat-button-filled-icon-offset, -8px)}.mat-mdc-unelevated-button .mat-ripple-element{background-color:var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary))}.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-unelevated-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-unelevated-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-unelevated-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-unelevated-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-filled-touch-target-size, 48px);display:var(--mat-button-filled-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-unelevated-button:not(:disabled){color:var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));background-color:var(--mat-button-filled-container-color, var(--mat-sys-primary))}.mat-mdc-unelevated-button,.mat-mdc-unelevated-button .mdc-button__ripple{border-radius:var(--mat-button-filled-container-shape, var(--mat-sys-corner-full))}.mat-mdc-unelevated-button[disabled],.mat-mdc-unelevated-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-raised-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);box-shadow:var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));height:var(--mat-button-protected-container-height, 40px);font-family:var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-protected-label-text-transform);font-weight:var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-protected-horizontal-padding, 24px)}.mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}[dir=rtl] .mat-mdc-raised-button>.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}.mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-offset, -8px);margin-left:var(--mat-button-protected-icon-spacing, 8px)}[dir=rtl] .mat-mdc-raised-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-protected-icon-spacing, 8px);margin-left:var(--mat-button-protected-icon-offset, -8px)}.mat-mdc-raised-button .mat-ripple-element{background-color:var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-state-layer-color, var(--mat-sys-primary))}.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-raised-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-raised-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-raised-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-raised-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-protected-touch-target-size, 48px);display:var(--mat-button-protected-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-raised-button:not(:disabled){color:var(--mat-button-protected-label-text-color, var(--mat-sys-primary));background-color:var(--mat-button-protected-container-color, var(--mat-sys-surface))}.mat-mdc-raised-button,.mat-mdc-raised-button .mdc-button__ripple{border-radius:var(--mat-button-protected-container-shape, var(--mat-sys-corner-full))}@media(hover: hover){.mat-mdc-raised-button:hover{box-shadow:var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2))}}.mat-mdc-raised-button:focus{box-shadow:var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button:active,.mat-mdc-raised-button:focus:active{box-shadow:var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1))}.mat-mdc-raised-button[disabled],.mat-mdc-raised-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-raised-button[disabled].mat-mdc-button-disabled,.mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled{box-shadow:var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0))}.mat-mdc-raised-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-mdc-outlined-button{border-style:solid;transition:border 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-outlined-container-height, 40px);font-family:var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-outlined-label-text-transform);font-weight:var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));border-radius:var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));border-width:var(--mat-button-outlined-outline-width, 1px);padding:0 var(--mat-button-outlined-horizontal-padding, 24px)}.mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}[dir=rtl] .mat-mdc-outlined-button>.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}.mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-offset, -8px);margin-left:var(--mat-button-outlined-icon-spacing, 8px)}[dir=rtl] .mat-mdc-outlined-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-outlined-icon-spacing, 8px);margin-left:var(--mat-button-outlined-icon-offset, -8px)}.mat-mdc-outlined-button .mat-ripple-element{background-color:var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary))}.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-mdc-outlined-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-mdc-outlined-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-mdc-outlined-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-mdc-outlined-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-outlined-touch-target-size, 48px);display:var(--mat-button-outlined-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-outlined-button:not(:disabled){color:var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));border-color:var(--mat-button-outlined-outline-color, var(--mat-sys-outline))}.mat-mdc-outlined-button[disabled],.mat-mdc-outlined-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));border-color:var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button{transition:box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);height:var(--mat-button-tonal-container-height, 40px);font-family:var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));font-size:var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));letter-spacing:var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));text-transform:var(--mat-button-tonal-label-text-transform);font-weight:var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));padding:0 var(--mat-button-tonal-horizontal-padding, 24px)}.mat-tonal-button:not(:disabled){color:var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));background-color:var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container))}.mat-tonal-button,.mat-tonal-button .mdc-button__ripple{border-radius:var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full))}.mat-tonal-button[disabled],.mat-tonal-button.mat-mdc-button-disabled{cursor:default;pointer-events:none;color:var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));background-color:var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent))}.mat-tonal-button.mat-mdc-button-disabled-interactive{pointer-events:auto}.mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}[dir=rtl] .mat-tonal-button>.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}.mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-offset, -8px);margin-left:var(--mat-button-tonal-icon-spacing, 8px)}[dir=rtl] .mat-tonal-button .mdc-button__label+.mat-icon{margin-right:var(--mat-button-tonal-icon-spacing, 8px);margin-left:var(--mat-button-tonal-icon-offset, -8px)}.mat-tonal-button .mat-ripple-element{background-color:var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent))}.mat-tonal-button .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container))}.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before{background-color:var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant))}.mat-tonal-button:hover>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mat-tonal-button.cdk-program-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.cdk-keyboard-focused>.mat-mdc-button-persistent-ripple::before,.mat-tonal-button.mat-mdc-button-disabled-interactive:focus>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mat-tonal-button:active>.mat-mdc-button-persistent-ripple::before{opacity:var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity))}.mat-tonal-button .mat-mdc-button-touch-target{position:absolute;top:50%;height:var(--mat-button-tonal-touch-target-size, 48px);display:var(--mat-button-tonal-touch-target-display, block);left:0;right:0;transform:translateY(-50%)}.mat-mdc-button,.mat-mdc-unelevated-button,.mat-mdc-raised-button,.mat-mdc-outlined-button,.mat-tonal-button{-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple,.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none;border-radius:inherit}.mat-mdc-button .mat-mdc-button-ripple,.mat-mdc-unelevated-button .mat-mdc-button-ripple,.mat-mdc-raised-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-tonal-button .mat-mdc-button-ripple{overflow:hidden}.mat-mdc-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,.mat-tonal-button .mat-mdc-button-persistent-ripple::before{content:"";opacity:0}.mat-mdc-button .mdc-button__label,.mat-mdc-button .mat-icon,.mat-mdc-unelevated-button .mdc-button__label,.mat-mdc-unelevated-button .mat-icon,.mat-mdc-raised-button .mdc-button__label,.mat-mdc-raised-button .mat-icon,.mat-mdc-outlined-button .mdc-button__label,.mat-mdc-outlined-button .mat-icon,.mat-tonal-button .mdc-button__label,.mat-tonal-button .mat-icon{z-index:1;position:relative}.mat-mdc-button .mat-focus-indicator,.mat-mdc-unelevated-button .mat-focus-indicator,.mat-mdc-raised-button .mat-focus-indicator,.mat-mdc-outlined-button .mat-focus-indicator,.mat-tonal-button .mat-focus-indicator{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:inherit}.mat-mdc-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-unelevated-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-raised-button:focus-visible>.mat-focus-indicator::before,.mat-mdc-outlined-button:focus-visible>.mat-focus-indicator::before,.mat-tonal-button:focus-visible>.mat-focus-indicator::before{content:"";border-radius:inherit}.mat-mdc-button._mat-animation-noopable,.mat-mdc-unelevated-button._mat-animation-noopable,.mat-mdc-raised-button._mat-animation-noopable,.mat-mdc-outlined-button._mat-animation-noopable,.mat-tonal-button._mat-animation-noopable{transition:none !important;animation:none !important}.mat-mdc-button>.mat-icon,.mat-mdc-unelevated-button>.mat-icon,.mat-mdc-raised-button>.mat-icon,.mat-mdc-outlined-button>.mat-icon,.mat-tonal-button>.mat-icon{display:inline-block;position:relative;vertical-align:top;font-size:1.125rem;height:1.125rem;width:1.125rem}.mat-mdc-outlined-button .mat-mdc-button-ripple,.mat-mdc-outlined-button .mdc-button__ripple{top:-1px;left:-1px;bottom:-1px;right:-1px}.mat-mdc-unelevated-button .mat-focus-indicator::before,.mat-tonal-button .mat-focus-indicator::before,.mat-mdc-raised-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px)*-1)}.mat-mdc-outlined-button .mat-focus-indicator::before{margin:calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px)*-1)}
`,`@media(forced-colors: active){.mat-mdc-button:not(.mdc-button--outlined),.mat-mdc-unelevated-button:not(.mdc-button--outlined),.mat-mdc-raised-button:not(.mdc-button--outlined),.mat-mdc-outlined-button:not(.mdc-button--outlined),.mat-mdc-button-base.mat-tonal-button,.mat-mdc-icon-button.mat-mdc-icon-button,.mat-mdc-outlined-button .mdc-button__ripple{outline:solid 1px}}
`],encapsulation:2,changeDetection:0})}return n})();function Df(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var Bm=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({imports:[Ni,Yt]})}return n})();var Kn=class{_attachedHost=null;attach(r){return this._attachedHost=r,r.attach(this)}detach(){let r=this._attachedHost;r!=null&&(this._attachedHost=null,r.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(r){this._attachedHost=r}},Ya=class extends Kn{component;viewContainerRef;injector;projectableNodes;bindings;constructor(r,e,t,o,i){super(),this.component=r,this.viewContainerRef=e,this.injector=t,this.projectableNodes=o,this.bindings=i||null}},Pr=class extends Kn{templateRef;viewContainerRef;context;injector;constructor(r,e,t,o){super(),this.templateRef=r,this.viewContainerRef=e,this.context=t,this.injector=o}get origin(){return this.templateRef.elementRef}attach(r,e=this.context){return this.context=e,super.attach(r)}detach(){return this.context=void 0,super.detach()}},Qa=class extends Kn{element;constructor(r){super(),this.element=r instanceof ie?r.nativeElement:r}},Ka=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(r){if(r instanceof Ya)return this._attachedPortal=r,this.attachComponentPortal(r);if(r instanceof Pr)return this._attachedPortal=r,this.attachTemplatePortal(r);if(this.attachDomPortal&&r instanceof Qa)return this._attachedPortal=r,this.attachDomPortal(r)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(r){this._disposeFn=r}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var zm=(()=>{class n extends Pr{constructor(){let e=p(et),t=p(mt);super(e,t)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkPortal",""]],exportAs:["cdkPortal"],features:[y]})}return n})(),Zn=(()=>{class n extends Ka{_moduleRef=p(As,{optional:!0});_document=p(ke);_viewContainerRef=p(mt);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new P;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,o=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0});return t!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=e,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let o=this._document.createComment("dom-portal");e.setAttachedHost(this),t.parentNode.insertBefore(o,t),this._getRootNode().appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(t,o)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[y]})}return n})(),Vm=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({})}return n})();var Of=["*"];function Af(n,r){n&1&&ge(0)}var Za=(()=>{class n{_elementRef=p(ie);constructor(){}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkStepHeader",""]],hostAttrs:["role","tab"]})}return n})(),Xa=(()=>{class n{template=p(et);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkStepLabel",""]]})}return n})();var Jr={NUMBER:"number",EDIT:"edit",DONE:"done",ERROR:"error"},Rf=new re("STEPPER_GLOBAL_OPTIONS"),Li=(()=>{class n{_stepperOptions;_stepper=p(Dn);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=H(!1);interactedStream=new P;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=H(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=H(!0);optional=!1;get completed(){let e=this._completedOverride(),t=this._interacted();return e??(t&&(!this.stepControl||this.stepControl.valid))}set completed(e){this._completedOverride.set(e)}_completedOverride=H(null);index=H(-1);isSelected=je(()=>this._stepper.selectedIndex===this.index());indicatorType=je(()=>{let e=this.isSelected(),t=this.completed,o=this._state()??Jr.NUMBER,i=this._editable();return this._showError()&&this.hasError&&!e?Jr.ERROR:this._displayDefaultIndicatorType?!t||e?Jr.NUMBER:i?Jr.EDIT:Jr.DONE:t&&!e?Jr.DONE:t&&e?o:i&&e?Jr.EDIT:o});isNavigable=je(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){let e=this._customError();return e??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=H(null);_getDefaultError(){return this.interacted&&!!this.stepControl?.invalid}constructor(){let e=p(Rf,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),this.stepControl.reset())}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["cdk-step"]],contentQueries:function(t,o,i){if(t&1&&lr(i,Xa,5)(i,pl,5),t&2){let m;J(m=W())&&(o.stepLabel=m.first),J(m=W())&&(o._childForms=m)}},viewQuery:function(t,o){if(t&1&&ve(et,7),t&2){let i;J(i=W())&&(o.content=i.first)}},inputs:{stepControl:"stepControl",label:"label",errorMessage:"errorMessage",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],state:"state",editable:[2,"editable","editable",Z],optional:[2,"optional","optional",Z],completed:[2,"completed","completed",Z],hasError:[2,"hasError","hasError",Z]},outputs:{interactedStream:"interacted"},exportAs:["cdkStep"],features:[Nr],ngContentSelectors:Of,decls:1,vars:0,template:function(t,o){t&1&&(Ce(),Zr(0,Af,1,0,"ng-template"))},encapsulation:2,changeDetection:0})}return n})(),Dn=(()=>{class n{_dir=p(Dr,{optional:!0});_changeDetectorRef=p(He);_elementRef=p(ie);_destroyed=new ae;_keyManager;_steps;steps=new ar;_stepHeader;_sortedHeaders=new ar;linear=!1;get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=H(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new P;selectedIndexChange=new P;_groupId=p(Gr).getId("cdk-stepper-");get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e==="vertical")}_orientation="horizontal";constructor(){}ngAfterContentInit(){this._steps.changes.pipe(st(this._steps),Se(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(t=>t._stepper===this)),this.steps.forEach((t,o)=>t.index.set(o)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(st(this._stepHeader),Se(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((t,o)=>t._elementRef.nativeElement.compareDocumentPosition(o._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new Ur(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation==="vertical"),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:ce()).pipe(st(this._layoutDirection()),Se(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let t of e)t._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let t=e-this._selectedIndex();return t<0?this._layoutDirection()==="rtl"?"next":"previous":t>0?this._layoutDirection()==="rtl"?"previous":"next":"current"}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let t=this.steps.toArray(),o=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:o,selectedStep:t[e],previouslySelectedStep:t[o]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let t=Tn(e),o=e.keyCode,i=this._keyManager;i?.activeItemIndex!=null&&!t&&(o===32||o===13)?(this.selectedIndex=i.activeItemIndex,e.preventDefault()):i?.setFocusOrigin("keyboard").onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(t=>{let o=t.stepControl;return(o?o.invalid||o.pending||!t.interacted:!t.completed)&&!t.optional&&!t._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_containsFocus(){let e=this._elementRef.nativeElement,t=Ba();return e===t||e.contains(t)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdkStepper",""]],contentQueries:function(t,o,i){if(t&1&&lr(i,Li,5)(i,Za,5),t&2){let m;J(m=W())&&(o._steps=m),J(m=W())&&(o._stepHeader=m)}},inputs:{linear:[2,"linear","linear",Z],selectedIndex:[2,"selectedIndex","selectedIndex",Er],selected:"selected",orientation:"orientation"},outputs:{selectionChange:"selectionChange",selectedIndexChange:"selectedIndexChange"},exportAs:["cdkStepper"]})}return n})(),Gm=(()=>{class n{_stepper=p(Dn);type="submit";constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["button","cdkStepperNext",""]],hostVars:1,hostBindings:function(t,o){t&1&&C("click",function(){return o._stepper.next()}),t&2&&Re("type",o.type)},inputs:{type:"type"}})}return n})(),Um=(()=>{class n{_stepper=p(Dn);type="button";constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["button","cdkStepperPrevious",""]],hostVars:1,hostBindings:function(t,o){t&1&&C("click",function(){return o._stepper.previous()}),t&2&&Re("type",o.type)},inputs:{type:"type"}})}return n})(),qm=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({imports:[Yt]})}return n})();function Jm(n){return Error(`Unable to find icon with the name "${n}"`)}function Lf(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function Wm(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function Ym(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var Cr=class{url;svgText;options;svgElement=null;constructor(r,e,t){this.url=r,this.svgText=e,this.options=t}},Km=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,t,o,i){this._httpClient=e,this._sanitizer=t,this._errorHandler=i,this._document=o}addSvgIcon(e,t,o){return this.addSvgIconInNamespace("",e,t,o)}addSvgIconLiteral(e,t,o){return this.addSvgIconLiteralInNamespace("",e,t,o)}addSvgIconInNamespace(e,t,o,i){return this._addSvgIconConfig(e,t,new Cr(o,null,i))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,o,i){let m=this._sanitizer.sanitize(Kr.HTML,o);if(!m)throw Ym(o);let _=Mn(m);return this._addSvgIconConfig(e,t,new Cr("",_,i))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,o){return this._addSvgIconSetConfig(e,new Cr(t,null,o))}addSvgIconSetLiteralInNamespace(e,t,o){let i=this._sanitizer.sanitize(Kr.HTML,t);if(!i)throw Ym(t);let m=Mn(i);return this._addSvgIconSetConfig(e,new Cr("",m,o))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(Kr.RESOURCE_URL,e);if(!t)throw Wm(e);let o=this._cachedIconsByUrl.get(t);return o?ce($i(o)):this._loadSvgIconFromConfig(new Cr(e,null)).pipe(Qr(i=>this._cachedIconsByUrl.set(t,i)),at(i=>$i(i)))}getNamedSvgIcon(e,t=""){let o=Qm(t,e),i=this._svgIconConfigs.get(o);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(t,e),i)return this._svgIconConfigs.set(o,i),this._getSvgFromConfig(i);let m=this._iconSetConfigs.get(t);return m?this._getSvgFromIconSetConfigs(e,m):vs(Jm(o))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?ce($i(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(at(t=>$i(t)))}_getSvgFromIconSetConfigs(e,t){let o=this._extractIconWithNameFromAnySet(e,t);if(o)return ce(o);let i=t.filter(m=>!m.svgText).map(m=>this._loadSvgIconSetFromConfig(m).pipe(xs(_=>{let te=`Loading icon set URL: ${this._sanitizer.sanitize(Kr.RESOURCE_URL,m.url)} failed: ${_.message}`;return this._errorHandler.handleError(new Error(te)),ce(null)})));return _s(i).pipe(at(()=>{let m=this._extractIconWithNameFromAnySet(e,t);if(!m)throw Jm(e);return m}))}_extractIconWithNameFromAnySet(e,t){for(let o=t.length-1;o>=0;o--){let i=t[o];if(i.svgText&&i.svgText.toString().indexOf(e)>-1){let m=this._svgElementFromConfig(i),_=this._extractSvgIconFromSet(m,e,i.options);if(_)return _}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Qr(t=>e.svgText=t),at(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?ce(null):this._fetchIcon(e).pipe(Qr(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,o){let i=e.querySelector(`[id="${t}"]`);if(!i)return null;let m=i.cloneNode(!0);if(m.removeAttribute("id"),m.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(m,o);if(m.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(m),o);let _=this._svgElementFromString(Mn("<svg></svg>"));return _.appendChild(m),this._setSvgAttributes(_,o)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let o=t.querySelector("svg");if(!o)throw Error("<svg> tag not found");return o}_toSvgElement(e){let t=this._svgElementFromString(Mn("<svg></svg>")),o=e.attributes;for(let i=0;i<o.length;i++){let{name:m,value:_}=o[i];m!=="id"&&t.setAttribute(m,_)}for(let i=0;i<e.childNodes.length;i++)e.childNodes[i].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[i].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:o}=e,i=o?.withCredentials??!1;if(!this._httpClient)throw Lf();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let m=this._sanitizer.sanitize(Kr.RESOURCE_URL,t);if(!m)throw Wm(t);let _=this._inProgressUrlFetches.get(m);if(_)return _;let $=this._httpClient.get(m,{responseType:"text",withCredentials:i}).pipe(at(te=>Mn(te)),Es(()=>this._inProgressUrlFetches.delete(m)),Fs());return this._inProgressUrlFetches.set(m,$),$}_addSvgIconConfig(e,t,o){return this._svgIconConfigs.set(Qm(e,t),o),this}_addSvgIconSetConfig(e,t){let o=this._iconSetConfigs.get(e);return o?o.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let o=0;o<this._resolvers.length;o++){let i=this._resolvers[o](t,e);if(i)return $f(i)?new Cr(i.url,null,i.options):new Cr(i,null)}}static \u0275fac=function(t){return new(t||n)(Rr(on,8),Rr(Qs),Rr(ke,8),Rr(io))};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function $i(n){return n.cloneNode(!0)}function Qm(n,r){return n+":"+r}function $f(n){return!!(n.url&&n.options)}var Bf=["*"],zf=new re("MAT_ICON_DEFAULT_OPTIONS"),Vf=new re("mat-icon-location",{providedIn:"root",factory:()=>{let n=p(ke),r=n?n.location:null;return{getPathname:()=>r?r.pathname+r.search:""}}}),Zm=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],jf=Zm.map(n=>`[${n}]`).join(", "),Hf=/^url\(['"]?#(.*?)['"]?\)$/,Xm=(()=>{class n{_elementRef=p(ie);_iconRegistry=p(Km);_location=p(Vf);_errorHandler=p(io);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=qe.EMPTY;constructor(){let e=p(new wa("aria-hidden"),{optional:!0}),t=p(zf,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let o=e.childNodes[t];(o.nodeType!==1||o.nodeName.toLowerCase()==="svg")&&o.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(o=>o.length>0);this._previousFontSetClass.forEach(o=>e.classList.remove(o)),t.forEach(o=>e.classList.add(o)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((o,i)=>{o.forEach(m=>{i.setAttribute(m.name,`url('${e}#${m.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(jf),o=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let i=0;i<t.length;i++)Zm.forEach(m=>{let _=t[i],$=_.getAttribute(m),te=$?$.match(Hf):null;if(te){let me=o.get(_);me||(me=[],o.set(_,me)),me.push({name:m,value:te[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,o]=this._splitIconName(e);t&&(this._svgNamespace=t),o&&(this._svgName=o),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(o,t).pipe(ws(1)).subscribe(i=>this._setSvgElement(i),i=>{let m=`Error retrieving icon ${t}:${o}! ${i.message}`;this._errorHandler.handleError(new Error(m))})}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(t,o){t&2&&(T("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),R(o.color?"mat-"+o.color:""),ee("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",Z],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:Bf,decls:1,vars:0,template:function(t,o){t&1&&(Ce(),ge(0))},styles:[`mat-icon,mat-icon.mat-primary,mat-icon.mat-accent,mat-icon.mat-warn{color:var(--mat-icon-color, inherit)}.mat-icon{-webkit-user-select:none;user-select:none;background-repeat:no-repeat;display:inline-block;fill:currentColor;height:24px;width:24px;overflow:hidden}.mat-icon.mat-icon-inline{font-size:inherit;height:inherit;line-height:inherit;width:inherit}.mat-icon.mat-ligature-font[fontIcon]::before{content:attr(fontIcon)}[dir=rtl] .mat-icon-rtl-mirror{transform:scale(-1, 1)}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon{display:block}.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon{margin:auto}
`],encapsulation:2,changeDetection:0})}return n})(),ed=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({imports:[Yt]})}return n})();var Bi=(()=>{class n{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Gf=(n,r,e)=>({index:n,active:r,optional:e});function Uf(n,r){if(n&1&&De(0,2),n&2){let e=f();c("ngTemplateOutlet",e.iconOverrides[e.state])("ngTemplateOutletContext",js(2,Gf,e.index,e.active,e.optional))}}function qf(n,r){if(n&1&&(a(0,"span",7),d(1),l()),n&2){let e=f(2);s(),v(e._getDefaultTextForState(e.state))}}function Jf(n,r){if(n&1&&(a(0,"span",8),d(1),l()),n&2){let e=f(3);s(),v(e._intl.completedLabel)}}function Wf(n,r){if(n&1&&(a(0,"span",8),d(1),l()),n&2){let e=f(3);s(),v(e._intl.editableLabel)}}function Yf(n,r){if(n&1&&(E(0,Jf,2,1,"span",8)(1,Wf,2,1,"span",8),a(2,"mat-icon",7),d(3),l()),n&2){let e=f(2);F(e.state==="done"?0:e.state==="edit"?1:-1),s(3),v(e._getDefaultTextForState(e.state))}}function Qf(n,r){if(n&1&&E(0,qf,2,1,"span",7)(1,Yf,4,2),n&2){let e,t=f();F((e=t.state)==="number"?0:1)}}function Kf(n,r){n&1&&(a(0,"div",4),De(1,9),l()),n&2&&(s(),c("ngTemplateOutlet",r.template))}function Zf(n,r){if(n&1&&(a(0,"div",4),d(1),l()),n&2){let e=f();s(),v(e.label)}}function Xf(n,r){if(n&1&&(a(0,"div",5),d(1),l()),n&2){let e=f();s(),v(e._intl.optionalLabel)}}function eg(n,r){if(n&1&&(a(0,"div",6),d(1),l()),n&2){let e=f();s(),v(e.errorMessage)}}var td=["*"];function tg(n,r){}function rg(n,r){if(n&1&&(ge(0),xe(1,tg,0,0,"ng-template",0)),n&2){let e=f();s(),c("cdkPortalOutlet",e._portal)}}var ng=["animatedContainer"],rd=n=>({steps:n}),nd=n=>({step:n});function og(n,r){n&1&&ge(0)}function ig(n,r){if(n&1&&(a(0,"div",5),De(1,9)(2,6),l()),n&2){let e=f(2),t=Te(6);s(),c("ngTemplateOutlet",e.headerPrefix()),s(),c("ngTemplateOutlet",t)("ngTemplateOutletContext",Q(3,rd,e.steps))}}function ag(n,r){if(n&1&&De(0,6),n&2){let e=f(2),t=Te(6);c("ngTemplateOutlet",t)("ngTemplateOutletContext",Q(2,rd,e.steps))}}function sg(n,r){if(n&1&&(a(0,"div",10,2),De(2,9),l()),n&2){let e=r.$implicit,t=r.$index,o=f(2);R("mat-horizontal-stepper-content-"+o._getAnimationDirection(t)),c("id",o._getStepContentId(t)),T("aria-labelledby",o._getStepLabelId(t))("inert",o.selectedIndex===t?null:""),s(2),c("ngTemplateOutlet",e.content)}}function lg(n,r){if(n&1&&(a(0,"div",3),E(1,ig,3,5,"div",5)(2,ag,1,4,"ng-container",6),a(3,"div",7),O(4,sg,3,6,"div",8,we),l()()),n&2){let e=f();s(),F(e.headerPrefix()?1:2),s(3),A(e.steps)}}function mg(n,r){if(n&1&&De(0,9),n&2){let e=f(2);c("ngTemplateOutlet",e.headerPrefix())}}function dg(n,r){if(n&1&&(a(0,"div",11),De(1,6),a(2,"div",12,2)(4,"div",13)(5,"div",14),De(6,9),l()()()()),n&2){let e=r.$implicit,t=r.$index,o=r.$index,i=r.$count,m=f(2),_=Te(4);s(),c("ngTemplateOutlet",_)("ngTemplateOutletContext",Q(10,nd,e)),s(),ee("mat-stepper-vertical-line",o!==i-1)("mat-vertical-content-container-active",m.selectedIndex===t),T("inert",m.selectedIndex===t?null:""),s(2),c("id",m._getStepContentId(t)),T("aria-labelledby",m._getStepLabelId(t)),s(2),c("ngTemplateOutlet",e.content)}}function cg(n,r){if(n&1&&(a(0,"div",4),E(1,mg,1,1,"ng-container",9),O(2,dg,7,12,"div",11,we),l()),n&2){let e=f();s(),F(e.headerPrefix()?1:-1),s(),A(e.steps)}}function pg(n,r){if(n&1){let e=Y();a(0,"mat-step-header",15),C("click",function(){let o=V(e).step;return j(o.select())})("keydown",function(o){V(e);let i=f();return j(i._onKeydown(o))}),l()}if(n&2){let e=r.step,t=f();ee("mat-horizontal-stepper-header",t.orientation==="horizontal")("mat-vertical-stepper-header",t.orientation==="vertical"),c("tabIndex",t._getFocusIndex()===e.index()?0:-1)("id",t._getStepLabelId(e.index()))("index",e.index())("state",e.indicatorType())("label",e.stepLabel||e.label)("selected",e.isSelected())("active",e.isNavigable())("optional",e.optional)("errorMessage",e.errorMessage)("iconOverrides",t._iconOverrides)("disableRipple",t.disableRipple||!e.isNavigable())("color",e.color||t.color),T("role",t.orientation==="horizontal"?"tab":"button")("aria-posinset",t.orientation==="horizontal"?e.index()+1:null)("aria-setsize",t.orientation==="horizontal"?t.steps.length:null)("aria-selected",t.orientation==="horizontal"?e.isSelected():null)("aria-current",t.orientation==="vertical"&&e.isSelected()?"step":null)("aria-disabled",t.orientation==="vertical"&&e.isSelected()?"true":null)("aria-expanded",t.orientation==="vertical"?e.isSelected():null)("aria-controls",t._getStepContentId(e.index()))("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null)("aria-disabled",e.isNavigable()?null:!0)}}function ug(n,r){n&1&&x(0,"div",17)}function fg(n,r){if(n&1&&(De(0,6),E(1,ug,1,0,"div",17)),n&2){let e=r.$implicit,t=r.$index,o=r.$count;f(2);let i=Te(4);c("ngTemplateOutlet",i)("ngTemplateOutletContext",Q(3,nd,e)),s(),F(t!==o-1?1:-1)}}function gg(n,r){if(n&1&&(a(0,"div",16),O(1,fg,2,5,null,null,we),l()),n&2){let e=r.steps;s(),A(e)}}var Xn=(()=>{class n extends Xa{static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275dir=q({type:n,selectors:[["","matStepLabel",""]],features:[y]})}return n})(),bg=(()=>{class n{changes=new ae;optionalLabel="Optional";completedLabel="Completed";editableLabel="Editable";static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),es=(()=>{class n extends Za{_intl=p(bg);_focusMonitor=p(jr);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=p(_r);e.load(Sn),e.load(wm);let t=p(He);this._intlSubscription=this._intl.changes.subscribe(()=>t.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,t){e?this._focusMonitor.focusVia(this._elementRef,e,t):this._elementRef.nativeElement.focus(t)}_stringLabel(){return this.label instanceof Xn?null:this.label}_templateLabel(){return this.label instanceof Xn?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e=="number"?`${this.index+1}`:e=="edit"?"create":e=="error"?"warning":e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!=="error"}_hasErrorLabel(){return this.state==="error"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-step-header"]],hostAttrs:["role","",1,"mat-step-header"],hostVars:4,hostBindings:function(t,o){t&2&&(R("mat-"+(o.color||"primary")),ee("mat-step-header-empty-label",o._hasEmptyLabel()))},inputs:{state:"state",label:"label",errorMessage:"errorMessage",iconOverrides:"iconOverrides",index:"index",selected:"selected",active:"active",optional:"optional",disableRipple:"disableRipple",color:"color"},features:[y],decls:10,vars:17,consts:[["matRipple","",1,"mat-step-header-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"],[1,"mat-step-icon-content"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-step-label"],[1,"mat-step-text-label"],[1,"mat-step-optional"],[1,"mat-step-sub-label-error"],["aria-hidden","true"],[1,"cdk-visually-hidden"],[3,"ngTemplateOutlet"]],template:function(t,o){if(t&1&&(x(0,"div",0),a(1,"div")(2,"div",1),E(3,Uf,1,6,"ng-container",2)(4,Qf,2,1),l()(),a(5,"div",3),E(6,Kf,2,1,"div",4)(7,Zf,2,1,"div",4),E(8,Xf,2,1,"div",5),E(9,eg,2,1,"div",6),l()),t&2){let i;c("matRippleTrigger",o._getHostElement())("matRippleDisabled",o.disableRipple),s(),R(Vs("mat-step-icon-state-",o.state," mat-step-icon")),ee("mat-step-icon-selected",o.selected),s(2),F(o.iconOverrides&&o.iconOverrides[o.state]?3:4),s(2),ee("mat-step-label-active",o.active)("mat-step-label-selected",o.selected)("mat-step-label-error",o.state=="error"),s(),F((i=o._templateLabel())?6:o._stringLabel()?7:-1,i),s(2),F(o._hasOptionalLabel()?8:-1),s(),F(o._hasErrorLabel()?9:-1)}},dependencies:[Qn,tn,Xm],styles:[`.mat-step-header{overflow:hidden;outline:none;cursor:pointer;position:relative;box-sizing:content-box;-webkit-tap-highlight-color:rgba(0,0,0,0)}.mat-step-header:focus-visible .mat-focus-indicator::before{content:""}.mat-step-header:hover[aria-disabled=true]{cursor:default}.mat-step-header:hover:not([aria-disabled]),.mat-step-header:hover[aria-disabled=false]{background-color:var(--mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));border-radius:var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium))}.mat-step-header.cdk-keyboard-focused,.mat-step-header.cdk-program-focused{background-color:var(--mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));border-radius:var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium))}@media(hover: none){.mat-step-header:hover{background:none}}@media(forced-colors: active){.mat-step-header{outline:solid 1px}.mat-step-header[aria-selected=true] .mat-step-label{text-decoration:underline}.mat-step-header[aria-disabled=true]{outline-color:GrayText}.mat-step-header[aria-disabled=true] .mat-step-label,.mat-step-header[aria-disabled=true] .mat-step-icon,.mat-step-header[aria-disabled=true] .mat-step-optional{color:GrayText}}.mat-step-optional{font-size:12px;color:var(--mat-stepper-header-optional-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-sub-label-error{font-size:12px;font-weight:normal}.mat-step-icon{border-radius:50%;height:24px;width:24px;flex-shrink:0;position:relative;color:var(--mat-stepper-header-icon-foreground-color, var(--mat-sys-surface));background-color:var(--mat-stepper-header-icon-background-color, var(--mat-sys-on-surface-variant))}.mat-step-icon-content{position:absolute;top:50%;left:50%;transform:translate(-50%, -50%);display:flex}.mat-step-icon .mat-icon{font-size:16px;height:16px;width:16px}.mat-step-icon-state-error{background-color:var(--mat-stepper-header-error-state-icon-background-color, transparent);color:var(--mat-stepper-header-error-state-icon-foreground-color, var(--mat-sys-error))}.mat-step-icon-state-error .mat-icon{font-size:24px;height:24px;width:24px}.mat-step-label{display:inline-block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:50px;vertical-align:middle;font-family:var(--mat-stepper-header-label-text-font, var(--mat-sys-title-small-font));font-size:var(--mat-stepper-header-label-text-size, var(--mat-sys-title-small-size));font-weight:var(--mat-stepper-header-label-text-weight, var(--mat-sys-title-small-weight));color:var(--mat-stepper-header-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-label.mat-step-label-active{color:var(--mat-stepper-header-selected-state-label-text-color, var(--mat-sys-on-surface-variant))}.mat-step-label.mat-step-label-error{color:var(--mat-stepper-header-error-state-label-text-color, var(--mat-sys-error));font-size:var(--mat-stepper-header-error-state-label-text-size, var(--mat-sys-title-small-size))}.mat-step-label.mat-step-label-selected{font-size:var(--mat-stepper-header-selected-state-label-text-size, var(--mat-sys-title-small-size));font-weight:var(--mat-stepper-header-selected-state-label-text-weight, var(--mat-sys-title-small-weight))}.mat-step-header-empty-label .mat-step-label{min-width:0}.mat-step-text-label{text-overflow:ellipsis;overflow:hidden}.mat-step-header .mat-step-header-ripple{top:0;left:0;right:0;bottom:0;position:absolute;pointer-events:none}.mat-step-icon-selected{background-color:var(--mat-stepper-header-selected-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-selected-state-icon-foreground-color, var(--mat-sys-on-primary))}.mat-step-icon-state-done{background-color:var(--mat-stepper-header-done-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-done-state-icon-foreground-color, var(--mat-sys-on-primary))}.mat-step-icon-state-edit{background-color:var(--mat-stepper-header-edit-state-icon-background-color, var(--mat-sys-primary));color:var(--mat-stepper-header-edit-state-icon-foreground-color, var(--mat-sys-on-primary))}
`],encapsulation:2,changeDetection:0})}return n})(),hg=(()=>{class n{templateRef=p(et);name;constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["ng-template","matStepperIcon",""]],inputs:{name:[0,"matStepperIcon","name"]}})}return n})(),yg=(()=>{class n{_template=p(et);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["ng-template","matStepContent",""]]})}return n})(),ts=(()=>{class n extends Li{_errorStateMatcher=p(Bi,{skipSelf:!0});_viewContainerRef=p(mt);_isSelected=qe.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(Rn(()=>this._stepper.selectionChange.pipe(at(e=>e.selectedStep===this),st(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new Pr(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,t){let o=this._errorStateMatcher.isErrorState(e,t),i=!!(e&&e.invalid&&this.interacted);return o||i}static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275cmp=u({type:n,selectors:[["mat-step"]],contentQueries:function(t,o,i){if(t&1&&lr(i,Xn,5)(i,yg,5),t&2){let m;J(m=W())&&(o.stepLabel=m.first),J(m=W())&&(o._lazyContent=m.first)}},hostAttrs:["hidden",""],inputs:{color:"color"},exportAs:["matStep"],features:[B([{provide:Bi,useExisting:n},{provide:Li,useExisting:n}]),y],ngContentSelectors:td,decls:1,vars:0,consts:[[3,"cdkPortalOutlet"]],template:function(t,o){t&1&&(Ce(),xe(0,rg,2,1,"ng-template"))},dependencies:[Zn],encapsulation:2,changeDetection:0})}return n})(),rs=(()=>{class n extends Dn{_ngZone=p(pe);_renderer=p(Zt);_animationsDisabled=Jt();_cleanupTransition;_isAnimating=H(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new ar;_icons;animationDone=new P;disableRipple=!1;color;labelPosition="end";headerPosition="top";headerPrefix=Ee(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){this._animationDuration=/^\d+$/.test(e)?e+"ms":e}_animationDuration="";_isServer=!p(Oe).isBrowser;constructor(){super();let t=p(ie).nativeElement.nodeName.toLowerCase();this.orientation=t==="mat-vertical-stepper"?"vertical":"horizontal"}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:t})=>this._iconOverrides[e]=t),this.steps.changes.pipe(Se(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(Se(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e==="0ms"||e==="0s"?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-stepper-animations-enabled"),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask=="function"){let e=!1;this._animatedContainers.changes.pipe(st(null),Se(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?"0ms":this.animationDuration?this.animationDuration:this.orientation==="horizontal"?"500ms":"225ms"}_handleTransitionend=e=>{let t=e.target;if(!t)return;let o=this.orientation==="horizontal"&&e.propertyName==="transform"&&t.classList.contains("mat-horizontal-stepper-content-current"),i=this.orientation==="vertical"&&e.propertyName==="grid-template-rows"&&t.classList.contains("mat-vertical-content-container-active");(o||i)&&this._animatedContainers.find(_=>_.nativeElement===t)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-stepper"],["mat-vertical-stepper"],["mat-horizontal-stepper"],["","matStepper",""]],contentQueries:function(t,o,i){if(t&1&&lr(i,ts,5)(i,hg,5),t&2){let m;J(m=W())&&(o._steps=m),J(m=W())&&(o._icons=m)}},viewQuery:function(t,o){if(t&1&&ve(es,5)(ng,5),t&2){let i;J(i=W())&&(o._stepHeader=i),J(i=W())&&(o._animatedContainers=i)}},hostVars:14,hostBindings:function(t,o){t&2&&(Ne("--mat-stepper-animation-duration",o._getAnimationDuration()),ee("mat-stepper-horizontal",o.orientation==="horizontal")("mat-stepper-vertical",o.orientation==="vertical")("mat-stepper-label-position-end",o.orientation==="horizontal"&&o.labelPosition=="end")("mat-stepper-label-position-bottom",o.orientation==="horizontal"&&o.labelPosition=="bottom")("mat-stepper-header-position-bottom",o.headerPosition==="bottom")("mat-stepper-animating",o._isAnimating()))},inputs:{disableRipple:"disableRipple",color:"color",labelPosition:"labelPosition",headerPosition:"headerPosition",headerPrefix:[1,"headerPrefix"],animationDuration:"animationDuration"},outputs:{animationDone:"animationDone"},exportAs:["matStepper","matVerticalStepper","matHorizontalStepper"],features:[B([{provide:Dn,useExisting:n}]),y],ngContentSelectors:td,decls:7,vars:2,consts:[["stepTemplate",""],["horizontalStepsTemplate",""],["animatedContainer",""],[1,"mat-horizontal-stepper-wrapper"],[1,"mat-vertical-stepper-wrapper"],[1,"mat-horizontal-stepper-header-wrapper"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-horizontal-content-container"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id","class"],[3,"ngTemplateOutlet"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id"],[1,"mat-step"],[1,"mat-vertical-content-container"],["role","region",1,"mat-vertical-stepper-content",3,"id"],[1,"mat-vertical-content"],[3,"click","keydown","tabIndex","id","index","state","label","selected","active","optional","errorMessage","iconOverrides","disableRipple","color"],["aria-orientation","horizontal","role","tablist",1,"mat-horizontal-stepper-header-container"],[1,"mat-stepper-horizontal-line"]],template:function(t,o){if(t&1&&(Ce(),E(0,og,1,0),E(1,lg,6,1,"div",3)(2,cg,4,1,"div",4),xe(3,pg,1,27,"ng-template",null,0,Br)(5,gg,3,0,"ng-template",null,1,Br)),t&2){let i;F(o._isServer?0:-1),s(),F((i=o.orientation)==="horizontal"?1:i==="vertical"?2:-1)}},dependencies:[tn,es],styles:[`.mat-stepper-vertical,.mat-stepper-horizontal{display:block;font-family:var(--mat-stepper-container-text-font, var(--mat-sys-body-medium-font));background:var(--mat-stepper-container-color, var(--mat-sys-surface))}.mat-horizontal-stepper-header-wrapper{align-items:center;display:flex}.mat-horizontal-stepper-header-container{white-space:nowrap;display:flex;align-items:center;flex-grow:1}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container{align-items:flex-start}.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container{order:1}.mat-stepper-horizontal-line{border-top-width:1px;border-top-style:solid;flex:auto;height:0;margin:0 -16px;min-width:32px;border-top-color:var(--mat-stepper-line-color, var(--mat-sys-outline))}.mat-stepper-label-position-bottom .mat-stepper-horizontal-line{margin:0;min-width:0;position:relative;top:calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px)}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before,.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after{border-top-width:1px;border-top-style:solid;content:"";display:inline-block;height:0;position:absolute;width:calc(50% - 20px)}.mat-horizontal-stepper-header{display:flex;overflow:hidden;align-items:center;padding:0 24px;height:var(--mat-stepper-header-height, 72px)}.mat-horizontal-stepper-header .mat-step-icon{margin-right:8px;flex:none}[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon{margin-right:0;margin-left:8px}.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon{margin:0}.mat-horizontal-stepper-header::before,.mat-horizontal-stepper-header::after{border-top-color:var(--mat-stepper-line-color, var(--mat-sys-outline))}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header{padding:calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before,.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after{top:calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px)}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header{box-sizing:border-box;flex-direction:column;height:auto}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after{right:0}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before{left:0}[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before,[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after{display:none}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon{margin-right:0;margin-left:0}.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label{padding:16px 0 0 0;text-align:center;width:100%}.mat-vertical-stepper-header{display:flex;align-items:center;height:24px;padding:calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px}.mat-vertical-stepper-header .mat-step-icon{margin-right:12px}[dir=rtl] .mat-vertical-stepper-header .mat-step-icon{margin-right:0;margin-left:12px}.mat-horizontal-stepper-wrapper{display:flex;flex-direction:column}.mat-horizontal-stepper-content{visibility:hidden;overflow:hidden;outline:0;height:0}.mat-stepper-animations-enabled .mat-horizontal-stepper-content{transition:transform var(--mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous{transform:translate3d(-100%, 0, 0)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next{transform:translate3d(100%, 0, 0)}.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current{visibility:visible;transform:none;height:auto}.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current{overflow:visible}.mat-horizontal-content-container{overflow:hidden;padding:0 24px 24px 24px}@media(forced-colors: active){.mat-horizontal-content-container{outline:solid 1px}}.mat-stepper-header-position-bottom .mat-horizontal-content-container{padding:24px 24px 0 24px}.mat-vertical-content-container{display:grid;grid-template-rows:0fr;grid-template-columns:100%;margin-left:36px;border:0;position:relative}.mat-stepper-animations-enabled .mat-vertical-content-container{transition:grid-template-rows var(--mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1)}.mat-vertical-content-container.mat-vertical-content-container-active{grid-template-rows:1fr}.mat-step:last-child .mat-vertical-content-container{border:none}@media(forced-colors: active){.mat-vertical-content-container{outline:solid 1px}}[dir=rtl] .mat-vertical-content-container{margin-left:0;margin-right:36px}@supports not (grid-template-rows: 0fr){.mat-vertical-content-container{height:0}.mat-vertical-content-container.mat-vertical-content-container-active{height:auto}}.mat-stepper-vertical-line::before{content:"";position:absolute;left:0;border-left-width:1px;border-left-style:solid;border-left-color:var(--mat-stepper-line-color, var(--mat-sys-outline));top:calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));bottom:calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2))}[dir=rtl] .mat-stepper-vertical-line::before{left:auto;right:0}.mat-vertical-stepper-content{overflow:hidden;outline:0;visibility:hidden}.mat-stepper-animations-enabled .mat-vertical-stepper-content{transition:visibility var(--mat-stepper-animation-duration, 0) linear}.mat-vertical-content-container-active>.mat-vertical-stepper-content{visibility:visible}.mat-vertical-content{padding:0 24px 24px 24px}
`],encapsulation:2,changeDetection:0})}return n})(),od=(()=>{class n extends Gm{static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275dir=q({type:n,selectors:[["button","matStepperNext",""]],hostAttrs:[1,"mat-stepper-next"],hostVars:1,hostBindings:function(t,o){t&2&&Re("type",o.type)},features:[y]})}return n})(),id=(()=>{class n extends Um{static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275dir=q({type:n,selectors:[["button","matStepperPrevious",""]],hostAttrs:[1,"mat-stepper-previous"],hostVars:1,hostBindings:function(t,o){t&2&&Re("type",o.type)},features:[y]})}return n})(),ad=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({providers:[Bi],imports:[Vm,qm,ed,Ni,rs,es,Yt]})}return n})();function _g(n,r){n&1&&(a(0,"button",4),d(1,"Back"),l())}function Cg(n,r){if(n&1&&(a(0,"mat-step",2),x(1,"preforms-field-group",6),a(2,"div"),E(3,_g,2,0,"button",4),a(4,"button",7),d(5,"Next"),l()()()),n&2){let e=r.$implicit,t=r.$index,o=f();c("stepControl",o.formGroup(e.key))("label",e.label),s(),c("fields",e.fields)("control",o.formGroup(e.key)),s(2),F(t?3:-1)}}function xg(n,r){n&1&&d(0,"Done")}var Qt=class extends S{formGroup(r){return this.control.get(r)}};h(Qt,"\u0275fac",(()=>{let r;return function(t){return(r||(r=w(Qt)))(t||Qt)}})()),h(Qt,"\u0275cmp",u({type:Qt,selectors:[["app-wizard-field"]],features:[y],decls:13,vars:1,consts:[["stepper",""],["orientation","vertical",3,"linear"],[3,"stepControl","label"],["matStepLabel",""],["matButton","","matStepperPrevious",""],["matButton","",3,"click"],[3,"fields","control"],["matButton","","matStepperNext",""]],template:function(e,t){if(e&1){let o=Y();a(0,"mat-stepper",1,0),O(2,Cg,6,5,"mat-step",2,se),a(4,"mat-step"),xe(5,xg,1,0,"ng-template",3),a(6,"p"),d(7,"You are now done."),l(),a(8,"div")(9,"button",4),d(10,"Back"),l(),a(11,"button",5),C("click",function(){V(o);let m=Te(1);return j(m.reset())}),d(12,"Reset"),l()()()()}e&2&&(c("linear",!0),s(2),A(t.field.fields))},dependencies:[Bm,$m,ad,ts,Xn,rs,od,id,fe],encapsulation:2})),Qt=M([D({component:"wizard"})],Qt);var zi=class extends Ye{component="wizard";fields;constructor(r){super(r),this.fields=r.fields}};var Vi=class n{formChange=new P;fields=[new zi({fields:[new tr({key:"profile",description:"Fill out your name",fields:[new z({key:"name",placeholder:"Last name, First name",required:!0})]}),new tr({key:"shipping",description:"Fill out your address",fields:[new z({key:"address",placeholder:"Ex. 1 Main St, New York, NY",required:!0})]})]})];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-extensible-form-wizard"]],outputs:{formChange:"formChange"},features:[B([oe,Qt])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var sd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var ld=`import { Component } from '@angular/core';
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
`;var md=`<mat-stepper #stepper [linear]="true" orientation="vertical">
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
`;var dd=`import { FieldGroup, FieldWrapper, FieldWrapperConfig } from '@preforms/ts';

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
`;var cd={id:"extensible-wizard",title:"Wizard Form",description:"Demonstrates how the form engine can be extended with custom fields. This example implements a WizardField component that renders multi-step form sections.",category:"Examples",component:Vi,assets:[{label:"TS",language:"typescript",content:sd},{label:"wizard.component.ts",language:"typescript",content:ld},{label:"wizard.component.html",language:"html",content:md},{label:"wizard.field.ts",language:"typescript",content:dd}]};var pd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var ji=class n{formChange=new P;fields=[new _e({key:"product",label:"Select Product",options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]}),new z({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new be({key:"productA_quantity",label:"Quantity",min:1,value:1}),new X];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-dynamic-form-fetch"]],outputs:{formChange:"formChange"},features:[B([oe,{provide:pr,useValue:r=>{let e=r.split("/").pop(),t=new _e({key:"product",label:"Select Product",value:e,options:[{label:"Product A",value:"productA"},{label:"Product B",value:"productB"}],triggers:[{on:"change",do:"fetch",fetchUrl:"/api/forms/$value",mode:"replace"}]});return e==="productA"?ce([t,new z({key:"productA_feature",label:"Feature A",placeholder:"Enter feature A",required:!0}),new be({key:"productA_quantity",label:"Quantity",min:1,value:1})]):e==="productB"?ce([t,new z({key:"productB_color",label:"Color",placeholder:"Enter color",required:!0}),new be({key:"productB_units",label:"Units",min:1,value:1})]):ce([])}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var ud={id:"dynamic-select-fetch",title:"Fetch Form",description:`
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
  `,category:"Reactivity & Validation",component:ji,assets:[{label:"TS",language:"typescript",content:pd}]};var Hi=class n{formChange=new P;fields=[new z({key:"username",placeholder:"Username",required:!0}),new rt({key:"email",placeholder:"you@example.com"}),new nt({key:"password",hint:"At least 8 characters"}),new be({key:"age",min:1,max:120}),new _e({key:"language",options:[new We({value:"en",label:"English"}),new We({value:"es",label:"Spanish"})]}),new Oo({key:"code",label:"Verification code",length:6}),new Po({key:"score",label:"Score",max:5}),new Do({key:"price",label:"Price",currency:"EUR",min:0}),new So({key:"mobile",label:"Mobile",defaultCountry:"CY"}),new _e({key:"interests",label:"Interests",multiple:!0,chips:!0,value:["music"],options:["music","sport","travel"]}),new To("notifications",["email","sms"],["email"]),new Ie({type:"range",key:"volume",min:0,max:100}),new Ie({type:"file",key:"upload"}),new tt({key:"bio",placeholder:"Short bio",maxLength:280}),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-form-fields"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var fd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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
      value: ['music'] as any,
      options: ['music', 'sport', 'travel'],
    }),
    new CheckboxGroup('notifications', ['email', 'sms'], ['email']),
    new InputField({ type: 'range', key: 'volume', min: 0, max: 100 }),
    new InputField({ type: 'file', key: 'upload' }),
    new Textarea({ key: 'bio', placeholder: 'Short bio', maxLength: 280 }),
    new Submit('Save'),
  ];

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var gd={id:"form-fields",title:"Form Fields Reference",description:"Shows all built-in fields with quick examples for each type.",category:"Form Fields",component:Hi,assets:[{label:"TS",language:"typescript",content:fd}]};var bd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var hd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
`;var Gi=class n{formChange=new P;fields=[new nt({hint:"At least 8 characters. Use a mix of letters and numbers.",minLength:8,autocomplete:"off",icons:[{name:"\u{1F3B2}",side:"left",action:"generatePassword",title:"Generate a random password"},{name:"\u{1F511}",side:"left",expressions:["field.type = field.type === 'text' ? 'password' : 'text'","icon.name = field.type === 'text' ? '\u{1F441}\uFE0F' : '\u{1F511}'"]}]}),new be({key:"amount",value:0,min:0,icons:[{name:"\u2795",side:"left",expressions:["field.value++"]},{name:"\u2796",side:"right",expressions:["field.value--"]}]}),new z({key:"search",icons:[{name:"\u274C",side:"left",expressions:["field.value = null"],visible:"field.value"}]}),new z({key:"SKU",placeholder:"Enter unique product SKU",icons:[{name:"\u2139\uFE0F",side:"left",command:"show-modal",commandfor:"sku-info"}]}),new br({key:"sku-info",disabled:!0,closeBtn:!0,width:"400px",height:"350px",fields:[new Ue("What is SKU?",2),new gr(`A SKU is a unique identifier for each product in your inventory. 
           It helps you track stock, manage orders, and avoid duplicate listings.`),new Ue("Tips for creating SKUs:",3),new Jo(["Keep it short and consistent (e.g., EB-AP-2026)","Avoid spaces or special characters","Use a pattern that reflects product type or brand"])]}),new z({key:"name",icons:[{name:"\u{1F524}",side:"right",action:"uppercase",title:"Uppercase text"}]}),new z({key:"company",label:"Company",description:"Shown on your invoices.",hint:"You can change this later.",icons:[{name:"\u{1F3E2}",side:"left",slot:"label"},{name:"\u26A0\uFE0F",side:"right",slot:"label",title:"Required for invoicing"},{name:"\u{1F4C4}",side:"left",slot:"description"},{name:"\u{1F4A1}",side:"left",slot:"hint"}]}),new X];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-icons-form"]],outputs:{formChange:"formChange"},features:[B([vi()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var yd={id:"icons-fields",title:"Icons & Input Actions",description:`
Demonstrates interactive field icons. Includes:
- Password show/hide and generate buttons
- Number increment/decrement icons
- Clearable text field
- Info icon triggering a dialog
- Plain icons beside a label, description and hint
- Custom event triggers
`,category:"Form Fields",component:Gi,assets:[{label:"TS",language:"typescript",content:bd},{label:"App Config",language:"typescript",content:hd}]};var Ui=class extends de{constructor(r){super({component:"editor",key:r})}};var qi=class n{formChange=new P;fields=[new Ui("blogContent"),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-lazy-loading"]],outputs:{formChange:"formChange"},decls:1,vars:1,consts:[[2,"max-width","none",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var vd=`import { Component, EventEmitter, Output } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { Submit } from '@preforms/ts/buttons';
import { EditorField } from './editor';

@Component({
  selector: 'app-lazy-loading',
  template: \` <preforms style="max-width: none" (submittedData)="logData($event)" [fields]="fields" /> \`,
  imports: [Preforms],
})
export class LazyLoadingFieldsComponent {
  @Output() formChange = new EventEmitter<any>();
  fields = [new EditorField('blogContent'), new Submit('Save')];
  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var _d=`import { DOCUMENT } from '@angular/common';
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
}`;var Cd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
`;var xd={id:"lazy-loading-fields",title:"Lazy Loaded Fields",description:"Demonstrates lazy-loading custom fields. The editor field component is loaded only when required.",category:"Extensibility",component:qi,assets:[{label:"TS",language:"typescript",content:vd},{label:"editor.component.ts",language:"typescript",content:_d},{label:"app.config.ts",language:"typescript",content:Cd}]};var Ag=(n,r)=>r.id;function Rg(n,r){if(n&1&&(N(0,"p",3),d(1),L()),n&2){let e=r.$implicit;s(),Xr("",e.id,": ",e.message)}}function Ng(n,r){n&1&&(N(0,"p",4),d(1,"none"),L())}function Lg(n,r){n&1&&(N(0,"details",7)(1,"summary"),d(2,"The JSON"),L(),N(3,"pre",9),d(4),L()()),n&2&&(s(4),v(r))}function $g(n,r){if(n&1&&(N(0,"p",8),d(1),L()),n&2){let e=r.$implicit;s(),v(e)}}function Bg(n,r){n&1&&(N(0,"p",4),d(1,"empty (is "),N(2,"code"),d(3,"[debug]"),L(),d(4," on?)"),L())}function zg(n,r){if(n&1){let e=Y();N(0,"section",0)(1,"h3"),d(2,"State"),L(),N(3,"p",1),d(4),L(),N(5,"h3"),d(6,"Value"),L(),N(7,"pre",2),d(8),Je(9,"json"),L(),N(10,"h3"),d(11,"Errors"),L(),O(12,Rg,2,2,"p",3,Ag,!1,Ng,2,0,"p",4),N(15,"h3"),d(16,"Form"),L(),N(17,"p")(18,"button",5),so("click",function(){V(e);let o=f();return j(o.exportForm())}),d(19," Copy form as JSON "),L(),N(20,"span",6),d(21),L()(),E(22,Lg,5,1,"details",7),N(23,"h3"),d(24,"Trigger log"),L(),O(25,$g,2,1,"p",8,se,!1,Bg,5,0,"p",4),L()}if(n&2){let e,t=r,o=f();s(4),zs(" valid: ",t.state.valid()," \xB7 dirty: ",t.state.dirty()," \xB7 touched: ",t.state.touched()," \xB7 pending: ",t.state.pending()," "),s(4),v(er(9,9,t.state.value())),s(4),A(t.state.errors()),s(9),v(o.exportStatus()),s(),F((e=o.exported())?22:-1,e),s(3),A(o.log())}}var Ji=class n{form=H(void 0);set for(r){this.form.set(r)}exported=H("");exportStatus=H("");formJson(){return JSON.stringify(this.form()?.fields??[],null,2)}async exportForm(){let r=this.formJson();this.exported.set(r);try{await navigator.clipboard.writeText(r),this.exportStatus.set("Copied")}catch{this.exportStatus.set("Copy failed: select the JSON below")}}log=je(()=>[...this.form()?.traces()??[]].reverse().map(Vg));static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["preforms-debug"]],inputs:{for:"for"},decls:1,vars:1,consts:[["aria-label","Form debug panel",1,"preforms-debug"],[1,"preforms-debug-state"],[1,"preforms-debug-value"],[1,"preforms-debug-error"],[1,"preforms-debug-none"],["type","button",1,"preforms-debug-export",3,"click"],["role","status",1,"preforms-debug-export-status"],[1,"preforms-debug-export-details"],[1,"preforms-debug-trace"],[1,"preforms-debug-json"]],template:function(e,t){if(e&1&&E(0,zg,28,11,"section",0),e&2){let o;F((o=t.form())?0:-1,o)}},dependencies:[co],styles:[".preforms-debug[_ngcontent-%COMP%]{font:12px/1.4 ui-monospace,monospace;padding:.5rem;border:1px dashed currentColor}.preforms-debug[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:.5rem 0 .25rem;font-size:12px}.preforms-debug[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .preforms-debug[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;white-space:pre-wrap}"],changeDetection:0})};function Vg(n){let r=n.target?`(${(Array.isArray(n.target)?n.target:[n.target]).join(", ")})`:"";return`${n.fieldId||"(form)"} ${n.event} \u2192 ${n.trigger?`${n.trigger}: `:""}${n.action}${r} \xB7 ${n.outcome}`}function jg(n,r){if(n&1&&x(0,"preforms-debug",4),n&2){f();let e=Te(4);c("for",e)}}var Wi=class n{showDebug=!1;formChange=new P;fields=[new be({key:"id",value:2316,hidden:!0}),new _n({src:"chickengarlic.jpg",width:"400px"}),new Ue("Garlic Knot Chicken Breasts"),new Ue("$9.34 \u{1F3F7}\uFE0F",2),new gr("Tender chicken breast with garlic, rosemary, and a hint of lemon."),new rr({label:"Sides Dish",className:"preforms-card",icons:[{name:"\u{1F957}",side:"left",slot:"label"}],fields:[new pn({key:"side",label:"",options:[new We({value:"na",label:"No Side",description:"$0.00"}),new We({value:"fries",label:"Fries",description:"$5.00"}),new We({value:"rice",label:"Rice",description:"$4.50"})],required:!0})]}),new rr({label:"Cutlery",className:"preforms-card",icons:[{name:"\u{1F374}",side:"left",slot:"label"}],fields:[new Mr({key:"cutlery",label:"Add cutlery"})]}),new rr({label:"Notes",className:"preforms-card",icons:[{name:"\u{1F4DD}",side:"left",slot:"label"}],fields:[new tt({key:"notes",label:"",aria:{"aria-label":"Notes"},placeholder:"it may not be possible to meet all requests"})]}),new Wo,new ot({position:"space-between",fields:[new be({key:"amount",label:"",aria:{"aria-label":"Quantity"},value:1,readonly:!0,min:1,max:5,icons:[{name:"\u2795",side:"left",action:"increment"},{name:"\u2796",side:"right",action:"decrement"}],className:"amount-control"}),new X({label:"Add $9.34",className:"order-btn",triggers:[{on:"change",do:"fetch",fetchUrl:"/api/calculate-price?amount={amount}&side={side}",source:["side","amount"],mode:"patch"}]})]})];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-order-form-demo"]],outputs:{formChange:"formChange"},features:[B([vi(),{provide:pr,useValue:r=>{let e=new URLSearchParams(r.split("?")[1]),t=Number(e.get("amount")??1),o=e.get("side"),_=(9.34+({fries:5,rice:4.5}[o]??0))*t;return ce([{label:`Add $${_.toFixed(2)}`}])}}])],decls:6,vars:3,consts:[["form",""],[1,"debug-toggle"],["type","checkbox",3,"change"],["className","product-form",3,"submittedData","fields","debug"],[3,"for"]],template:function(e,t){e&1&&(a(0,"label",1)(1,"input",2),C("change",function(){return t.showDebug=!t.showDebug}),l(),d(2," Show the debug panel "),l(),a(3,"preforms",3,0),C("submittedData",function(i){return t.logData(i)}),l(),E(5,jg,1,1,"preforms-debug",4)),e&2&&(s(3),c("fields",t.fields)("debug",t.showDebug),s(2),F(t.showDebug?5:-1))},dependencies:[U,Ji],styles:[`.product-form{max-width:400px;--preforms-icon-gap: .6rem;--preforms-choice-pad: .4rem .6rem;--preforms-choice-checked: var(--indigo-dim)}.product-form .amount-control{--preforms-focus-outline: none;border:1px solid var(--indigo);border-radius:25px}.product-form .amount-control:focus-within{box-shadow:0 0 0 3px var(--indigo-dim)}.product-form .amount-control .preforms-input{width:50px;border:0;background:none;text-align:center}.product-form .amount-control .preforms-input::-webkit-inner-spin-button{appearance:none}.product-form .amount-control button{height:100%;padding:.4rem}.product-form .amount-control button:active{scale:.8}.product-form .preforms-row-item:has(.order-btn){min-width:10rem}.product-form button.order-btn{width:100%;padding:.6rem 2rem;border-radius:25px;font-weight:700}
`],encapsulation:2})};var wd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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

  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Ed=`.product-form {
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
`;var Fd=`import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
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
`;var kd={id:"order-form",title:"Order Form",description:`
  Modern product/order form demo built with @preforms/angular featuring:

  - live price recalculation
  - dynamic submit button text
  - quantity stepper with emoji buttons
  - conditional field visibility/logic
  - fieldsets, rows & dividers
  - product image + rich typography
  - fully declarative field & layout definition

  No handwritten template HTML or reactive forms boilerplate \u2014 everything is defined in clean TypeScript objects.
  `,component:Wi,category:"Examples",assets:[{label:"TS",language:"typescript",content:wd},{label:"SCSS",language:"css",content:Ed},{label:"App Config",language:"typescript",content:Fd}]};var Md=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Yi=class n{formChange=new P;fields=[new _e({key:"room",value:"king",label:"Choose a room",options:["king","queen","junior"],required:!0,triggers:[{on:"change",do:"update",state:{hidden:!0},target:["king-title","queen-title","junior-title","king-description","queen-description","junior-description"]},{on:"change",do:"update",state:{hidden:!1},target:["$value-title","$value-description"]}]}),new dt({label:"Room Details"}),new Ue({value:"King Room",id:"king-title"},2),new Ue({value:"Queen Room",hidden:!0,id:"queen-title"},2),new Ue({value:"Junior Room",hidden:!0,id:"junior-title"},2),new gr({value:`A majestic retreat designed for travelers who appreciate space and elegance. 
The King Room features a sprawling bed fit for royalty, panoramic city views, 
and an oversized lounge area perfect for relaxing after a day of adventure.`,id:"king-description"}),new gr({value:`Comfort meets sophistication in the Queen Room. Cozy yet stylish, 
it boasts a plush queen-sized bed, ambient lighting, and curated decor.`,hidden:!0,id:"queen-description"}),new gr({value:`The Junior Room is compact but clever. Smart furniture and quirky 
design touches make it perfect for travelers who want efficiency with style.`,hidden:!0,id:"junior-description"}),new X("Book Room")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-room-selection"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var Td={id:"room-selection",title:"Dynamic Content",description:"Shows how triggers can dynamically reveal content based on a selected value. Selecting a room type displays the corresponding title and description.",category:"Reactivity & Validation",component:Yi,assets:[{label:"TS",language:"typescript",content:Md}]};var Id=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();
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
  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Qi=class n{formChange=new P;fields=[new z({key:"username",hint:"3-30 characters. No spaces.",minLength:3,maxLength:30,pattern:["^[a-zA-Z0-9_]+$","letters, numbers, underscore only"],required:!0}),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-validation-form"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var Sd={id:"simple-validation-form",title:"Simple validation",description:"A text field with required, minimum and maximum length and a pattern rule, each with its own error message.",component:Qi,category:"Form Fields",assets:[{label:"TS",language:"typescript",content:Id}]};var Dd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
      }),
      new InputField({
        type: 'number',
        key: 'hp',
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'attack',
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new InputField({
        type: 'number',
        key: 'defense',
        value: 0,
        className: 'indicator',
        readonly: true,
      }),
      new NumberField({
        key: 'hit',
        readonly: true,
        className: 'hit',
      }),
      new OutputField({
        key: 'damage',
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    console.log(data);

    // this.formChange.emit(data);
  }
}
`;function Yg(n,r){return Math.floor(Math.random()*(r-n+1))+n}function Pd(n,r="$value",e="back_default"){return new tr({key:n,hidden:!0,fields:[new _n({src:"",key:"image"}),new Ie({type:"number",key:"hp",value:0,className:"indicator",readonly:!0}),new Ie({type:"number",key:"attack",value:0,className:"indicator",readonly:!0}),new Ie({type:"number",key:"defense",value:0,className:"indicator",readonly:!0}),new be({key:"hit",readonly:!0,className:"hit"}),new fr({key:"damage",calculation:`
        ${n}.hit ? Number(${n}.defense) - Number(${n}.hit) : 0`,for:["p1","p2"]})],triggers:[{on:"select",do:"fetch",fetchUrl:r,source:"pokemon",mode:"patch",projection:{target:"value",select:{hp:"stats[0].base_stat",attack:"stats[1].base_stat",defense:"stats[2].base_stat",image:`sprites.other.showdown.${e}`}}},{on:"select",do:"update",state:{hidden:!1}}]})}var Ki=class n{formChange=new P;fields=[new fr({key:"score",calculation:"Number(p1.damage) > Number(p2.damage)",for:["p1","p2"],hidden:!0}),new br({key:"popup",fields:[],triggers:[{on:"change",do:"update",state:{fields:[new Ue("You win!")]},condition:!0,source:"score"},{on:"change",do:"update",state:{fields:[new Ue("You lose!")]},condition:!1,source:"score"}]}),new Ye({className:"grid",fields:[new dt({label:"Player"}),new dt({label:"Enemy"}),Pd("p1"),Pd("p2","https://pokeapi.co/api/v2/pokemon/"+Yg(1,151),"front_default")]}),new dt({label:"Play!"}),new _e({key:"type",label:"Select Pokemon Type",options:[],triggers:[{on:"init",do:"fetch",fetchUrl:"https://pokeapi.co/api/v2/type/",mode:"patch",projection:{target:"options",select:{value:"url",label:"name"},source:"results"}}]}),new _e({key:"pokemon",label:"Select Pokemon",hidden:!0,options:[],triggers:[{on:"change",source:"type",do:"fetch",fetchUrl:"$value",mode:"patch",projection:{target:"options",select:{value:"pokemon.url",label:"pokemon.name"},source:"pokemon"}},{on:"select",source:"type",do:"update",state:{hidden:!1}}]}),new Ge({type:"button",label:"Attack!",hidden:!0,className:"primary",triggers:[{on:"select",source:"pokemon",do:"update",state:{hidden:!1}},{on:"click",do:"update",state:{value:{hit:"p1.attack"}},target:["p2"]},{on:"click",do:"update",state:{value:{hit:"p2.attack"}},target:["p1"]},{on:"click",do:"openDialog",target:"popup",debounce:500}]})];logData(r){console.log(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-dynamic-form-fetch-remote"]],outputs:{formChange:"formChange"},features:[B([oe,{provide:pr,useValue:r=>ys(fetch(r).then(e=>e.json()))}])],decls:1,vars:1,consts:[["className","pokemon",3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],styles:[`.pokemon .grid{max-width:400px;padding:20px;display:grid;grid-template-areas:"a a" "b b";gap:10px;grid-auto-rows:40px 300px;align-items:end}.pokemon .hit .preforms-input-field{all:unset}.pokemon .indicator .preforms-input-field{max-width:100%}.pokemon .primary{background-color:#fb0;padding:.6rem 2rem;border:1px solid #cfd6e3;border-radius:25px;font-weight:700;margin-top:30px;display:inline-block}
`],encapsulation:2})};var Od={id:"dynamic-select-fetch-remote",title:"Pokemon Game",description:`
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
  
  `,category:"Examples",component:Ki,assets:[{label:"TS",language:"typescript",content:Dd}]};var Qg=(n,r)=>r.label,Kg=(n,r)=>r.name;function Zg(n,r){if(n&1){let e=Y();a(0,"button",7),C("click",function(){let o=V(e).$implicit,i=f();return j(i.apply(o))}),d(1),l()}if(n&2){let e=r.$implicit,t=f();ee("active",e===t.active),s(),ne(" ",e.label," ")}}function Xg(n,r){if(n&1){let e=Y();a(0,"label")(1,"code"),d(2),l(),a(3,"input",8),C("input",function(o){let i=V(e).$implicit,m=f();return j(m.set(i.name,o.target.value))}),l()()}if(n&2){let e=r.$implicit,t=f();s(2),v(e.name),s(),c("placeholder",e.fallback)("value",t.values[e.name]||"")}}var Ad=[{label:"System dark",scheme:"dark",tokens:{}},{label:"System light",scheme:"light",tokens:{}},{label:"Violet",scheme:"light",tokens:{"--preforms-accent":"#7c3aed","--preforms-on-accent":"#ffffff","--preforms-field":"#f5f3ff","--preforms-border":"#c4b5fd","--preforms-muted":"#6d28d9","--preforms-surface":"#ede9fe"}},{label:"Compact, square",scheme:"dark",tokens:{"--preforms-radius":"0","--preforms-gap":"0.5rem","--preforms-control-pad":"0.25rem","--preforms-pill-radius":"0"}}],eb=[{name:"--preforms-border",fallback:"currentColor 25%"},{name:"--preforms-radius",fallback:"0.5rem"},{name:"--preforms-field",fallback:"Field"},{name:"--preforms-surface",fallback:"Canvas"},{name:"--preforms-muted",fallback:"currentColor 60%"},{name:"--preforms-danger",fallback:"#dc2626"},{name:"--preforms-accent",fallback:"AccentColor"},{name:"--preforms-on-accent",fallback:"AccentColorText"},{name:"--preforms-gap",fallback:"1rem"},{name:"--preforms-control-pad",fallback:"0.5rem"},{name:"--preforms-array-pad",fallback:"0.5rem"},{name:"--preforms-dialog-radius",fallback:"var(--preforms-radius)"},{name:"--preforms-dialog-width",fallback:"min(90vw, 500px)"},{name:"--preforms-pill-radius",fallback:"999px"},{name:"--preforms-backdrop",fallback:"rgb(0 0 0 / 0.45)"},{name:"--preforms-shadow",fallback:"0 8px 24px rgb(0 0 0 / 0.2)"},{name:"--preforms-font-size-sm",fallback:"0.85rem"},{name:"--preforms-line-height",fallback:"1.4"}],Zi=class n{formChange=new P;presets=Ad;tokens=eb;active=Ad[0];scheme="dark";values={};fields=[new rr({label:"Account",fields:[new ot([new z({key:"name",label:"Name",description:"As shown on your profile",required:!0}),new _e({key:"plan",label:"Plan",options:[new We({value:"free",label:"Free"}),new We({value:"pro",label:"Pro"})]})]),new z({key:"email",label:"Email",hint:"Required: leave it empty and submit to see the invalid state",required:!0}),new tt({key:"notes",label:"Notes",rows:3}),new Mr({key:"news",label:"Send me product news"})]}),new dt({label:"Actions"}),new ot([new Ge({type:"button",label:"Open dialog",command:"show-modal",commandfor:"theme-dialog"}),new X("Save")]),new br({id:"theme-dialog",width:"420px",height:"240px",closeBtn:!0,fields:[new tt({key:"comment",label:"Comment",rows:3}),new ot([new X("Save")])]})];apply(r){this.active=r,this.scheme=r.scheme,this.values=g({},r.tokens)}set(r,e){let t=k(g({},this.values),{[r]:e});e.trim()||delete t[r],this.values=t,this.active=void 0}setCount(){return Object.keys(this.values).length}scopeStyle(){let r=Object.fromEntries(this.tokens.map(e=>[e.name,"initial"]));return g(g({"color-scheme":this.scheme},r),this.values)}css(){let r=Object.entries(this.values).map(([e,t])=>`  ${e}: ${t};`);return`.my-theme {
  color-scheme: ${this.scheme};${r.length?`
`+r.join(`
`):""}
}`}logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-theming"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:13,vars:5,consts:[[1,"presets"],["type","button",3,"active"],[1,"scope"],[3,"submittedData","fields"],[1,"editor"],[1,"grid"],[1,"css"],["type","button",3,"click"],[3,"input","placeholder","value"]],template:function(e,t){e&1&&(a(0,"div",0),O(1,Zg,2,3,"button",1,Qg),l(),a(3,"div",2)(4,"preforms",3),C("submittedData",function(i){return t.logData(i)}),l()(),a(5,"details",4)(6,"summary"),d(7),l(),a(8,"div",5),O(9,Xg,4,3,"label",null,Kg),l()(),a(11,"pre",6),d(12),l()),e&2&&(s(),A(t.presets),s(2),mr(t.scopeStyle()),s(),c("fields",t.fields),s(3),ne("Edit tokens (",t.setCount()," set)"),s(2),A(t.tokens),s(3),v(t.css()))},dependencies:[U],styles:[`app-theming{display:block}app-theming .presets{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem}app-theming .presets button{padding:.35rem .75rem;border:1px solid var(--border);border-radius:6px;background:transparent;color:var(--body);font:inherit;cursor:pointer}app-theming .presets button.active{border-color:var(--indigo);color:var(--indigo)}app-theming .scope{padding:1.25rem;border:1px solid var(--border);border-radius:10px;background:Canvas;color:CanvasText}app-theming .scope .preforms-input,app-theming .scope .preforms-textarea{width:100%;min-width:0}app-theming .editor{margin-top:1rem}app-theming .editor .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(18rem,1fr));gap:.5rem 1rem;margin-top:.75rem}app-theming .editor label{display:flex;flex-direction:column;gap:.2rem;font-size:.8rem;color:var(--muted)}app-theming .editor input{padding:.35rem .5rem;border:1px solid var(--border);border-radius:6px;background:var(--ink);color:var(--body);font:inherit}app-theming .css{margin:1rem 0 0;padding:.75rem 1rem;border-radius:8px;background:var(--ink);color:var(--body);font-family:var(--mono);font-size:.8rem;white-space:pre-wrap}
`],encapsulation:2})};var Rd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var Nd={id:"theming",title:"Theming",description:"Native fields read a set of `--preforms-*` CSS custom properties. Every token has a\nsystem-colour fallback, so a form with no tokens set follows `color-scheme` (light or dark).\nTokens are never declared by the library: set them on any ancestor, so one form can be themed\ndifferently from another. Try the presets below, or edit individual tokens.\n\n| Token | Used for | Fallback |\n| --- | --- | --- |\n| `--preforms-border` | control/fieldset borders, array item outlines, dividers | `color-mix(in srgb, currentColor 25%, transparent)` |\n| `--preforms-radius` | inputs, buttons, array items | `0.5rem` |\n| `--preforms-field` | recessed background of input/select/textarea | `Field` |\n| `--preforms-surface` | raised areas: dialog panel, details body | `Canvas` |\n| `--preforms-muted` | labels, hints, descriptions, divider labels, array move buttons | `color-mix(in srgb, currentColor 60%, transparent)` |\n| `--preforms-danger` | `.preforms-field-error`, invalid borders | `#dc2626` |\n| `--preforms-accent` | focus ring, primary button, checked controls | `AccentColor` |\n| `--preforms-on-accent` | text on accent | `AccentColorText` |\n| `--preforms-gap` | space between fields, inside groups and rows | `1rem` |\n| `--preforms-control-pad` | padding inside inputs | `0.5rem` |\n| `--preforms-array-pad` | padding inside array items | `0.5rem` |\n| `--preforms-dialog-radius` | dialog corners | `var(--preforms-radius)` |\n| `--preforms-dialog-width` | dialog max-width | `min(90vw, 500px)` |\n| `--preforms-pill-radius` | dialog close button | `999px` |\n| `--preforms-backdrop` | dialog `::backdrop` | `rgb(0 0 0 / 0.45)` |\n| `--preforms-shadow` | dialog | `0 8px 24px rgb(0 0 0 / 0.2)` |\n| `--preforms-font-size-sm` | hints, descriptions, labels, divider labels | `0.85rem` |\n| `--preforms-line-height` | hints, descriptions | `1.4` |",category:"Extensibility",component:Zi,assets:[{label:"TS",language:"typescript",content:Rd}]};var Ld=`import { Component, EventEmitter, Output } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var nb=["Cyprus","Czechia","France","Finland","Germany","Greece","Ireland"],Xi=class n{formChange=new P;fields=[new Io("country",[],{label:"Country",hint:"Type two letters or more; suggestions come from the server.",triggers:[{on:"input",do:"fetch",fetchUrl:"/api/countries?q=$value",debounce:250,mode:"patch",condition:{operator:"notEmpty",value:""},projection:{target:"options",select:{value:"name",label:"code"},source:"results"}}]}),new X];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-autocomplete-search"]],outputs:{formChange:"formChange"},features:[B([oe,{provide:pr,useValue:r=>{let e=decodeURIComponent(r.split("q=")[1]??"").toLowerCase(),t=nb.filter(o=>o.toLowerCase().includes(e)).map(o=>({code:o.slice(0,2).toUpperCase(),name:o}));return ce({results:t})}}])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var $d={id:"autocomplete-search",title:"Autocomplete with Server Search",description:"\nSuggestions come from the server as the user types. There is no special option: an\n`input` trigger with a `debounce` runs a `fetch`, and the projection writes the\nresponse into the field's `options`. A newer request cancels the one still in flight.\n  ",category:"Data & Fetching",component:Xi,assets:[{label:"TS",language:"typescript",content:Ld}]};var Bd={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"https://preforms.dev/schema/form.strict.schema.json",title:"Preforms form definition (strict)",description:"A Preforms form for structured output: closed objects, one definition per built-in component, no functions. Custom components and open maps (data, style, meta) are not in it; use form.schema.json for those.",type:"object",properties:{id:{type:"string"},title:{type:"string"},action:{type:"string"},method:{enum:["get","post","patch","delete","dialog"]},target:{type:"string"},autocomplete:{enum:["on","off"]},novalidate:{type:"boolean"},name:{type:"string"},rel:{type:"string"},enctype:{enum:["application/x-www-form-urlencoded","multipart/form-data","text/plain"]},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["fields"],additionalProperties:!1,$defs:{elements:{type:"array",items:{$ref:"#/$defs/element"}},element:{anyOf:[{$ref:"#/$defs/element:input"},{$ref:"#/$defs/element:number"},{$ref:"#/$defs/element:textarea"},{$ref:"#/$defs/element:checkbox"},{$ref:"#/$defs/element:toggle"},{$ref:"#/$defs/element:radio"},{$ref:"#/$defs/element:datepicker"},{$ref:"#/$defs/element:rating"},{$ref:"#/$defs/element:select"},{$ref:"#/$defs/element:autocomplete"},{$ref:"#/$defs/element:file"},{$ref:"#/$defs/element:money"},{$ref:"#/$defs/element:otp"},{$ref:"#/$defs/element:phone"},{$ref:"#/$defs/element:meter"},{$ref:"#/$defs/element:output"},{$ref:"#/$defs/element:captcha"},{$ref:"#/$defs/element:value-control"},{$ref:"#/$defs/element:array"},{$ref:"#/$defs/element:checkbox-group"},{$ref:"#/$defs/element:group"},{$ref:"#/$defs/element:date-range"},{$ref:"#/$defs/element:wrapper"},{$ref:"#/$defs/element:fieldset"},{$ref:"#/$defs/element:details"},{$ref:"#/$defs/element:form-row"},{$ref:"#/$defs/element:form-actions"},{$ref:"#/$defs/element:form-grid"},{$ref:"#/$defs/element:dialog"},{$ref:"#/$defs/element:error-summary"},{$ref:"#/$defs/element:caption"},{$ref:"#/$defs/element:divider"},{$ref:"#/$defs/element:spacer"},{$ref:"#/$defs/element:title"},{$ref:"#/$defs/element:list"},{$ref:"#/$defs/element:link"},{$ref:"#/$defs/element:form-image"},{$ref:"#/$defs/element:iframe"},{$ref:"#/$defs/element:button"}]},"element:input":{type:"object",properties:{component:{const:"input"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},alt:{type:"string"},src:{type:"string"},height:{type:"number"},width:{type:"number"},formaction:{type:"string"},formenctype:{type:"string"},formmethod:{enum:["GET","POST"]},formtarget:{type:"string"}},required:["component"],additionalProperties:!1},"element:number":{type:"object",properties:{component:{const:"number"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:textarea":{type:"object",properties:{component:{const:"textarea"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:checkbox":{type:"object",properties:{component:{const:"checkbox"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:toggle":{type:"object",properties:{component:{const:"toggle"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:radio":{type:"object",properties:{component:{const:"radio"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:datepicker":{type:"object",properties:{component:{const:"datepicker"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:rating":{type:"object",properties:{component:{const:"rating"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:select":{type:"object",properties:{component:{const:"select"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},chips:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:autocomplete":{type:"object",properties:{component:{const:"autocomplete"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},maxSuggestions:{type:"integer"}},required:["component"],additionalProperties:!1},"element:file":{type:"object",properties:{component:{const:"file"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},accept:{type:"string"},maxSize:{type:"number"},minSize:{type:"number"},maxFiles:{type:"integer"}},required:["component"],additionalProperties:!1},"element:money":{type:"object",properties:{component:{const:"money"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},currency:{type:"string"},locale:{type:"string"}},required:["component"],additionalProperties:!1},"element:otp":{type:"object",properties:{component:{const:"otp"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},length:{type:"integer"},numeric:{type:"boolean"},masked:{type:"boolean"}},required:["component"],additionalProperties:!1},"element:phone":{type:"object",properties:{component:{const:"phone"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},defaultCountry:{type:"string"},countries:{type:"array",items:{type:"string"}}},required:["component"],additionalProperties:!1},"element:meter":{type:"object",properties:{component:{const:"meter"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},low:{type:"number"},high:{type:"number"},optimum:{type:"number"}},required:["component"],additionalProperties:!1},"element:output":{type:"object",properties:{component:{const:"output"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{type:"string"},autocomplete:{type:"string"},options:{type:"array",items:{$ref:"#/$defs/option"}},multiple:{type:"boolean"},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"},pattern:{type:"array",items:{$ref:"#/$defs/pattern"}},rows:{type:"integer"},cols:{type:"integer"},wrap:{enum:["hard","soft"]},spellcheck:{type:"boolean"},autocapitalize:{enum:["on","off","none","words","characters"]},valueTransform:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},size:{type:"number"},checked:{type:"boolean"},for:{type:"array",items:{type:"string"}},calculation:{type:"string"}},required:["component","for","calculation"],additionalProperties:!1},"element:captcha":{type:"object",properties:{component:{const:"captcha"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},provider:{type:"string"},siteKey:{type:"string"},theme:{enum:["light","dark","auto"]},language:{type:"string"},action:{type:"string"}},required:["component","provider","siteKey"],additionalProperties:!1},"element:value-control":{type:"object",properties:{component:{const:"value-control"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},control:{type:"string"}},required:["component","control"],additionalProperties:!1},"element:array":{type:"object",properties:{component:{const:"array"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},aggregates:{type:"array",items:{$ref:"#/$defs/aggregate"}},minItems:{type:"integer"},maxItems:{type:"integer"},defaultRows:{type:"integer"},deferRowsAfter:{type:"integer"},uniqueBy:{type:"string"},addButton:{type:"boolean"},removeButton:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:checkbox-group":{type:"object",properties:{component:{const:"checkbox-group"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},aggregates:{type:"array",items:{$ref:"#/$defs/aggregate"}},minItems:{type:"integer"},maxItems:{type:"integer"},defaultRows:{type:"integer"},deferRowsAfter:{type:"integer"},uniqueBy:{type:"string"},addButton:{type:"boolean"},removeButton:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:group":{type:"object",properties:{component:{const:"group"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:date-range":{type:"object",properties:{component:{const:"date-range"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component"],additionalProperties:!1},"element:wrapper":{type:"object",properties:{component:{const:"wrapper"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:fieldset":{type:"object",properties:{component:{const:"fieldset"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:details":{type:"object",properties:{component:{const:"details"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"}},required:["component","fields"],additionalProperties:!1},"element:form-row":{type:"object",properties:{component:{const:"form-row"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},gap:{type:"string"},position:{enum:["start","end","space-between"]}},required:["component","fields"],additionalProperties:!1},"element:form-actions":{type:"object",properties:{component:{const:"form-actions"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},gap:{type:"string"},position:{type:"string"}},required:["component","fields"],additionalProperties:!1},"element:form-grid":{type:"object",properties:{component:{const:"form-grid"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},columns:{type:"string"},rows:{type:"string"},gap:{type:"string"},alignControls:{type:"boolean"}},required:["component","fields"],additionalProperties:!1},"element:dialog":{type:"object",properties:{component:{const:"dialog"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},fields:{$ref:"#/$defs/elements"},closeBtn:{type:"boolean"},width:{type:"string"},height:{type:"string"}},required:["component","fields"],additionalProperties:!1},"element:error-summary":{type:"object",properties:{component:{const:"error-summary"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},title:{type:"string"}},required:["component"],additionalProperties:!1},"element:caption":{type:"object",properties:{component:{const:"caption"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:divider":{type:"object",properties:{component:{const:"divider"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:spacer":{type:"object",properties:{component:{const:"spacer"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}}},required:["component"],additionalProperties:!1},"element:title":{type:"object",properties:{component:{const:"title"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},level:{enum:[1,2,3,4,5,6]}},required:["component"],additionalProperties:!1},"element:list":{type:"object",properties:{component:{const:"list"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},options:{type:"array",items:{type:"string"}}},required:["component"],additionalProperties:!1},"element:link":{type:"object",properties:{component:{const:"link"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},href:{type:"string"},target:{enum:["_blank","_self"]},rel:{type:"string"}},required:["component","href"],additionalProperties:!1},"element:form-image":{type:"object",properties:{component:{const:"form-image"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},src:{type:"string"},alt:{type:"string"},width:{type:"string"},height:{type:"string"}},required:["component","src"],additionalProperties:!1},"element:iframe":{type:"object",properties:{component:{const:"iframe"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},src:{type:"string"},width:{type:"string"},height:{type:"string"},title:{type:"string"}},required:["component"],additionalProperties:!1},"element:button":{type:"object",properties:{component:{const:"button"},className:{type:"string"},id:{type:"string"},key:{type:"string"},name:{type:"string"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},autofocus:{type:"boolean"},focused:{type:"boolean"},tabIndex:{type:"integer"},form:{type:"string"},order:{type:"number"},value:{$ref:"#/$defs/value"},aria:{$ref:"#/$defs/aria"},icons:{type:"array",items:{$ref:"#/$defs/icon"}},triggers:{type:"array",items:{$ref:"#/$defs/trigger"}},type:{enum:["submit","reset","button"]},formaction:{type:"string"},formmethod:{type:"string"},command:{enum:["show-modal","close","request-close"]},commandfor:{type:"string"}},required:["component","type"],additionalProperties:!1},value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"null"},{type:"array",items:{anyOf:[{type:"string"},{type:"number"}]}},{type:"object",properties:{start:{type:"string"},end:{type:"string"}},additionalProperties:!1}]},option:{anyOf:[{type:"string"},{type:"number"},{$ref:"#/$defs/optionObject"},{type:"object",properties:{label:{type:"string"},options:{type:"array",items:{anyOf:[{type:"string"},{type:"number"},{$ref:"#/$defs/optionObject"}]}},disabled:{type:"boolean"}},required:["label","options"],additionalProperties:!1}]},optionObject:{type:"object",properties:{value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"}]},label:{type:"string"},description:{type:"string"},selected:{type:"boolean"}},required:["value","label"],additionalProperties:!1},aria:{type:"object",properties:{"aria-label":{type:"string"},"aria-labelledby":{type:"string"},"aria-describedby":{type:"string"},"aria-description":{type:"string"},"aria-details":{type:"string"},"aria-errormessage":{type:"string"},"aria-live":{type:"string"},"aria-atomic":{type:"string"},"aria-busy":{type:"string"},"aria-hidden":{type:"string"},"aria-disabled":{type:"string"},"aria-required":{type:"string"},"aria-invalid":{type:"string"},"aria-readonly":{type:"string"},"aria-expanded":{type:"string"},"aria-haspopup":{type:"string"},"aria-controls":{type:"string"},"aria-owns":{type:"string"},"aria-current":{type:"string"},"aria-autocomplete":{type:"string"},"aria-relevant":{type:"string"},"aria-roledescription":{type:"string"}},additionalProperties:!1},pattern:{type:"object",properties:{rule:{type:"string"},message:{type:"string"}},required:["rule","message"],additionalProperties:!1},icon:{type:"object",properties:{side:{enum:["left","right"]},name:{type:"string"},slot:{enum:["control","label","title","hint","description"]},title:{type:"string"},expressions:{type:"array",items:{type:"string"}},action:{type:"string"},order:{type:"number"},visible:{type:"string"},emit:{type:"string"},command:{enum:["show-modal","close","request-close"]},commandfor:{type:"string"}},required:["side","name"],additionalProperties:!1},aggregate:{type:"object",properties:{action:{enum:["sum","count","avg","product","unique"]},field:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},value:{type:"number"},operator:{enum:["eq","gt","gte","lt","lte"]},message:{type:"string"}},required:["action","field"],additionalProperties:!1},condition:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"object",properties:{field:{type:"string"},operator:{enum:["eq","neq","in","notIn","gt","gte","lt","lte","contains","startsWith","endsWith","matches","empty","notEmpty"]},value:{anyOf:[{type:"string"},{type:"number"},{type:"boolean"},{type:"array",items:{anyOf:[{type:"string"},{type:"number"}]}}]}},required:["operator"],additionalProperties:!1}]},trigger:{anyOf:[{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"update"},state:{type:"object",properties:{value:{$ref:"#/$defs/value"},label:{type:"string"},placeholder:{type:"string"},description:{type:"string"},hint:{type:"string"},patternMessage:{type:"string"},hidden:{type:"boolean"},disabled:{type:"boolean"},required:{type:"boolean"},readonly:{type:"boolean"},checked:{type:"boolean"},options:{type:"array",items:{$ref:"#/$defs/option"}},min:{type:"number"},max:{type:"number"},step:{type:"number"},minLength:{type:"integer"},maxLength:{type:"integer"}},additionalProperties:!1}},required:["on","do","state"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"toggle"},toggle:{type:"array",items:{enum:["checked","disabled","hidden","multiple","readonly","required","autofocus"]}}},required:["on","do","toggle"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"validate"},validation:{type:"object",properties:{compareTo:{type:"string"},operator:{enum:["eq","neq","in","notIn","gt","gte","lt","lte","contains","startsWith","endsWith","matches","empty","notEmpty"]},message:{type:"string"},errorKey:{type:"string"}},required:["compareTo","operator"],additionalProperties:!1}},required:["on","do","validation"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"fetch"},fetchUrl:{type:"string"},mode:{enum:["patch","replace","merge"]},projection:{type:"object",properties:{target:{type:"string"},select:{anyOf:[{type:"string"},{type:"object",properties:{value:{type:"string"},label:{type:"string"},disabled:{type:"string"}},additionalProperties:!1}]},source:{type:"string"}},required:["target","select"],additionalProperties:!1}},required:["on","do","fetchUrl"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"validateAsync"},fetchUrl:{type:"string"}},required:["on","do","fetchUrl"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"load"},protocol:{enum:["http","graphql","websocket","storage","memory"]},url:{type:"string"},key:{type:"string"},query:{type:"string"},event:{type:"string"}},required:["on","do","protocol"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"submit"},skipValidation:{type:"boolean"}},required:["on","do"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"reset"}},required:["on","do"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"openDialog"}},required:["on","do","target"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"closeDialog"}},required:["on","do","target"],additionalProperties:!1},{type:"object",properties:{on:{anyOf:[{enum:["click","change","input","blur","focus","init","select","check","uncheck"]},{type:"string"}]},target:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},source:{anyOf:[{type:"string"},{type:"array",items:{type:"string"}}]},condition:{$ref:"#/$defs/condition"},id:{type:"string"},priority:{type:"number"},debounce:{type:"number"},once:{type:"boolean"},do:{const:"emit"}},required:["on","do"],additionalProperties:!1}]}}};var ob=`You write forms for Preforms, as JSON.
Reply with one JSON object, {"fields": [...]}, and nothing else.
- Give every field a unique "key" and "id". Use only the components and settings in the schema.
- A trigger's "target" is the "id" of another field. Show and hide with "update" and a "state".
- No functions, no code, no comments. Every URL is relative or https.`,ib=n=>n.trim().replace(/^```(?:json)?\s*|\s*```$/g,"");async function zd(n,r,e,t={}){let{attempts:o=3,system:i=ob,components:m=[],check:_}=t,$=[{role:"user",content:n}],te=[];for(let me=0;me<o;me++){let ir=await r({system:i,messages:[...$],schema:e}),yr,xr;try{if(xr=jn(JSON.parse(ib(ir))),!Array.isArray(xr.fields))throw new Error("The answer has no `fields` list.");yr=[...dl(xr,{json:!0,components:m}).filter(Kt=>Kt.severity==="error").map(Kt=>`${Kt.path}: ${Kt.message} ${Kt.fix}`),..._?.(xr)??[]]}catch(Kt){yr=[String(Kt)]}if(te.push({answer:ir,problems:yr}),yr.length===0)return{form:xr,attempts:te};$.push({role:"assistant",content:ir},{role:"user",content:`Fix these problems and send the whole form again:
${yr.join(`
`)}`})}return{attempts:te}}var ab=n=>({fields:[{component:"title",label:"Create your account"},{component:"input",key:"email",id:"email",type:"email",label:"Email",required:!0},{component:"input",key:"password",id:"password",type:"password",label:"Password",required:!0},{component:"select",key:"plan",id:"plan",label:"Plan",value:"personal",options:["personal","team"],triggers:[{on:"change",do:"update",target:n,condition:"team",state:{hidden:!1}},{on:"change",do:"update",target:n,condition:"personal",state:{hidden:!0}}]},{component:"input",key:"company",id:"company",label:"Company",hidden:!0},{component:"button",type:"submit",id:"submit",label:"Sign up"}]}),sb=n=>({fields:[{component:"title",label:"Tell us how we did"},{component:"rating",key:"score",id:"score",label:"Your rating",max:5},{component:"checkbox",key:"contactMe",id:"contactMe",label:"You may contact me",triggers:[{on:"change",do:"update",target:n,condition:!0,state:{hidden:!1,required:!0}},{on:"change",do:"update",target:n,condition:!1,state:{hidden:!0,required:!1}}]},{component:"input",key:"contactEmail",id:"contactEmail",type:"email",label:"Your email",hidden:!0},{component:"textarea",key:"comments",id:"comments",label:"Comments"},{component:"button",type:"submit",id:"submit",label:"Send feedback"}]}),Vd=async({messages:n})=>{let r=n[0]?.content.toLowerCase()??"",e=n.length>1;return/account|sign ?up|register/.test(r)?JSON.stringify(ab(e?"company":"compnay")):JSON.stringify(sb(e?"contactEmail":"contactMail"))};function lb(n,r){n&1&&(a(0,"strong"),d(1,"Valid."),l())}function mb(n,r){if(n&1&&(a(0,"li"),d(1),l()),n&2){let e=r.$implicit;s(),v(e)}}function db(n,r){if(n&1&&(a(0,"strong"),d(1),l(),a(2,"ul"),O(3,mb,2,1,"li",null,we),l()),n&2){let e=f().$implicit;s(),ne("",e.problems.length," problem(s), sent back to the model:"),s(2),A(e.problems)}}function cb(n,r){if(n&1&&(a(0,"li"),E(1,lb,2,0,"strong")(2,db,5,1),l()),n&2){let e=r.$implicit;s(),F(e.problems.length===0?1:2)}}function pb(n,r){if(n&1&&(a(0,"section",4)(1,"h3"),d(2,"Attempts"),l(),a(3,"ol",7),O(4,cb,3,1,"li",null,se),l()()),n&2){let e=f();s(4),A(e.attempts())}}function ub(n,r){if(n&1&&(a(0,"p",5),d(1),l()),n&2){let e=f();s(),ne("No valid form after ",e.attempts().length," attempts.")}}function fb(n,r){if(n&1){let e=Y();a(0,"section",6)(1,"h3"),d(2,"The form"),l(),a(3,"preforms",8),C("submittedData",function(o){V(e);let i=f();return j(i.formChange.emit(o))}),l()()}n&2&&(s(3),c("fields",r))}var ea=class n{formChange=new P;prompt=H("A signup form with email, password and plan. Ask for the company on a team plan.");busy=H(!1);attempts=H([]);form=H(void 0);failed=H(!1);async generate(){this.busy.set(!0),this.form.set(void 0),this.failed.set(!1),this.attempts.set([]);let r=await zd(this.prompt(),Vd,Bd);this.attempts.set(r.attempts),this.form.set(r.form?.fields),this.failed.set(!r.form),this.busy.set(!1)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-generate-form"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:9,vars:5,consts:[[1,"generate-prompt",3,"submit"],["for","generate-prompt"],["id","generate-prompt","rows","2",3,"input","value"],["type","submit",3,"disabled"],["aria-label","Attempts"],["role","alert"],["aria-label","Generated form"],[1,"generate-attempts"],[3,"submittedData","fields"]],template:function(e,t){if(e&1&&(a(0,"form",0),C("submit",function(i){return i.preventDefault(),t.generate()}),a(1,"label",1),d(2,"Describe a form"),l(),a(3,"textarea",2),C("input",function(i){return t.prompt.set(i.target.value)}),l(),a(4,"button",3),d(5,"Generate form"),l()(),E(6,pb,6,0,"section",4),E(7,ub,2,1,"p",5),E(8,fb,4,1,"section",6)),e&2){let o;s(3),c("value",t.prompt()),s(),c("disabled",t.busy()),s(2),F(t.attempts().length?6:-1),s(),F(t.failed()?7:-1),s(),F((o=t.form())?8:-1,o)}},dependencies:[U],encapsulation:2})};var jd=`import { Component, EventEmitter, Output, signal, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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
`;var Hd=`import { normalizeForm, validateForm } from '@preforms/ts';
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
`;var Gd=`import type { Generate } from './generate-form';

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
`;var Ud={id:"generate-form",title:"Describe a form",description:"A model writes the form as JSON from a description. The loop checks it with validateForm and sends the problems back until it is valid, then the form renders. The model here is a scripted stand-in, so the demo runs offline.",category:"AI",component:ea,assets:[{label:"Loop",language:"typescript",content:Hd},{label:"Component",language:"typescript",content:jd},{label:"Stand-in model",language:"typescript",content:Gd}]};var qd=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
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
  @Output() formChange = new EventEmitter<any>();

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

  logData(data: any) {
    this.formChange.emit(data);
  }
}
`;var ta=class n{formChange=new P;fields=[new z({key:"name",label:"Name",required:!0}),new tr({key:"address",id:"address",label:"Address",fields:[new _e({key:"country",id:"country",label:"Country",options:["Norway","United States"],value:"Norway",triggers:[{on:"change",do:"toggle",target:"state",toggle:["hidden"],condition:{field:"address.country",operator:"neq",value:"United States"}}]}),new _e({key:"state",id:"state",label:"State",hidden:!0,options:["California","Texas"]}),new z({key:"city",id:"city",label:"City",required:!0})]}),new fr({key:"label",label:"Ship to",for:["address.city","address.country"],calculation:"address.city + ', ' + address.country"}),new X("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-nested-groups"]],outputs:{formChange:"formChange"},features:[B([oe])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,t){e&1&&(a(0,"preforms",0),C("submittedData",function(i){return t.logData(i)}),l()),e&2&&c("fields",t.fields)},dependencies:[U],encapsulation:2})};var Jd={id:"nested-groups",title:"Nested groups",description:"A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.",component:ta,category:"Form Fields",assets:[{label:"TS",language:"typescript",content:qd}]};var Pn=[am,gd,Sd,kd,fm,dm,cd,om,ud,lm,yd,Td,rm,xd,Nd,Od,$d,Ud,Jd];var vb="https://preforms.dev",Wr="Preforms",ns="Preforms: dynamic forms for Angular, written as data",_b="Preforms is a form engine for Angular where a form is data: fields declare their own validation, triggers and options, and a server or a model can send the whole form as JSON.";function Wd(n,r=160){let e=n.split(/^\s*(?:#{1,6}\s|[-*]\s)/m)[0]??"",t=(e.trim()?e:n).replace(/[*_`#>]/g,"").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\s+/g," ").trim();if(t.length<=r)return t;let o=t.slice(0,r-1);return o.slice(0,o.lastIndexOf(" ")).replace(/[,;:.\s]+$/,"")+"\u2026"}var os=`Guides | ${Wr}`,Yd=n=>Tl.find(r=>r.id===n),Qd=n=>{let r=Yd(n.paramMap.get("id"));return r?`${r.title} | ${Wr}`:`Guide not found | ${Wr}`},Kd=n=>Pn.find(r=>r.id===n),Zd=n=>{let r=Kd(n.paramMap.get("id"));return r?`${r.title} | ${Wr}`:`Example not found | ${Wr}`};function Xd(n){let r=n.split(/[?#]/)[0]||"/",e=/^\/examples\/([^/]+)\/?$/.exec(r),t=e?Kd(decodeURIComponent(e[1])):void 0;if(t)return{title:`${t.title} | ${Wr}`,description:Wd(t.description),path:`/examples/${t.id}/`};let o=/^\/guides\/([^/]+)\/?$/.exec(r),i=o?Yd(decodeURIComponent(o[1])):void 0;return i?{title:`${i.title} | ${Wr}`,description:Wd(i.lead),path:`/guides/${i.id}/`}:/^\/guides\/?$/.test(r)?{title:os,description:"Guides for Preforms: migrating from ngx-formly or Reactive Forms, building Angular forms from JSON, recipes and troubleshooting.",path:"/guides/"}:{title:ns,description:_b,path:r==="/"?"/":r}}function ec(n,r,e){let t=`${vb}${e.path}`;r.updateTag({name:"description",content:e.description}),r.updateTag({property:"og:title",content:e.title}),r.updateTag({property:"og:description",content:e.description}),r.updateTag({property:"og:url",content:t}),r.updateTag({name:"twitter:title",content:e.title}),r.updateTag({name:"twitter:description",content:e.description});let o=n.querySelector('link[rel="canonical"]');o||(o=n.createElement("link"),o.rel="canonical",n.head.appendChild(o)),o.href=t}var is=new re("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>p(Hs)}),On="Method not implemented",eo=class{locale;_localeChanges=new ae;localeChanges=this._localeChanges;setTime(r,e,t,o){throw new Error(On)}getHours(r){throw new Error(On)}getMinutes(r){throw new Error(On)}getSeconds(r){throw new Error(On)}parseTime(r,e){throw new Error(On)}addSeconds(r,e){throw new Error(On)}getValidDateOrNull(r){return this.isDateInstance(r)&&this.isValid(r)?r:null}deserialize(r){return r==null||this.isDateInstance(r)&&this.isValid(r)?r:this.invalid()}setLocale(r){this.locale=r,this._localeChanges.next()}compareDate(r,e){return this.getYear(r)-this.getYear(e)||this.getMonth(r)-this.getMonth(e)||this.getDate(r)-this.getDate(e)}compareTime(r,e){return this.getHours(r)-this.getHours(e)||this.getMinutes(r)-this.getMinutes(e)||this.getSeconds(r)-this.getSeconds(e)}sameDate(r,e){if(r&&e){let t=this.isValid(r),o=this.isValid(e);return t&&o?!this.compareDate(r,e):t==o}return r==e}sameTime(r,e){if(r&&e){let t=this.isValid(r),o=this.isValid(e);return t&&o?!this.compareTime(r,e):t==o}return r==e}clampDate(r,e,t){return e&&this.compareDate(r,e)<0?e:t&&this.compareDate(r,t)>0?t:r}},tc=new re("mat-date-formats");var Cb=/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|(?:(?:\+|-)\d{2}:\d{2}))?)?$/,xb=/^(\d?\d)[:.](\d?\d)(?:[:.](\d?\d))?\s*(AM|PM)?$/i;function as(n,r){let e=Array(n);for(let t=0;t<n;t++)e[t]=r(t);return e}var wb=(()=>{class n extends eo{_matDateLocale=p(is,{optional:!0});constructor(){super();let e=p(is,{optional:!0});e!==void 0&&(this._matDateLocale=e),super.setLocale(this._matDateLocale)}getYear(e){return e.getFullYear()}getMonth(e){return e.getMonth()}getDate(e){return e.getDate()}getDayOfWeek(e){return e.getDay()}getMonthNames(e){let t=new Intl.DateTimeFormat(this.locale,{month:e,timeZone:"utc"});return as(12,o=>this._format(t,new Date(2017,o,1)))}getDateNames(){let e=new Intl.DateTimeFormat(this.locale,{day:"numeric",timeZone:"utc"});return as(31,t=>this._format(e,new Date(2017,0,t+1)))}getDayOfWeekNames(e){let t=new Intl.DateTimeFormat(this.locale,{weekday:e,timeZone:"utc"});return as(7,o=>this._format(t,new Date(2017,0,o+1)))}getYearName(e){let t=new Intl.DateTimeFormat(this.locale,{year:"numeric",timeZone:"utc"});return this._format(t,e)}getFirstDayOfWeek(){if(typeof Intl<"u"&&Intl.Locale){let e=new Intl.Locale(this.locale),t=(e.getWeekInfo?.()||e.weekInfo)?.firstDay??0;return t===7?0:t}return 0}getNumDaysInMonth(e){return this.getDate(this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+1,0))}clone(e){return new Date(e.getTime())}createDate(e,t,o){let i=this._createDateWithOverflow(e,t,o);return i.getMonth()!=t,i}today(){return new Date}parse(e,t){return typeof e=="number"?new Date(e):e?new Date(Date.parse(e)):null}format(e,t){if(!this.isValid(e))throw Error("NativeDateAdapter: Cannot format invalid date.");let o=new Intl.DateTimeFormat(this.locale,k(g({},t),{timeZone:"utc"}));return this._format(o,e)}addCalendarYears(e,t){return this.addCalendarMonths(e,t*12)}addCalendarMonths(e,t){let o=this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+t,this.getDate(e));return this.getMonth(o)!=((this.getMonth(e)+t)%12+12)%12&&(o=this._createDateWithOverflow(this.getYear(o),this.getMonth(o),0)),o}addCalendarDays(e,t){return this._createDateWithOverflow(this.getYear(e),this.getMonth(e),this.getDate(e)+t)}toIso8601(e){return[e.getUTCFullYear(),this._2digit(e.getUTCMonth()+1),this._2digit(e.getUTCDate())].join("-")}deserialize(e){if(typeof e=="string"){if(!e)return null;if(Cb.test(e)){let t=new Date(e);if(this.isValid(t))return t}}return super.deserialize(e)}isDateInstance(e){return e instanceof Date}isValid(e){return!isNaN(e.getTime())}invalid(){return new Date(NaN)}setTime(e,t,o,i){let m=this.clone(e);return m.setHours(t,o,i,0),m}getHours(e){return e.getHours()}getMinutes(e){return e.getMinutes()}getSeconds(e){return e.getSeconds()}parseTime(e,t){if(typeof e!="string")return e instanceof Date?new Date(e.getTime()):null;let o=e.trim();if(o.length===0)return null;let i=this._parseTimeString(o);if(i===null){let m=o.replace(/[^0-9:(AM|PM)]/gi,"").trim();m.length>0&&(i=this._parseTimeString(m))}return i||this.invalid()}addSeconds(e,t){return new Date(e.getTime()+t*1e3)}_createDateWithOverflow(e,t,o){let i=new Date;return i.setFullYear(e,t,o),i.setHours(0,0,0,0),i}_2digit(e){return("00"+e).slice(-2)}_format(e,t){let o=new Date;return o.setUTCFullYear(t.getFullYear(),t.getMonth(),t.getDate()),o.setUTCHours(t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()),e.format(o)}_parseTimeString(e){let t=e.toUpperCase().match(xb);if(t){let o=parseInt(t[1]),i=parseInt(t[2]),m=t[3]==null?void 0:parseInt(t[3]),_=t[4];if(o===12?o=_==="AM"?0:o:_==="PM"&&(o+=12),ss(o,0,23)&&ss(i,0,59)&&(m==null||ss(m,0,59)))return this.setTime(this.today(),o,i,m||0)}return null}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac})}return n})();function ss(n,r,e){return!isNaN(n)&&n>=r&&n<=e}var Eb={parse:{dateInput:null,timeInput:null},display:{dateInput:{year:"numeric",month:"numeric",day:"numeric"},timeInput:{hour:"numeric",minute:"numeric"},monthYearLabel:{year:"numeric",month:"short"},dateA11yLabel:{year:"numeric",month:"long",day:"numeric"},monthYearA11yLabel:{year:"numeric",month:"long"},timeOptionLabel:{hour:"numeric",minute:"numeric"}}};function rc(n=Eb){return[{provide:eo,useClass:wb},{provide:tc,useValue:n}]}var nc=new re("PREFORMS_LEAVE_CONFIRM",{providedIn:"root",factory:()=>()=>window.confirm("Discard your changes?")});var oc=n=>n.preforms.dirty?p(nc)():!0;function Fb(n,r){n&1&&d(0," You have unsaved changes. ")}function kb(n,r){n&1&&d(0," Saved. ")}var ra=class n{preforms;saved=!1;fields=[new z({key:"name",label:"Name"}),new rt({key:"email",label:"Email"}),new X("Save")];static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-leave-guard"]],viewQuery:function(e,t){if(e&1&&ve(U,7),e&2){let o;J(o=W())&&(t.preforms=o.first)}},features:[B([oe])],decls:12,vars:2,consts:[["f","preforms"],[1,"demo"],["warnOnUnload","",3,"submittedData","fields"],["routerLink","/"]],template:function(e,t){if(e&1&&(a(0,"main",1)(1,"h1"),d(2,"Unsaved changes"),l(),a(3,"p"),d(4," Edit a field, then follow the link below or reload the tab: you are asked first. Press Save and you can leave without a prompt. "),l(),a(5,"preforms",2,0),C("submittedData",function(){return t.saved=!0}),l(),a(7,"p"),E(8,Fb,1,0)(9,kb,1,0),l(),a(10,"a",3),d(11,"Leave this page"),l()()),e&2){let o=Te(6);s(5),c("fields",t.fields),s(3),F(o.state.dirty()?8:t.saved?9:-1)}},dependencies:[U,Fr],styles:[".demo[_ngcontent-%COMP%]{margin:0 auto;max-width:40rem;padding:2rem;font-family:system-ui,sans-serif}"]})};var ls=class{_box;_destroyed=new ae;_resizeSubject=new ae;_resizeObserver;_elementObservables=new Map;constructor(r){this._box=r,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(r){return this._elementObservables.has(r)||this._elementObservables.set(r,new wr(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(r,{box:this._box}),()=>{this._resizeObserver?.unobserve(r),t.unsubscribe(),this._elementObservables.delete(r)}}).pipe($e(e=>e.some(t=>t.target===r)),ba({bufferSize:1,refCount:!0}),Se(this._destroyed))),this._elementObservables.get(r)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},ic=(()=>{class n{_cleanupErrorListener;_observers=new Map;_ngZone=p(pe);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let o=t?.box||"content-box";return this._observers.has(o)||this._observers.set(o,new ls(o)),this._observers.get(o).observe(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Mb=20,Tb=(()=>{class n{_ngZone=p(pe);_platform=p(Oe);_renderer=p($r).createRenderer(null,null);_cleanupGlobalListener;constructor(){}_scrolled=new ae;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let t=this.scrollContainers.get(e);t&&(t.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=Mb){return this._platform.isBrowser?new wr(t=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let o=e>0?this._scrolled.pipe(fa(e)).subscribe(t):this._scrolled.subscribe(t);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):ce()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,t)=>this.deregister(t)),this._scrolled.complete()}ancestorScrolled(e,t){let o=this.getAncestorScrollContainers(e);return this.scrolled(t).pipe($e(i=>!i||o.indexOf(i)>-1))}getAncestorScrollContainers(e){let t=[];return this.scrollContainers.forEach((o,i)=>{this._scrollableContainsElement(i,e)&&t.push(i)}),t}_scrollableContainsElement(e,t){let o=qt(t),i=e.getElementRef().nativeElement;do if(o==i)return!0;while(o=o.parentElement);return!1}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),ac=(()=>{class n{elementRef=p(ie);scrollDispatcher=p(Tb);ngZone=p(pe);dir=p(Dr,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new ae;_renderer=p(Zt);_cleanupScroll;_elementScrolled=new ae;constructor(){}ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let t=this.elementRef.nativeElement,o=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=o?e.end:e.start),e.right==null&&(e.right=o?e.start:e.end),e.bottom!=null&&(e.top=t.scrollHeight-t.clientHeight-e.bottom),o&&In()!=or.NORMAL?(e.left!=null&&(e.right=t.scrollWidth-t.clientWidth-e.left),In()==or.INVERTED?e.left=e.right:In()==or.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=t.scrollWidth-t.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let t=this.elementRef.nativeElement;km()?t.scrollTo(e):(e.top!=null&&(t.scrollTop=e.top),e.left!=null&&(t.scrollLeft=e.left))}measureScrollOffset(e){let t="left",o="right",i=this.elementRef.nativeElement;if(e=="top")return i.scrollTop;if(e=="bottom")return i.scrollHeight-i.clientHeight-i.scrollTop;let m=this.dir&&this.dir.value=="rtl";return e=="start"?e=m?o:t:e=="end"&&(e=m?t:o),m&&In()==or.INVERTED?e==t?i.scrollWidth-i.clientWidth-i.scrollLeft:i.scrollLeft:m&&In()==or.NEGATED?e==t?i.scrollLeft+i.scrollWidth-i.clientWidth:-i.scrollLeft:e==t?i.scrollLeft:i.scrollWidth-i.clientWidth-i.scrollLeft}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return n})(),Ib=20,sc=(()=>{class n{_platform=p(Oe);_listeners;_viewportSize=null;_change=new ae;_document=p(ke);constructor(){let e=p(pe),t=p($r).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=i=>this._change.next(i);this._listeners=[t.listen("window","resize",o),t.listen("window","orientationchange",o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:t,height:o}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+o,right:e.left+t,height:o,width:t}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,t=this._getWindow(),o=e.documentElement,i=o.getBoundingClientRect(),m=-i.top||e.body?.scrollTop||t.scrollY||o.scrollTop||0,_=-i.left||e.body?.scrollLeft||t.scrollX||o.scrollLeft||0;return{top:m,left:_}}change(e=Ib){return e>0?this._change.pipe(fa(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var us=["*"];function Sb(n,r){n&1&&ge(0)}var Db=["tabListContainer"],Pb=["tabList"],Ob=["tabListInner"],Ab=["nextPaginator"],Rb=["previousPaginator"],Nb=["content"];function Lb(n,r){}var $b=["tabBodyWrapper"],Bb=["tabHeader"];function zb(n,r){}function Vb(n,r){if(n&1&&xe(0,zb,0,0,"ng-template",12),n&2){let e=f().$implicit;c("cdkPortalOutlet",e.templateLabel)}}function jb(n,r){if(n&1&&d(0),n&2){let e=f().$implicit;v(e.textLabel)}}function Hb(n,r){if(n&1){let e=Y();a(0,"div",7,2),C("click",function(){let o=V(e),i=o.$implicit,m=o.$index,_=f(),$=Te(1);return j(_._handleClick(i,$,m))})("cdkFocusChange",function(o){let i=V(e).$index,m=f();return j(m._tabFocusChanged(o,i))}),x(2,"span",8)(3,"div",9),a(4,"span",10)(5,"span",11),E(6,Vb,1,1,null,12)(7,jb,1,1),l()()()}if(n&2){let e=r.$implicit,t=r.$index,o=Te(1),i=f();R(e.labelClass),ee("mdc-tab--active",i.selectedIndex===t),c("id",i._getTabLabelId(e,t))("disabled",e.disabled)("fitInkBarToContent",i.fitInkBarToContent),T("tabIndex",i._getTabIndex(t))("aria-posinset",t+1)("aria-setsize",i._tabs.length)("aria-controls",i._getTabContentId(t))("aria-selected",i.selectedIndex===t)("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null),s(3),c("matRippleTrigger",o)("matRippleDisabled",e.disabled||i.disableRipple),s(3),F(e.templateLabel?6:7)}}function Gb(n,r){n&1&&ge(0)}function Ub(n,r){if(n&1){let e=Y();a(0,"mat-tab-body",13),C("_onCentered",function(){V(e);let o=f();return j(o._removeTabBodyWrapperHeight())})("_onCentering",function(o){V(e);let i=f();return j(i._setTabBodyWrapperHeight(o))})("_beforeCentering",function(o){V(e);let i=f();return j(i._bodyCentered(o))}),l()}if(n&2){let e=r.$implicit,t=r.$index,o=f();R(e.bodyClass),c("id",o._getTabContentId(t))("content",e.content)("position",e.position)("animationDuration",o.animationDuration)("preserveContent",o.preserveContent),T("tabindex",o.contentTabIndex!=null&&o.selectedIndex===t?o.contentTabIndex:null)("aria-labelledby",o._getTabLabelId(e,t))("aria-hidden",o.selectedIndex!==t)}}var qb=new re("MatTabContent"),Jb=(()=>{class n{template=p(et);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","matTabContent",""]],features:[B([{provide:qb,useExisting:n}])]})}return n})(),Wb=new re("MatTabLabel"),cc=new re("MAT_TAB"),Yb=(()=>{class n extends zm{_closestTab=p(cc,{optional:!0});static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275dir=q({type:n,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[B([{provide:Wb,useExisting:n}]),y]})}return n})(),pc=new re("MAT_TAB_GROUP"),fs=(()=>{class n{_viewContainerRef=p(mt);_closestTabGroup=p(pc,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(e){this._setTemplateLabelInput(e)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new ae;position=null;origin=null;isActive=!1;constructor(){p(_r).load(Sn)}ngOnChanges(e){(e.hasOwnProperty("textLabel")||e.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new Pr(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(e){e&&e._closestTab===this&&(this._templateLabel=e)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-tab"]],contentQueries:function(t,o,i){if(t&1&&lr(i,Yb,5)(i,Jb,7,et),t&2){let m;J(m=W())&&(o.templateLabel=m.first),J(m=W())&&(o._explicitContent=m.first)}},viewQuery:function(t,o){if(t&1&&ve(et,7),t&2){let i;J(i=W())&&(o._implicitContent=i.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(t,o){t&2&&T("id",null)},inputs:{disabled:[2,"disabled","disabled",Z],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[B([{provide:cc,useExisting:n}]),Nr],ngContentSelectors:us,decls:1,vars:0,template:function(t,o){t&1&&(Ce(),Zr(0,Sb,1,0,"ng-template"))},encapsulation:2})}return n})(),ms="mdc-tab-indicator--active",lc="mdc-tab-indicator--no-transition",ds=class{_items;_currentItem;constructor(r){this._items=r}hide(){this._items.forEach(r=>r.deactivateInkBar()),this._currentItem=void 0}alignToElement(r){let e=this._items.find(o=>o.elementRef.nativeElement===r),t=this._currentItem;if(e!==t&&(t?.deactivateInkBar(),e)){let o=t?.elementRef.nativeElement.getBoundingClientRect?.();e.activateInkBar(o),this._currentItem=e}}},Qb=(()=>{class n{_elementRef=p(ie);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(e){this._fitToContent!==e&&(this._fitToContent=e,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(e){let t=this._elementRef.nativeElement;if(!e||!t.getBoundingClientRect||!this._inkBarContentElement){t.classList.add(ms);return}let o=t.getBoundingClientRect(),i=e.width/o.width,m=e.left-o.left;t.classList.add(lc),this._inkBarContentElement.style.setProperty("transform",`translateX(${m}px) scaleX(${i})`),t.getBoundingClientRect(),t.classList.remove(lc),t.classList.add(ms),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(ms)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let e=this._elementRef.nativeElement.ownerDocument||document,t=this._inkBarElement=e.createElement("span"),o=this._inkBarContentElement=e.createElement("span");t.className="mdc-tab-indicator",o.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",t.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let e=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;e.appendChild(this._inkBarElement)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",Z]}})}return n})();var uc=(()=>{class n extends Qb{elementRef=p(ie);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275dir=q({type:n,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(t,o){t&2&&(T("aria-disabled",!!o.disabled),ee("mat-mdc-tab-disabled",o.disabled))},inputs:{disabled:[2,"disabled","disabled",Z]},features:[y]})}return n})(),mc={passive:!0},Kb=650,Zb=100,Xb=(()=>{class n{_elementRef=p(ie);_changeDetectorRef=p(He);_viewportRuler=p(sc);_dir=p(Dr,{optional:!0});_ngZone=p(pe);_platform=p(Oe);_sharedResizeObserver=p(ic);_injector=p(Xe);_renderer=p(Zt);_animationsDisabled=Jt();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new ae;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new ae;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){let t=isNaN(e)?0:e;this._selectedIndex!=t&&(this._selectedIndexChanged=!0,this._selectedIndex=t,this._keyManager&&this._keyManager.updateActiveItem(t))}_selectedIndex=0;selectFocusedIndex=new P;indexFocused=new P;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),mc),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),mc))}ngAfterContentInit(){let e=this._dir?this._dir.change:ce("ltr"),t=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Yr(32),Se(this._destroyed)),o=this._viewportRuler.change(150).pipe(Se(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Ur(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Lr(i,{injector:this._injector}),no(e,o,t,this._items.changes,this._itemsResized()).pipe(Se(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!="function"?hs:this._items.changes.pipe(st(this._items),Rn(e=>new wr(t=>this._ngZone.runOutsideAngular(()=>{let o=new ResizeObserver(i=>t.next(i));return e.forEach(i=>o.observe(i.elementRef.nativeElement)),()=>{o.disconnect()}}))),oo(1),$e(e=>e.some(t=>t.contentRect.width>0&&t.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(e){if(!Tn(e))switch(e.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let t=this._items.get(this.focusIndex);t&&!t.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(e))}break;default:this._keyManager?.onKeydown(e)}}_onContentChanges(){let e=this._elementRef.nativeElement.textContent;e!==this._currentTextContent&&(this._currentTextContent=e||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(e){!this._isValidIndex(e)||this.focusIndex===e||!this._keyManager||this._keyManager.setActiveItem(e)}_isValidIndex(e){return this._items?!!this._items.toArray()[e]:!0}_setTabFocus(e){if(this._showPaginationControls&&this._scrollToLabel(e),this._items&&this._items.length){this._items.toArray()[e].focus();let t=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?t.scrollLeft=0:t.scrollLeft=t.scrollWidth-t.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let e=this.scrollDistance,t=this._getLayoutDirection()==="ltr"?-e:e;this._tabList.nativeElement.style.transform=`translateX(${Math.round(t)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(e){this._scrollTo(e)}_scrollHeader(e){let t=this._tabListContainer.nativeElement.offsetWidth,o=(e=="before"?-1:1)*t/3;return this._scrollTo(this._scrollDistance+o)}_handlePaginatorClick(e){this._stopInterval(),this._scrollHeader(e)}_scrollToLabel(e){if(this.disablePagination)return;let t=this._items?this._items.toArray()[e]:null;if(!t)return;let o=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:m}=t.elementRef.nativeElement,_,$;this._getLayoutDirection()=="ltr"?(_=i,$=_+m):($=this._tabListInner.nativeElement.offsetWidth-i,_=$-m);let te=this.scrollDistance,me=this.scrollDistance+o;_<te?this.scrollDistance-=te-_:$>me&&(this.scrollDistance+=Math.min($-me,_-te))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let e=this._tabListInner.nativeElement.scrollWidth,t=this._elementRef.nativeElement.offsetWidth,o=e-t>=5;o||(this.scrollDistance=0),o!==this._showPaginationControls&&(this._showPaginationControls=o,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let e=this._tabListInner.nativeElement.scrollWidth,t=this._tabListContainer.nativeElement.offsetWidth;return e-t||0}_alignInkBarToSelectedTab(){let e=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,t=e?e.elementRef.nativeElement:null;t?this._inkBar.alignToElement(t):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(e,t){t&&t.button!=null&&t.button!==0||(this._stopInterval(),Cs(Kb,Zb).pipe(Se(no(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:o,distance:i}=this._scrollHeader(e);(i===0||i>=o)&&this._stopInterval()}))}_scrollTo(e){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let t=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(t,e)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:t,distance:this._scrollDistance}}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,inputs:{disablePagination:[2,"disablePagination","disablePagination",Z],selectedIndex:[2,"selectedIndex","selectedIndex",Er]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return n})(),eh=(()=>{class n extends Xb{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new ds(this._items),super.ngAfterContentInit()}_itemSelected(e){e.preventDefault()}static \u0275fac=(()=>{let e;return function(o){return(e||(e=w(n)))(o||n)}})();static \u0275cmp=u({type:n,selectors:[["mat-tab-header"]],contentQueries:function(t,o,i){if(t&1&&lr(i,uc,4),t&2){let m;J(m=W())&&(o._items=m)}},viewQuery:function(t,o){if(t&1&&ve(Db,7)(Pb,7)(Ob,7)(Ab,5)(Rb,5),t&2){let i;J(i=W())&&(o._tabListContainer=i.first),J(i=W())&&(o._tabList=i.first),J(i=W())&&(o._tabListInner=i.first),J(i=W())&&(o._nextPaginator=i.first),J(i=W())&&(o._previousPaginator=i.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(t,o){t&2&&ee("mat-mdc-tab-header-pagination-controls-enabled",o._showPaginationControls)("mat-mdc-tab-header-rtl",o._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",Z]},features:[y],ngContentSelectors:us,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(t,o){t&1&&(Ce(),a(0,"div",5,0),C("click",function(){return o._handlePaginatorClick("before")})("mousedown",function(m){return o._handlePaginatorPress("before",m)})("touchend",function(){return o._stopInterval()}),x(2,"div",6),l(),a(3,"div",7,1),C("keydown",function(m){return o._handleKeydown(m)}),a(5,"div",8,2),C("cdkObserveContent",function(){return o._onContentChanges()}),a(7,"div",9,3),ge(9),l()()(),a(10,"div",10,4),C("mousedown",function(m){return o._handlePaginatorPress("after",m)})("click",function(){return o._handlePaginatorClick("after")})("touchend",function(){return o._stopInterval()}),x(12,"div",6),l()),t&2&&(ee("mat-mdc-tab-header-pagination-disabled",o._disableScrollBefore),c("matRippleDisabled",o._disableScrollBefore||o.disableRipple),s(3),ee("_mat-animation-noopable",o._animationsDisabled),s(2),T("aria-label",o.ariaLabel||null)("aria-labelledby",o.ariaLabelledby||null),s(5),ee("mat-mdc-tab-header-pagination-disabled",o._disableScrollAfter),c("matRippleDisabled",o._disableScrollAfter||o.disableRipple))},dependencies:[Qn,Fm],styles:[`.mat-mdc-tab-header{display:flex;overflow:hidden;position:relative;flex-shrink:0}.mdc-tab-indicator .mdc-tab-indicator__content{transition-duration:var(--mat-tab-animation-duration, 250ms)}.mat-mdc-tab-header-pagination{-webkit-user-select:none;user-select:none;position:relative;display:none;justify-content:center;align-items:center;min-width:32px;cursor:pointer;z-index:2;-webkit-tap-highlight-color:rgba(0,0,0,0);touch-action:none;box-sizing:content-box;outline:0}.mat-mdc-tab-header-pagination::-moz-focus-inner{border:0}.mat-mdc-tab-header-pagination .mat-ripple-element{opacity:.12;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination{display:flex}.mat-mdc-tab-header-pagination-before,.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after{padding-left:4px}.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron{transform:rotate(-135deg)}.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,.mat-mdc-tab-header-pagination-after{padding-right:4px}.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron{transform:rotate(45deg)}.mat-mdc-tab-header-pagination-chevron{border-style:solid;border-width:2px 2px 0 0;height:8px;width:8px;border-color:var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface))}.mat-mdc-tab-header-pagination-disabled{box-shadow:none;cursor:default;pointer-events:none}.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron{opacity:.4}.mat-mdc-tab-list{flex-grow:1;position:relative;transition:transform 500ms cubic-bezier(0.35, 0, 0.25, 1)}._mat-animation-noopable .mat-mdc-tab-list{transition:none}.mat-mdc-tab-label-container{display:flex;flex-grow:1;overflow:hidden;z-index:1;border-bottom-style:solid;border-bottom-width:var(--mat-tab-divider-height, 1px);border-bottom-color:var(--mat-tab-divider-color, var(--mat-sys-surface-variant))}.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container{border-bottom:none;border-top-style:solid;border-top-width:var(--mat-tab-divider-height, 1px);border-top-color:var(--mat-tab-divider-color, var(--mat-sys-surface-variant))}.mat-mdc-tab-labels{display:flex;flex:1 0 auto}[mat-align-tabs=center]>.mat-mdc-tab-header .mat-mdc-tab-labels{justify-content:center}[mat-align-tabs=end]>.mat-mdc-tab-header .mat-mdc-tab-labels{justify-content:flex-end}.cdk-drop-list .mat-mdc-tab-labels,.mat-mdc-tab-labels.cdk-drop-list{min-height:var(--mat-tab-container-height, 48px)}.mat-mdc-tab::before{margin:5px}@media(forced-colors: active){.mat-mdc-tab[aria-disabled=true]{color:GrayText}}
`],encapsulation:2})}return n})(),th=new re("MAT_TABS_CONFIG"),dc=(()=>{class n extends Zn{_host=p(cs);_ngZone=p(pe);_centeringSub=qe.EMPTY;_leavingSub=qe.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(st(this._host._isCenterPosition())).subscribe(e=>{this._host._content&&e&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=q({type:n,selectors:[["","matTabBodyHost",""]],features:[y]})}return n})(),cs=(()=>{class n{_elementRef=p(ie);_dir=p(Dr,{optional:!0});_ngZone=p(pe);_injector=p(Xe);_renderer=p(Zt);_diAnimationsDisabled=Jt();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=qe.EMPTY;_position;_previousPosition;_onCentering=new P;_beforeCentering=new P;_afterLeavingCenter=new P;_onCentered=new P(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(e){this._positionIndex=e,this._computePositionAnimationState()}constructor(){if(this._dir){let e=p(He);this._dirChangeSubscription=this._dir.change.subscribe(t=>{this._computePositionAnimationState(t),e.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),Lr(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(e=>e()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let e=this._elementRef.nativeElement,t=o=>{o.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),o.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(e,"transitionstart",o=>{o.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(e,"transitionend",t),this._renderer.listen(e,"transitioncancel",t)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let e=this._position==="center";this._beforeCentering.emit(e),e&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(e){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",e)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(e=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=e=="ltr"?"left":"right":this._positionIndex>0?this._position=e=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),Lr(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-tab-body"]],viewQuery:function(t,o){if(t&1&&ve(dc,5)(Nb,5),t&2){let i;J(i=W())&&(o._portalHost=i.first),J(i=W())&&(o._contentElement=i.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(t,o){t&2&&T("inert",o._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(t,o){t&1&&(a(0,"div",1,0),xe(2,Lb,0,0,"ng-template",2),l()),t&2&&ee("mat-tab-body-content-left",o._position==="left")("mat-tab-body-content-right",o._position==="right")("mat-tab-body-content-can-animate",o._position==="center"||o._previousPosition==="center")},dependencies:[dc,ac],styles:[`.mat-mdc-tab-body{top:0;left:0;right:0;bottom:0;position:absolute;display:block;overflow:hidden;outline:0;flex-basis:100%}.mat-mdc-tab-body.mat-mdc-tab-body-active{position:relative;overflow-x:hidden;overflow-y:auto;z-index:1;flex-grow:1}.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active{overflow-y:hidden}.mat-mdc-tab-body-content{height:100%;overflow:auto;transform:none;visibility:hidden}.mat-tab-body-animating>.mat-mdc-tab-body-content,.mat-mdc-tab-body-active>.mat-mdc-tab-body-content{visibility:visible}.mat-tab-body-animating>.mat-mdc-tab-body-content{min-height:1px}.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content{overflow:hidden}.mat-tab-body-content-can-animate{transition:transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1)}.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate{transition:none}.mat-tab-body-content-left{transform:translate3d(-100%, 0, 0)}.mat-tab-body-content-right{transform:translate3d(100%, 0, 0)}
`],encapsulation:2})}return n})(),fc=(()=>{class n{_elementRef=p(ie);_changeDetectorRef=p(He);_ngZone=p(pe);_tabsSubscription=qe.EMPTY;_tabLabelSubscription=qe.EMPTY;_tabBodySubscription=qe.EMPTY;_diAnimationsDisabled=Jt();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new ar;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(e){this._fitInkBarToContent=e,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){this._indexToSelect=isNaN(e)?null:e}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(e){let t=e+"";this._animationDuration=/^\d+$/.test(t)?e+"ms":t}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(e){this._contentTabIndex=isNaN(e)?null:e}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let t=this._elementRef.nativeElement.classList;t.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),e&&t.add("mat-tabs-with-background",`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new P;focusChange=new P;animationDone=new P;selectedTabChange=new P(!0);_groupId;_isServer=!p(Oe).isBrowser;constructor(){let e=p(th,{optional:!0});this._groupId=p(Gr).getId("mat-tab-group-"),this.animationDuration=e&&e.animationDuration?e.animationDuration:"500ms",this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.dynamicHeight=e&&e.dynamicHeight!=null?e.dynamicHeight:!1,e?.contentTabIndex!=null&&(this.contentTabIndex=e.contentTabIndex),this.preserveContent=!!e?.preserveContent,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0,this.alignTabs=e&&e.alignTabs!=null?e.alignTabs:null}ngAfterContentChecked(){let e=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=e){let t=this._selectedIndex==null;if(!t){this.selectedTabChange.emit(this._createChangeEvent(e));let o=this._tabBodyWrapper.nativeElement;o.style.minHeight=o.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((o,i)=>o.isActive=i===e),t||(this.selectedIndexChange.emit(e),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((t,o)=>{t.position=o-e,this._selectedIndex!=null&&t.position==0&&!t.origin&&(t.origin=e-this._selectedIndex)}),this._selectedIndex!==e&&(this._selectedIndex=e,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let e=this._clampTabIndex(this._indexToSelect);if(e===this._selectedIndex){let t=this._tabs.toArray(),o;for(let i=0;i<t.length;i++)if(t[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,o=t[i];break}!o&&t[e]&&Promise.resolve().then(()=>{t[e].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(e))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(st(this._allTabs)).subscribe(e=>{this._tabs.reset(e.filter(t=>t._closestTabGroup===this||!t._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(e){let t=this._tabHeader;t&&(t.focusIndex=e)}_focusChanged(e){this._lastFocusedTabIndex=e,this.focusChange.emit(this._createChangeEvent(e))}_createChangeEvent(e){let t=new ps;return t.index=e,this._tabs&&this._tabs.length&&(t.tab=this._tabs.toArray()[e]),t}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=no(...this._tabs.map(e=>e._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(e){return Math.min(this._tabs.length-1,Math.max(e||0,0))}_getTabLabelId(e,t){return e.id||`${this._groupId}-label-${t}`}_getTabContentId(e){return`${this._groupId}-content-${e}`}_setTabBodyWrapperHeight(e){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=e;return}let t=this._tabBodyWrapper.nativeElement;t.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(t.style.height=e+"px")}_removeTabBodyWrapperHeight(){let e=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=e.clientHeight,e.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(e,t,o){t.focusIndex=o,e.disabled||(this.selectedIndex=o)}_getTabIndex(e){let t=this._lastFocusedTabIndex??this.selectedIndex;return e===t?0:-1}_tabFocusChanged(e,t){e&&e!=="mouse"&&e!=="touch"&&(this._tabHeader.focusIndex=t)}_bodyCentered(e){e&&this._tabBodies?.forEach((t,o)=>t._setActiveClass(o===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=u({type:n,selectors:[["mat-tab-group"]],contentQueries:function(t,o,i){if(t&1&&lr(i,fs,5),t&2){let m;J(m=W())&&(o._allTabs=m)}},viewQuery:function(t,o){if(t&1&&ve($b,5)(Bb,5)(cs,5),t&2){let i;J(i=W())&&(o._tabBodyWrapper=i.first),J(i=W())&&(o._tabHeader=i.first),J(i=W())&&(o._tabBodies=i)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(t,o){t&2&&(T("mat-align-tabs",o.alignTabs),R("mat-"+(o.color||"primary")),Ne("--mat-tab-animation-duration",o.animationDuration),ee("mat-mdc-tab-group-dynamic-height",o.dynamicHeight)("mat-mdc-tab-group-inverted-header",o.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",o.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",Z],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",Z],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",Z],selectedIndex:[2,"selectedIndex","selectedIndex",Er],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",Er],disablePagination:[2,"disablePagination","disablePagination",Z],disableRipple:[2,"disableRipple","disableRipple",Z],preserveContent:[2,"preserveContent","preserveContent",Z],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[B([{provide:pc,useExisting:n}])],ngContentSelectors:us,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(t,o){t&1&&(Ce(),a(0,"mat-tab-header",3,0),C("indexFocused",function(m){return o._focusChanged(m)})("selectFocusedIndex",function(m){return o.selectedIndex=m}),O(2,Hb,8,17,"div",4,we),l(),E(4,Gb,1,0),a(5,"div",5,1),O(7,Ub,1,10,"mat-tab-body",6,we),l()),t&2&&(c("selectedIndex",o.selectedIndex||0)("disableRipple",o.disableRipple)("disablePagination",o.disablePagination),Bs("aria-label",o.ariaLabel)("aria-labelledby",o.ariaLabelledby),s(2),A(o._tabs),s(2),F(o._isServer?4:-1),s(),ee("_mat-animation-noopable",o._animationsDisabled()),s(2),A(o._tabs))},dependencies:[eh,uc,ja,Qn,Zn,cs],styles:[`.mdc-tab{min-width:90px;padding:0 24px;display:flex;flex:1 0 auto;justify-content:center;box-sizing:border-box;border:none;outline:none;text-align:center;white-space:nowrap;cursor:pointer;z-index:1;touch-action:manipulation}.mdc-tab__content{display:flex;align-items:center;justify-content:center;height:inherit;pointer-events:none}.mdc-tab__text-label{transition:150ms color linear;display:inline-block;line-height:1;z-index:2}.mdc-tab--active .mdc-tab__text-label{transition-delay:100ms}._mat-animation-noopable .mdc-tab__text-label{transition:none}.mdc-tab-indicator{display:flex;position:absolute;top:0;left:0;justify-content:center;width:100%;height:100%;pointer-events:none;z-index:1}.mdc-tab-indicator__content{transition:var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);transform-origin:left;opacity:0}.mdc-tab-indicator__content--underline{align-self:flex-end;box-sizing:border-box;width:100%;border-top-style:solid}.mdc-tab-indicator--active .mdc-tab-indicator__content{opacity:1}._mat-animation-noopable .mdc-tab-indicator__content,.mdc-tab-indicator--no-transition .mdc-tab-indicator__content{transition:none}.mat-mdc-tab-ripple.mat-mdc-tab-ripple{position:absolute;top:0;left:0;bottom:0;right:0;pointer-events:none}.mat-mdc-tab{-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-decoration:none;background:none;height:var(--mat-tab-container-height, 48px);font-family:var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));font-size:var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));letter-spacing:var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));line-height:var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));font-weight:var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight))}.mat-mdc-tab.mdc-tab{flex-grow:0}.mat-mdc-tab .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-indicator-color, var(--mat-sys-primary));border-top-width:var(--mat-tab-active-indicator-height, 2px);border-radius:var(--mat-tab-active-indicator-shape, 0)}.mat-mdc-tab:hover .mdc-tab__text-label{color:var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab:focus .mdc-tab__text-label{color:var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label{color:var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,.mat-mdc-tab.mdc-tab--active .mat-ripple-element{background-color:var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label{color:var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary))}.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label{color:var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary))}.mat-mdc-tab.mat-mdc-tab-disabled{opacity:.4;pointer-events:none}.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content{pointer-events:none}.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element{background-color:var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant))}.mat-mdc-tab .mdc-tab__ripple::before{content:"";display:block;position:absolute;top:0;left:0;right:0;bottom:0;opacity:0;pointer-events:none;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab .mdc-tab__text-label{color:var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));display:inline-flex;align-items:center}.mat-mdc-tab .mdc-tab__content{position:relative;pointer-events:auto}.mat-mdc-tab:hover .mdc-tab__ripple::before{opacity:.04}.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before,.mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before{opacity:.12}.mat-mdc-tab .mat-ripple-element{opacity:.12;background-color:var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface))}.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs>.mat-mdc-tab-header .mat-mdc-tab{flex-grow:1}.mat-mdc-tab-group{display:flex;flex-direction:column;max-width:100%}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination{background-color:var(--mat-tab-background-color)}.mat-mdc-tab-group.mat-tabs-with-background.mat-primary>.mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background.mat-primary>.mat-mdc-tab-header .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary)>.mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary)>.mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-focus-indicator::before,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-focus-indicator::before{border-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-ripple-element,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mdc-tab__ripple::before,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-ripple-element,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mdc-tab__ripple::before{background-color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,.mat-mdc-tab-group.mat-tabs-with-background>.mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron{color:var(--mat-tab-foreground-color)}.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header{flex-direction:column-reverse}.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline{align-self:flex-start}.mat-mdc-tab-body-wrapper{position:relative;overflow:hidden;display:flex;transition:height 500ms cubic-bezier(0.35, 0, 0.25, 1)}.mat-mdc-tab-body-wrapper._mat-animation-noopable{transition:none !important;animation:none !important}
`],encapsulation:2})}return n})(),ps=class{index;tab};var gc=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=Me({type:n});static \u0275inj=Fe({imports:[Yt]})}return n})();var nh=(n,r)=>r.label;function oh(n,r){if(n&1&&(a(0,"mat-tab",1),x(1,"markdown",2),Je(2,"language"),l()),n&2){let e=r.$implicit;c("label",e.label),s(),c("data",lo(2,2,e.content,e.language))}}var na=class n{codeAssets=[];static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["code-tabs"]],inputs:{codeAssets:"codeAssets"},decls:3,vars:0,consts:[["mat-stretch-tabs","false","dynamicHeight",""],[3,"label"],[3,"data"]],template:function(e,t){e&1&&(a(0,"mat-tab-group",0),O(1,oh,3,5,"mat-tab",1,nh),l()),e&2&&(s(),A(t.codeAssets))},dependencies:[gc,fs,fc,dn,mn,Eo],encapsulation:2})};var ih=["*"],oa=class n{title="";static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["demo-card"]],inputs:{title:"title"},ngContentSelectors:ih,decls:5,vars:1,consts:[[1,"demo-card"],[1,"demo-body"]],template:function(e,t){e&1&&(Ce(),N(0,"div",0)(1,"h2"),d(2),L(),N(3,"div",1),ge(4),L()()),e&2&&(s(2),v(t.title))},styles:[".demo-card[_ngcontent-%COMP%]{border:1px solid var(--border);border-radius:10px;padding:20px;margin-bottom:30px;background:var(--surface);color:var(--body)}.demo-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-family:var(--mono);color:var(--bright);margin:0 0 1rem}"]})};function ah(n,r){if(n&1&&(x(0,"markdown",0),Je(1,"json"),Je(2,"language")),n&2){let e=f();c("data",lo(2,3,er(1,1,e.value),"javascript"))}}var ia=class n{value;static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["result-viewer"]],inputs:{value:"value"},decls:1,vars:1,consts:[[3,"data"]],template:function(e,t){e&1&&E(0,ah,3,6,"markdown",0),e&2&&F(t.value?0:-1)},dependencies:[dn,mn,co,Eo],styles:["[_nghost-%COMP%]{display:block;font-family:var(--mono);color:var(--body)}"]})};var lh=["demoContainer"];function mh(n,r){}function dh(n,r){if(n&1&&(a(0,"h1"),d(1),l(),a(2,"div",1),x(3,"markdown",2),l(),a(4,"div",3)(5,"demo-card",4),xe(6,mh,0,0,"ng-template",null,0,Br),l(),a(8,"demo-card",5),x(9,"result-viewer",6),l()(),x(10,"code-tabs",7)(11,"br")(12,"br")),n&2){let e=f();s(),v(e.example.title),s(2),c("data",e.example.description),s(6),c("value",e.formValue),s(),c("codeAssets",e.example.assets)}}var aa=class n{constructor(r,e){this.route=r;this.cd=e}container;example;compRef;formValue;codeAssets=[];sub;loadComponent(){this.container.clear(),this.compRef=this.container.createComponent(this.example.component,{bindings:[Os("formChange",r=>{this.formValue=r})]})}ngAfterViewInit(){this.sub=this.route.params.subscribe(r=>{this.example=Pn.find(e=>e.id===r.id),this.formValue=void 0,this.cd.detectChanges(),this.loadComponent()})}ngOnDestroy(){this.compRef&&(this.compRef.destroy(),this.compRef=void 0),this.container?.clear(),this.sub?.unsubscribe()}static \u0275fac=function(e){return new(e||n)(Ln(Xs),Ln(He))};static \u0275cmp=u({type:n,selectors:[["app-example-page"]],viewQuery:function(e,t){if(e&1&&ve(lh,5,mt),e&2){let o;J(o=W())&&(t.container=o.first)}},decls:1,vars:1,consts:[["demoContainer",""],[1,"info"],[3,"data"],[1,"demo-layout"],["title","Live Demo"],["title","Result"],[3,"value"],[3,"codeAssets"]],template:function(e,t){e&1&&E(0,dh,13,4),e&2&&F(t.example?0:-1)},dependencies:[oa,ia,dn,mn,na],styles:[".info[_ngcontent-%COMP%]{max-width:800px}[_nghost-%COMP%]{display:block;padding:2rem 1.5rem 3rem;color:var(--body);background:radial-gradient(circle at top right,rgba(61,207,182,.08),transparent 28%),linear-gradient(180deg,#0d111700,#0d11171f)}h1[_ngcontent-%COMP%]{font-family:var(--mono);color:var(--bright);letter-spacing:-.03em;margin:0 0 .75rem}.info[_ngcontent-%COMP%]{max-width:760px;color:var(--muted)}"]})};var sa=(n,r)=>r.n,hc=(n,r)=>r.title;function ch(n,r){if(n&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),x(3,"span",55),l()),n&2){let e=r.$implicit;s(2),v(e.n),s(),c("innerHTML",e.html,Nn)}}function ph(n,r){if(n&1&&(a(0,"div",29)(1,"div",56),d(2),l(),a(3,"div",57),d(4),l(),a(5,"div",58),d(6),l()()),n&2){let e=r.$implicit;s(2),ne(" ",e.icon," "),s(2),v(e.title),s(2),v(e.desc)}}function uh(n,r){if(n&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),x(3,"span",55),l()),n&2){let e=r.$implicit;s(2),v(e.n),s(),c("innerHTML",e.html,Nn)}}function fh(n,r){if(n&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),x(3,"span",55),l()),n&2){let e=r.$implicit;s(2),v(e.n),s(),c("innerHTML",e.html,Nn)}}function gh(n,r){if(n&1&&(a(0,"a",41)(1,"span",59),d(2),l(),a(3,"div",60),d(4),l(),a(5,"div",61),d(6),l(),a(7,"div",62),d(8,"\u2192 view"),l()()),n&2){let e=r.$implicit;c("routerLink",e.route),s(),ee("wild",e.tag==="wild"),s(),v(e.tag),s(2),v(e.title),s(2),v(e.desc)}}function bh(n,r){if(n&1&&(a(0,"pre",22)(1,"span",54),d(2),l(),x(3,"span",55),l()),n&2){let e=r.$implicit;s(2),v(e.n),s(),c("innerHTML",e.html,Nn)}}var la=class n{heroInstall="npm i @preforms/ts @preforms/angular";heroSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">UserName</span>({'},{n:2,html:'  <span class="prop">required</span><span class="op">:</span> <span class="kw">true</span>,'},{n:3,html:'  <span class="prop">triggers</span><span class="op">:</span> ['},{n:4,html:"    {"},{n:5,html:'      <span class="prop">on</span><span class="op">:</span> <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>, <span class="annot annot-teal">reacts to input</span>'},{n:6,html:'      <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">VALIDATE_ASYNC</span>, <span class="annot annot-indigo">async validation</span>'},{n:7,html:'      <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/check/$value"</span>,'},{n:8,html:"    },"},{n:9,html:"  ],"},{n:10,html:"})"},{n:11,html:"&nbsp;"},{n:12,html:'<span class="kw">new</span> <span class="fn">Select</span>({'},{n:13,html:'  <span class="prop">key</span><span class="op">:</span> <span class="str">"region"</span>,'},{n:14,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:15,html:'    <span class="prop">on</span><span class="op">:</span> <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">INIT</span>, <span class="annot annot-amber">fires on load</span>'},{n:16,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">FETCH</span>,'},{n:17,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/regions"</span>,'},{n:18,html:'    <span class="prop">projection</span><span class="op">:</span> {'},{n:19,html:'      <span class="prop">target</span><span class="op">:</span> <span class="str">"options"</span>, <span class="annot annot-teal">patches the field</span>'},{n:20,html:'      <span class="prop">source</span><span class="op">:</span> <span class="str">"results"</span>,'},{n:21,html:"    },"},{n:22,html:"  }],"},{n:23,html:"})"}];asyncSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">UserName</span>({'},{n:2,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:3,html:'    <span class="prop">on</span><span class="op">:</span>     <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>,'},{n:4,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">VALIDATE_ASYNC</span>,'},{n:5,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/username/$value"</span>,'},{n:6,html:"  }],"},{n:7,html:"})"}];selectSnippet=[{n:1,html:'<span class="kw">new</span> <span class="fn">Select</span>({'},{n:2,html:'  <span class="prop">key</span><span class="op">:</span> <span class="str">"city"</span>,'},{n:3,html:'  <span class="prop">triggers</span><span class="op">:</span> [{'},{n:4,html:'    <span class="prop">on</span><span class="op">:</span>     <span class="cls">FieldEventType</span><span class="op">.</span><span class="prop">CHANGE</span>,'},{n:5,html:'    <span class="prop">watchField</span><span class="op">:</span> <span class="str">"country"</span>,'},{n:6,html:'    <span class="prop">do</span><span class="op">:</span> <span class="cls">TriggerAction</span><span class="op">.</span><span class="prop">FETCH</span>,'},{n:7,html:'    <span class="prop">fetchUrl</span><span class="op">:</span> <span class="str">"/api/cities/$country"</span>,'},{n:8,html:'    <span class="prop">projection</span><span class="op">:</span> { <span class="prop">target</span><span class="op">:</span> <span class="str">"options"</span> },'},{n:9,html:"  }],"},{n:10,html:"})"}];customFieldSnippet=[{n:1,html:'<span class="cm">// 1. Extend FormField</span>'},{n:2,html:'<span class="kw">export class</span> <span class="cls">EditorField</span> <span class="kw">extends</span> <span class="cls">FormField</span><span class="op">&lt;</span><span class="kw">string</span><span class="op">&gt;</span> {'},{n:3,html:'  <span class="fn">constructor</span>(<span class="prop">key</span><span class="op">:</span> <span class="kw">string</span>) {'},{n:4,html:'    <span class="kw">super</span>({ <span class="prop">component</span><span class="op">:</span> <span class="str">"editor"</span>, key });'},{n:5,html:"  }"},{n:6,html:"}"},{n:7,html:"&nbsp;"},{n:8,html:'<span class="cm">// 2. Register with lazy loader</span>'},{n:9,html:'<span class="fn">providePreformsLazyFields</span>([{'},{n:10,html:'  <span class="prop">type</span><span class="op">:</span> <span class="str">"editor"</span>,'},{n:11,html:'  <span class="prop">loader</span><span class="op">:</span> () <span class="op">=&gt;</span>'},{n:12,html:'    <span class="kw">import</span>(<span class="str">"./editor.component"</span>)'},{n:13,html:'      .<span class="fn">then</span>(m <span class="op">=&gt;</span> m.<span class="cls">EditorComponent</span>),'},{n:14,html:"}])"}];features=[{icon:"\u26A1",title:"Trigger system",desc:"Attach async validation, fetches, patches, toggles, dialogs, and resets to any field event."},{icon:"\u2198",title:"API projections",desc:"Fetch remote data on INIT, reshape it, and patch it straight into form state."},{icon:"\u2211",title:"Aggregates",desc:"Validate dynamic arrays with product, sum, unique, and other cross-row rules."},{icon:"\u291E",title:"FieldArray",desc:"Build repeatable rows with add/remove actions, per-row calculations, and array-level validation."},{icon:"\u0192",title:"OutputField",desc:"Define calculated fields that react to other values without wiring extra subscriptions."},{icon:"\u25D1",title:"Lazy loading",desc:"Register heavy custom field components only when the form actually needs them."}];examples=[{title:"Field types",tag:"reference",route:"/examples/form-fields",desc:"The built-in field catalog and how they fit together."},{title:"Async validation",tag:"async",route:"/examples/async-validation",desc:"Server-side checks wired from a single trigger."},{title:"Dependent selects",tag:"fetch",route:"/examples/dynamic-select-fetch",desc:"Cascading dropdowns driven by parent field changes."},{title:"Cart builder",tag:"arrays",route:"/examples/cart-builder",desc:"Dynamic rows, subtotals, and aggregate cart rules."},{title:"Lazy-loaded fields",tag:"lazy",route:"/examples/lazy-loading",desc:"Custom components that load only when they are needed."},{title:"Pokemon battle",tag:"wild",route:"/examples/dynamic-select-fetch-remote",desc:"A full Pokemon battle powered by form state. Yes, really."}];copyInstall(r){let e=r.currentTarget;e&&navigator.clipboard.writeText(this.heroInstall).then(()=>{let t=e.textContent??"copy";e.textContent="copied!",window.setTimeout(()=>{e.textContent=t},1200)})}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-home"]],decls:152,vars:1,consts:[[1,"hero"],[1,"hero-inner"],[1,"hero-left"],[1,"hero-eyebrow"],[1,"hero-headline"],[1,"hl"],[1,"hero-sub"],[1,"install-box"],[1,"install-prompt"],["id","install-cmd",1,"install-cmd"],["type","button",1,"copy-btn",3,"click"],[1,"hero-ctas"],["routerLink","/examples/form-fields",1,"btn-primary"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer",1,"btn-ghost"],[1,"hero-right"],[1,"code-card"],[1,"code-titlebar"],[1,"dot","dot-r"],[1,"dot","dot-y"],[1,"dot","dot-g"],[1,"code-filename"],[1,"code-body"],[1,"code-line"],[1,"band"],[1,"section-inner"],[1,"section-label"],[1,"section-title"],[1,"section-sub"],[1,"features-grid"],[1,"feat"],[1,"section-inner","split-section"],[1,"split-content"],[1,"split-points"],[1,"point"],[1,"mini-stack"],[1,"mini-code"],[1,"mini-code-title"],[1,"mini-dot",2,"background","var(--green)"],[1,"mini-code-body"],[1,"mini-dot",2,"background","var(--amber)"],[1,"examples-grid"],[1,"ex-card",3,"routerLink"],[1,"mini-dot",2,"background","var(--indigo)"],[1,"cta-section"],[1,"cta-inner"],[1,"cta-title",2,"line-height","50px"],[1,"cta-sub"],[1,"cta-btns"],[1,"footer"],[1,"footer-inner"],[1,"footer-links"],["routerLink","/examples/form-fields"],["routerLink","/examples/cart-builder"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer"],[1,"ln"],[3,"innerHTML"],[1,"feat-icon","indigo"],[1,"feat-title"],[1,"feat-desc"],[1,"ex-tag"],[1,"ex-title"],[1,"ex-desc"],[1,"ex-arrow"]],template:function(e,t){e&1&&(a(0,"section",0)(1,"div",1)(2,"div",2)(3,"div",3),d(4,"Angular \xB7 TypeScript \xB7 Open Source"),l(),a(5,"h1",4),d(6," Define fields."),x(7,"br"),d(8," Attach triggers."),x(9,"br"),a(10,"span",5),d(11,"Ship the form."),l()(),a(12,"p",6),d(13," A TypeScript-first form engine for Angular. Async validation, API-driven selects, dynamic arrays, lazy-loaded components, and custom field models all declared in field models, no component glue. "),l(),a(14,"div",7)(15,"span",8),d(16,"$"),l(),a(17,"span",9),d(18),l(),a(19,"button",10),C("click",function(i){return t.copyInstall(i)}),d(20,"copy"),l()(),a(21,"div",11)(22,"a",12),d(23,"Read the docs"),l(),a(24,"a",13),d(25," View on GitHub "),l()()(),a(26,"div",14)(27,"div",15)(28,"div",16),x(29,"span",17)(30,"span",18)(31,"span",19),a(32,"span",20),d(33,"login.component.ts"),l()(),a(34,"div",21),O(35,ch,4,2,"pre",22,sa),l()()()()(),a(37,"section",23)(38,"div",24)(39,"div",25),d(40,"What it does"),l(),a(41,"h2",26),d(42,"All the hard parts, declared."),l(),a(43,"p",27),d(44," The common patterns in complex forms, extracted into a composable model layer. "),l(),a(45,"div",28),O(46,ph,7,3,"div",29,hc),l()()(),a(48,"section",23)(49,"div",30)(50,"div",31)(51,"div",25),d(52,"Triggers"),l(),a(53,"h2",26),d(54,"One object replaces a subscriber."),l(),a(55,"p",27),d(56," Triggers are the unit of reactivity in Preforms. Attach them to any field, point them at an event, and let the engine handle the rest. "),l(),a(57,"div",32)(58,"div",33),x(59,"span"),a(60,"p"),d(61,"Async validation hits your API without handwritten glue."),l()(),a(62,"div",33),x(63,"span"),a(64,"p"),d(65,"A dependent select fetches its options when a parent value changes."),l()(),a(66,"div",33),x(67,"span"),a(68,"p"),d(69,"A dialog opens when an icon is clicked and closes on a button command."),l()(),a(70,"div",33),x(71,"span"),a(72,"p"),d(73,"No RxJS, no ViewChild, no parent component managing it all."),l()()()(),a(74,"div",34)(75,"div",35)(76,"div",36),x(77,"span",37),d(78," Async validation "),l(),a(79,"div",38),O(80,uh,4,2,"pre",22,sa),l()(),a(82,"div",35)(83,"div",36),x(84,"span",39),d(85," Dependent select "),l(),a(86,"div",38),O(87,fh,4,2,"pre",22,sa),l()()()()(),a(89,"section",23)(90,"div",24)(91,"div",25),d(92,"Live examples"),l(),a(93,"h2",26),d(94,"See what's possible."),l(),a(95,"p",27),d(96,"Every example is interactive and linked to source."),l(),a(97,"div",40),O(98,gh,9,6,"a",41,hc),l()()(),a(100,"section",23)(101,"div",30)(102,"div")(103,"div",35)(104,"div",36),x(105,"span",42),d(106," custom-field.ts "),l(),a(107,"div",38),O(108,bh,4,2,"pre",22,sa),l()()(),a(110,"div",31)(111,"div",25),d(112,"Extensibility"),l(),a(113,"h2",26),d(114,"Custom fields in two steps."),l(),a(115,"p",27),d(116,` The engine doesn't know what an "editor" is. You tell it. Extend FormField, register an Angular component against the type key, and the renderer handles the rest. `),l(),a(117,"div",32)(118,"div",33),x(119,"span"),a(120,"p"),d(121,"Rich text editors, date pickers, map inputs, anything Angular can render."),l()(),a(122,"div",33),x(123,"span"),a(124,"p"),d(125,"Components load lazily, so there is no bundle cost until the field appears."),l()(),a(126,"div",33),x(127,"span"),a(128,"p"),d(129," Custom fields participate in triggers, validation, and aggregates like any built-in. "),l()()()()()(),a(130,"section",43)(131,"div",44)(132,"h2",45),d(133,"Ready to stop writing form glue?"),l(),a(134,"p",46),d(135," Preforms is open source and MIT licensed. The docs have working examples for every feature. "),l(),a(136,"div",47)(137,"a",12),d(138,"Read the docs"),l(),a(139,"a",13),d(140," View on GitHub "),l()()()(),a(141,"footer",48)(142,"div",49)(143,"p"),d(144,"\xA9 2026 Preforms \xB7 MIT License"),l(),a(145,"div",50)(146,"a",51),d(147,"Docs"),l(),a(148,"a",52),d(149,"Examples"),l(),a(150,"a",53),d(151,"GitHub"),l()()()()),e&2&&(s(18),v(t.heroInstall),s(17),A(t.heroSnippet),s(11),A(t.features),s(34),A(t.asyncSnippet),s(7),A(t.selectSnippet),s(11),A(t.examples),s(10),A(t.customFieldSnippet))},dependencies:[Fr],styles:['@charset "UTF-8";[_nghost-%COMP%]{display:block;color:var(--body)}.btn-primary[_ngcontent-%COMP%], .btn-ghost[_ngcontent-%COMP%], .feat-title[_ngcontent-%COMP%], .ex-title[_ngcontent-%COMP%], .mini-code-title[_ngcontent-%COMP%], .cta-title[_ngcontent-%COMP%], .section-title[_ngcontent-%COMP%], .section-label[_ngcontent-%COMP%], .hero-eyebrow[_ngcontent-%COMP%], .hero-headline[_ngcontent-%COMP%]{font-family:var(--mono)}.hero[_ngcontent-%COMP%]{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:7rem 1.5rem 4rem;position:relative;overflow:hidden}.hero[_ngcontent-%COMP%]:before{content:"";position:absolute;top:-20%;left:50%;width:900px;height:600px;transform:translate(-50%);background:radial-gradient(ellipse at center,rgba(124,107,255,.13) 0%,transparent 70%);pointer-events:none}.hero-inner[_ngcontent-%COMP%], .section-inner[_ngcontent-%COMP%]{max-width:1160px;margin:0 auto}.hero-inner[_ngcontent-%COMP%]{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}.hero-eyebrow[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;margin-bottom:1.5rem;padding:.3rem .75rem;border-radius:999px;text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;color:var(--teal);background:var(--teal-dim);border:1px solid rgba(61,207,182,.25)}.hero-headline[_ngcontent-%COMP%]{margin:0 0 1.25rem;color:var(--bright);font-size:clamp(2rem,4vw,3.1rem);line-height:1.15;letter-spacing:-.03em}.hero-headline[_ngcontent-%COMP%]   .hl[_ngcontent-%COMP%]{color:var(--indigo)}.hero-sub[_ngcontent-%COMP%]{max-width:440px;margin:0 0 2rem;color:var(--muted);line-height:1.7;font-size:1.05rem}.install-box[_ngcontent-%COMP%]{display:inline-flex;align-items:center;width:fit-content;overflow:hidden;margin-bottom:1.75rem;border:1px solid var(--border);border-radius:8px;background:var(--surface)}.install-prompt[_ngcontent-%COMP%]{padding:.65rem .9rem;color:var(--muted);-webkit-user-select:none;user-select:none}.install-cmd[_ngcontent-%COMP%]{padding:.65rem 1.1rem .65rem 0;color:var(--green)}.copy-btn[_ngcontent-%COMP%]{padding:.65rem .85rem;border:0;border-left:1px solid var(--border);background:transparent;color:var(--muted);cursor:pointer}.hero-ctas[_ngcontent-%COMP%], .cta-btns[_ngcontent-%COMP%]{display:flex;gap:.75rem;flex-wrap:wrap}.btn-primary[_ngcontent-%COMP%], .btn-ghost[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;padding:.7rem 1.5rem;border-radius:7px;text-decoration:none;border:1px solid var(--border)}.btn-primary[_ngcontent-%COMP%]{color:#fff;background:var(--indigo);border-color:transparent}.btn-ghost[_ngcontent-%COMP%]{color:var(--body)}.code-card[_ngcontent-%COMP%], .mini-code[_ngcontent-%COMP%], .ex-card[_ngcontent-%COMP%]{background:var(--surface);border:1px solid var(--border);border-radius:12px}.code-card[_ngcontent-%COMP%]{overflow:hidden;box-shadow:0 24px 64px #00000080}.code-titlebar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;padding:.75rem 1rem;border-bottom:1px solid var(--border);background:var(--card)}.dot[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:50%}.dot-r[_ngcontent-%COMP%]{background:#ff5f56}.dot-y[_ngcontent-%COMP%]{background:#ffbd2e}.dot-g[_ngcontent-%COMP%]{background:#27c93f}.code-filename[_ngcontent-%COMP%]{margin-left:.5rem;color:var(--muted);font-size:.72rem}.code-body[_ngcontent-%COMP%], .mini-code-body[_ngcontent-%COMP%]{margin:0;padding:1.25rem;overflow:auto;color:var(--body);font-family:var(--mono);font-size:.8rem;line-height:1.75}.code-line[_ngcontent-%COMP%]{display:grid;grid-template-columns:2.5rem 1fr;align-items:start;margin:0;font:inherit;line-height:inherit}.ln[_ngcontent-%COMP%]{color:#3b4048;text-align:right;padding-right:1rem;-webkit-user-select:none;user-select:none}[_nghost-%COMP%]     .kw{color:#c792ea}[_nghost-%COMP%]     .fn{color:#82aaff}[_nghost-%COMP%]     .str{color:#c3e88d}[_nghost-%COMP%]     .num{color:#f78c6c}[_nghost-%COMP%]     .cm{color:#546e7a;font-style:italic}[_nghost-%COMP%]     .prop{color:#ffcb6b}[_nghost-%COMP%]     .cls{color:var(--teal)}[_nghost-%COMP%]     .op{color:#89ddff}[_nghost-%COMP%]     .annot{display:inline-flex;align-items:center;gap:.35rem;margin-left:.75rem;padding:.15rem .5rem .15rem .4rem;border-radius:4px;font-family:Inter,sans-serif;font-size:.68rem;font-weight:500;letter-spacing:.01em;white-space:nowrap;vertical-align:middle}[_nghost-%COMP%]     .annot:before{content:"\\2190";opacity:.7;font-size:.6rem}[_nghost-%COMP%]     .annot-indigo{color:var(--indigo);background:var(--indigo-dim);border:1px solid rgba(124,107,255,.25)}[_nghost-%COMP%]     .annot-teal{color:var(--teal);background:var(--teal-dim);border:1px solid rgba(61,207,182,.25)}[_nghost-%COMP%]     .annot-amber{color:var(--amber);background:#f0a0501a;border:1px solid rgba(240,160,80,.25)}.band[_ngcontent-%COMP%], .cta-section[_ngcontent-%COMP%]{padding:6rem 1.5rem}.section-inner[_ngcontent-%COMP%]{width:100%}.section-label[_ngcontent-%COMP%]{margin-bottom:.75rem;font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--indigo)}.section-title[_ngcontent-%COMP%]{margin:0 0 .75rem;color:var(--bright);font-size:clamp(1.6rem,3vw,2.2rem);line-height:1.2;letter-spacing:-.025em}.section-sub[_ngcontent-%COMP%], .cta-sub[_ngcontent-%COMP%]{max-width:540px;margin:0 0 3rem;color:var(--muted);line-height:1.7}.features-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;overflow:hidden;border:1px solid var(--border);border-radius:12px}.feat[_ngcontent-%COMP%]{padding:1.75rem 1.5rem;background:var(--surface);transition:background .2s ease,transform .2s ease}.feat[_ngcontent-%COMP%]:hover{background:var(--card);transform:translateY(-1px)}.feat-icon[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;width:38px;height:38px;margin-bottom:1rem;border-radius:8px;font-size:1.1rem}.feat-icon.indigo[_ngcontent-%COMP%]{background:var(--indigo-dim)}.feat-title[_ngcontent-%COMP%]{margin-bottom:.5rem;color:var(--bright);font-size:.9rem;font-weight:600}.feat-desc[_ngcontent-%COMP%]{color:var(--muted);line-height:1.6;font-size:.875rem}.split-section[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}.split-points[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem;margin-top:1.5rem}.point[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;color:var(--body);line-height:1.6}.point[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{width:6px;height:6px;margin-top:.55rem;border-radius:50%;background:var(--indigo);flex-shrink:0}.point[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}.mini-stack[_ngcontent-%COMP%]{display:grid;gap:1rem}.mini-code[_ngcontent-%COMP%]{overflow:hidden}.mini-code-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;padding:.6rem 1rem;border-bottom:1px solid var(--border);background:var(--card);color:var(--muted);font-size:.7rem}.mini-dot[_ngcontent-%COMP%]{width:7px;height:7px;border-radius:50%}.examples-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem}.ex-card[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem;padding:1.25rem 1.25rem 1rem;text-decoration:none;transition:border-color .15s,transform .15s}.ex-card[_ngcontent-%COMP%]:hover{border-color:var(--indigo);transform:translateY(-2px)}.ex-tag[_ngcontent-%COMP%]{width:fit-content;padding:.2rem .5rem;border-radius:4px;text-transform:uppercase;letter-spacing:.08em;color:var(--green);background:#7ee7871a;font-size:.65rem}.ex-tag.wild[_ngcontent-%COMP%]{color:var(--amber);background:#f0a0501a}.ex-title[_ngcontent-%COMP%]{color:var(--bright);font-size:.9rem;font-weight:600}.ex-desc[_ngcontent-%COMP%]{color:var(--muted);line-height:1.5;font-size:.8rem}.ex-arrow[_ngcontent-%COMP%]{margin-top:auto;padding-top:.5rem;color:var(--indigo);font-size:.75rem}.cta-section[_ngcontent-%COMP%]{border-top:1px solid var(--border);text-align:center}.cta-inner[_ngcontent-%COMP%]{max-width:600px;margin:0 auto}.cta-section[_ngcontent-%COMP%]   .cta-sub[_ngcontent-%COMP%]{margin-right:auto;margin-left:auto}.cta-section[_ngcontent-%COMP%]   .cta-btns[_ngcontent-%COMP%]{justify-content:center}.cta-title[_ngcontent-%COMP%]{margin:0 0 1rem;color:var(--bright);font-size:clamp(1.8rem,4vw,2.6rem)}.footer[_ngcontent-%COMP%]{padding:1.5rem 2.5rem;border-top:1px solid var(--border)}.footer-inner[_ngcontent-%COMP%]{max-width:none;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}.footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--muted);font-family:var(--mono);font-size:.72rem}.footer-links[_ngcontent-%COMP%]{display:flex;gap:1.5rem}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--muted);text-decoration:none}.footer-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{color:var(--bright)}@media(max-width:800px){.topbar[_ngcontent-%COMP%]{padding:0 1rem}.nav-links[_ngcontent-%COMP%]{display:none}.hero-inner[_ngcontent-%COMP%], .split-section[_ngcontent-%COMP%], .features-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.hero-right[_ngcontent-%COMP%]{display:none}.footer-inner[_ngcontent-%COMP%]{justify-content:center;text-align:center}}']})};var yc=[{path:"",component:la,title:ns},{path:"leave-guard",component:ra,title:"Leave guard | Preforms",canDeactivate:[oc]},{path:"guides",loadComponent:()=>import("./chunk-DLM5SE6L.js").then(n=>n.GuideComponent),title:os},{path:"guides/:id",loadComponent:()=>import("./chunk-DLM5SE6L.js").then(n=>n.GuideComponent),title:Qd},{path:"examples/:id",component:aa,title:Zd}];function vc(n=12,r={uppercase:!0,lowercase:!0,numbers:!0,symbols:!0}){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZ",t="abcdefghijklmnopqrstuvwxyz",o="0123456789",i="!@#$%^&*()-_=+[]{}|;:,.<>?",m="";if(r.uppercase&&(m+=e),r.lowercase&&(m+=t),r.numbers&&(m+=o),r.symbols&&(m+=i),!m)throw new Error("At least one character type must be enabled");let _="";for(let $=0;$<n;$++)_+=m[Math.floor(Math.random()*m.length)];return _}var ma=class n{constructor(r){this.http=r}protocol="http";execute(r){let e=r.method||"GET";return this.http.request(e,r.url,{body:r.body,params:r.params})}static \u0275fac=function(e){return new(e||n)(Rr(on))};static \u0275prov=K({token:n,factory:n.\u0275fac})};var _c={providers:[gi,Xl(ma),Js(Ws()),Il({loader:on}),ks(),rc(),tl(yc),Zl([{type:"editor",loader:()=>import("./chunk-X5BGHETE.js").then(n=>n.EditorComponent)}]),{provide:Xo,useValue:{randomize:n=>{n.control&&typeof n.control.setValue=="function"&&n.control.setValue(Math.floor(Math.random()*100))},uppercase:n=>{let r=n.control.value;n.control.setValue(typeof r=="string"?r.toUpperCase():r)},increment:n=>{let r=n.control.value;n.control.setValue(typeof r=="number"?Math.min(r+1,n.field.max):r)},decrement:n=>{let r=n.control.value;n.control.setValue(typeof r=="number"?Math.max(r-1,n.field.min):r)},generatePassword:n=>{let r=vc(12,{uppercase:!0,lowercase:!0,numbers:!0,symbols:!0});n.control.setValue(r)}}},Zs(Ks()),Rs(()=>{let n=p(fo),r=p(Ys),e=p(ke);n.events.pipe($e(t=>t instanceof uo)).subscribe(t=>ec(e,r,Xd(t.urlAfterRedirects)))})]};var Or=class n{isOpen=new An(!1);isOpen$=this.isOpen.asObservable();open(){this.isOpen.next(!0)}close(){this.isOpen.next(!1)}toggle(){this.isOpen.next(!this.isOpen.value)}static \u0275fac=function(e){return new(e||n)};static \u0275prov=K({token:n,factory:n.\u0275fac,providedIn:"root"})};var hh=n=>({open:n}),yh=n=>["examples",n];function vh(n,r){if(n&1){let e=Y();a(0,"li")(1,"a",3),C("click",function(){V(e);let o=f(2);return j(o.sidenav.close())}),d(2),l()()}if(n&2){let e=r.$implicit;s(),c("routerLink",Q(2,yh,e.id)),s(),v(e.title)}}function _h(n,r){if(n&1&&(a(0,"div",1)(1,"div",2),d(2),l(),a(3,"ul"),O(4,vh,3,4,"li",null,se),l()()),n&2){let e=r.$implicit;s(2),v(e.name),s(2),A(e.examples)}}var da=class n{sidenav=p(Or);groupedExamples=[];constructor(){this.groupedExamples=this.groupByCategory(Pn)}groupByCategory(r){let e={};return r.forEach(t=>{let o=t.category||"";e[o]||(e[o]=[]),e[o].push(t)}),Object.keys(e).map(t=>({name:t,examples:e[t]}))}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-sidebar"]],decls:6,vars:5,consts:[[1,"sidebar",3,"ngClass"],[1,"category"],[1,"category-title"],[3,"click","routerLink"]],template:function(e,t){e&1&&(a(0,"nav",0),Je(1,"async"),O(2,_h,6,1,"div",1,se),x(4,"br")(5,"br"),l()),e&2&&(c("ngClass",Q(3,hh,er(1,1,t.sidenav.isOpen$))),s(2),A(t.groupedExamples))},dependencies:[Fr,en,rn],styles:[".sidebar[_ngcontent-%COMP%]{width:250px;padding:1rem;background:#161b22fa;border-right:1px solid var(--border);height:calc(100vh - 60px);overflow:auto;color:var(--body)}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]{margin-bottom:1.5rem}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   .category-title[_ngcontent-%COMP%]{font-family:var(--mono);font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--indigo);margin-bottom:.6rem}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{list-style:none;padding:0;margin:0}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{padding:.6rem .8rem;cursor:pointer;border-radius:8px;display:block}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{background:var(--card)}.sidebar[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{display:block;color:var(--body);text-decoration:none}"]})};var Ch=n=>({open:n}),ca=class n{sidenav=p(Or);static \u0275fac=function(e){return new(e||n)};static \u0275cmp=u({type:n,selectors:[["app-toolbar"]],decls:23,vars:8,consts:[[1,"topbar"],["routerLink","/",1,"nav-logo"],[1,"nav-links"],["routerLink","/examples/form-fields"],["routerLink","/examples/cart-builder"],["routerLink","/guides"],["href","https://github.com/GilSokolov/preforms","target","_blank","rel","noreferrer"],["routerLink","/examples/form-fields",1,"btn-nav"],["id","toggle-sidenav","type","button","aria-label","Toggle navigation",3,"click"],[1,"menu_icon",3,"ngClass"],[1,"bar1"],[1,"bar2"],[1,"bar3"]],template:function(e,t){e&1&&(a(0,"nav",0)(1,"a",1),d(2,"pre"),a(3,"span"),d(4,"forms"),l()(),a(5,"div",2)(6,"a",3),d(7,"Docs"),l(),a(8,"a",4),d(9,"Examples"),l(),a(10,"a",5),d(11,"Guides"),l(),a(12,"a",6),d(13,"GitHub"),l(),a(14,"a",7),d(15,"Get started \u2192"),l()(),a(16,"button",8),Je(17,"async"),C("click",function(){return t.sidenav.toggle()}),a(18,"div",9),Je(19,"async"),x(20,"div",10)(21,"div",11)(22,"div",12),l()()()),e&2&&(s(16),T("aria-expanded",er(17,2,t.sidenav.isOpen$)),s(2),c("ngClass",Q(6,Ch,er(19,4,t.sidenav.isOpen$))))},dependencies:[en,Fr,rn],styles:["#toggle-sidenav[_ngcontent-%COMP%]{background:transparent;border:none;padding:.5rem 1rem;display:none}@media only screen and (max-width:40em){#toggle-sidenav[_ngcontent-%COMP%]{display:inline}.nav-links[_ngcontent-%COMP%]{display:none!important}}.menu_icon[_ngcontent-%COMP%]{display:inline-block;cursor:pointer}.bar1[_ngcontent-%COMP%], .bar2[_ngcontent-%COMP%], .bar3[_ngcontent-%COMP%]{width:35px;height:5px;background-color:var(--bright);margin:6px 0;transition:.4s}.open[_ngcontent-%COMP%]   .bar1[_ngcontent-%COMP%]{transform:translateY(11px) rotate(-45deg)}.open[_ngcontent-%COMP%]   .bar2[_ngcontent-%COMP%]{opacity:0}.open[_ngcontent-%COMP%]   .bar3[_ngcontent-%COMP%]{transform:translateY(-11px) rotate(45deg)}.topbar[_ngcontent-%COMP%]{inset:0 0 auto;z-index:100;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 1.5rem;background:#0d1117d9;border-bottom:1px solid var(--border);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}.nav-logo[_ngcontent-%COMP%], .nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], .btn-nav[_ngcontent-%COMP%]{font-family:var(--mono)}.nav-logo[_ngcontent-%COMP%]{color:var(--bright);text-decoration:none;font-size:1rem;font-weight:700}.nav-logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--indigo)}.nav-links[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.25rem}.nav-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--muted);text-decoration:none;font-size:.875rem}.btn-nav[_ngcontent-%COMP%]{padding:.4rem .9rem;border-radius:6px;color:#fff!important;background:var(--indigo)}"]})};var xh=["content"],wh=n=>({open:n}),pa=class n{constructor(r){this.router=r}service=p(Or);platformId=p(ao);content;ngAfterViewInit(){po(this.platformId)&&this.router.events.pipe($e(r=>r instanceof uo)).subscribe(()=>{requestAnimationFrame(()=>{this.content.nativeElement.scrollTop=0})})}static \u0275fac=function(e){return new(e||n)(Ln(fo))};static \u0275cmp=u({type:n,selectors:[["app-root"]],viewQuery:function(e,t){if(e&1&&ve(xh,5),e&2){let o;J(o=W())&&(t.content=o.first)}},decls:7,vars:5,consts:[["content",""],[1,"layout",3,"ngClass"],[1,"content"]],template:function(e,t){e&1&&(x(0,"app-toolbar"),a(1,"div",1),Je(2,"async"),x(3,"app-sidebar"),a(4,"main",2,0),x(6,"router-outlet"),l()()),e&2&&(s(),c("ngClass",Q(3,wh,er(2,1,t.service.isOpen$))))},dependencies:[el,da,ca,en,rn],styles:[".layout[_ngcontent-%COMP%]{display:flex;position:fixed;transition:left .1s;overflow:hidden;height:100%;width:100%;background:radial-gradient(circle at top,rgba(124,107,255,.12),transparent 35%),linear-gradient(180deg,#0d1117,#0b0f14)}.content[_ngcontent-%COMP%]{padding:0;overflow:auto;flex:1;min-width:0}@media only screen and (max-width:800px){.layout[_ngcontent-%COMP%]{left:-250px;width:calc(100vw + 250px)}.layout.open[_ngcontent-%COMP%]{left:0}}"]})};qs(pa,_c).catch(n=>console.error(n));
