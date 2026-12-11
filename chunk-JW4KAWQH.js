import{a as V}from"./chunk-VOW5SZU3.js";import{a as j}from"./chunk-LLIJUUE5.js";import{a as A}from"./chunk-FLXSH7WD.js";import{a as q}from"./chunk-NF5ILORQ.js";import{a as N}from"./chunk-YYGN6HJK.js";import{a as f}from"./chunk-VMW7MGLN.js";import{a as S}from"./chunk-MDA6CXIO.js";import"./chunk-UVFE7QMK.js";import{a as T}from"./chunk-SB54JQWR.js";import"./chunk-SMQ72Q4A.js";import{b as B}from"./chunk-ZEPQTL5I.js";import{a as _}from"./chunk-4ZNR27NC.js";import{a as $}from"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{m as z}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import{b as C}from"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Ab as h,Bb as k,Cb as v,Db as o,Eb as i,Kb as w,Mb as d,Ob as m,Pa as n,Z as b,Zb as O,_ as g,_b as D,ac as p,bc as y,cc as x,db as P,fa as F,gc as R}from"./chunk-TISHW4DH.js";import{a as l,b as E}from"./chunk-PGHOU3HN.js";var G=(a,e)=>e.label,H=(a,e)=>e.name;function J(a,e){if(a&1){let r=w();o(0,"button",7),d("click",function(){let c=b(r).$implicit,s=m();return g(s.apply(c))}),p(1),i()}if(a&2){let r=e.$implicit,t=m();O("active",r===t.active),n(),x(" ",r.label," ")}}function L(a,e){if(a&1){let r=w();o(0,"label")(1,"code"),p(2),i(),o(3,"input",8),d("input",function(c){let s=b(r).$implicit,M=m();return g(M.set(s.name,c.target.value))}),i()()}if(a&2){let r=e.$implicit,t=m();n(2),y(r.name),n(),v("placeholder",r.fallback)("value",t.values[r.name]||"")}}var I=[{label:"System dark",scheme:"dark",tokens:{}},{label:"System light",scheme:"light",tokens:{}},{label:"Violet",scheme:"light",tokens:{"--preforms-accent":"#7c3aed","--preforms-on-accent":"#ffffff","--preforms-field":"#f5f3ff","--preforms-border":"#c4b5fd","--preforms-muted":"#6d28d9","--preforms-surface":"#ede9fe"}},{label:"Compact, square",scheme:"dark",tokens:{"--preforms-radius":"0","--preforms-gap":"0.5rem","--preforms-control-pad":"0.25rem","--preforms-pill-radius":"0"}}],Q=[{name:"--preforms-border",fallback:"currentColor 25%"},{name:"--preforms-radius",fallback:"0.5rem"},{name:"--preforms-field",fallback:"Field"},{name:"--preforms-surface",fallback:"Canvas"},{name:"--preforms-muted",fallback:"currentColor 60%"},{name:"--preforms-danger",fallback:"#dc2626"},{name:"--preforms-accent",fallback:"AccentColor"},{name:"--preforms-on-accent",fallback:"AccentColorText"},{name:"--preforms-gap",fallback:"1rem"},{name:"--preforms-control-pad",fallback:"0.5rem"},{name:"--preforms-array-pad",fallback:"0.5rem"},{name:"--preforms-dialog-radius",fallback:"var(--preforms-radius)"},{name:"--preforms-dialog-width",fallback:"min(90vw, 500px)"},{name:"--preforms-pill-radius",fallback:"999px"},{name:"--preforms-backdrop",fallback:"rgb(0 0 0 / 0.45)"},{name:"--preforms-shadow",fallback:"0 8px 24px rgb(0 0 0 / 0.2)"},{name:"--preforms-font-size-sm",fallback:"0.85rem"},{name:"--preforms-line-height",fallback:"1.4"}],u=class a{formChange=new F;presets=I;tokens=Q;active=I[0];scheme="dark";values={};fields=[new q({label:"Account",fields:[new f([new T({key:"name",label:"Name",description:"As shown on your profile",required:!0}),new N({key:"plan",label:"Plan",options:[new C({value:"free",label:"Free"}),new C({value:"pro",label:"Pro"})]})]),new T({key:"email",label:"Email",hint:"Required: leave it empty and submit to see the invalid state",required:!0}),new S({key:"notes",label:"Notes",rows:3}),new V({key:"news",label:"Send me product news"})]}),new A({label:"Actions"}),new f([new $({type:"button",label:"Open dialog",command:"show-modal",commandfor:"theme-dialog"}),new _("Save")]),new j({id:"theme-dialog",width:"420px",height:"240px",closeBtn:!0,fields:[new S({key:"comment",label:"Comment",rows:3}),new f([new _("Save")])]})];apply(e){this.active=e,this.scheme=e.scheme,this.values=l({},e.tokens)}set(e,r){let t=E(l({},this.values),{[e]:r});r.trim()||delete t[e],this.values=t,this.active=void 0}setCount(){return Object.keys(this.values).length}scopeStyle(){let e=Object.fromEntries(this.tokens.map(r=>[r.name,"initial"]));return l(l({"color-scheme":this.scheme},e),this.values)}css(){let e=Object.entries(this.values).map(([r,t])=>`  ${r}: ${t};`);return`.my-theme {
  color-scheme: ${this.scheme};${e.length?`
`+e.join(`
`):""}
}`}logData(e){this.formChange.emit(e)}static \u0275fac=function(r){return new(r||a)};static \u0275cmp=P({type:a,selectors:[["app-theming"]],outputs:{formChange:"formChange"},features:[R([B()])],decls:13,vars:5,consts:[[1,"presets"],["type","button",3,"active"],[1,"scope"],[3,"submittedData","fields"],[1,"editor"],[1,"grid"],[1,"css"],["type","button",3,"click"],[3,"input","placeholder","value"]],template:function(r,t){r&1&&(o(0,"div",0),h(1,J,2,3,"button",1,G),i(),o(3,"div",2)(4,"preforms",3),d("submittedData",function(s){return t.logData(s)}),i()(),o(5,"details",4)(6,"summary"),p(7),i(),o(8,"div",5),h(9,L,4,3,"label",null,H),i()(),o(11,"pre",6),p(12),i()),r&2&&(n(),k(t.presets),n(2),D(t.scopeStyle()),n(),v("fields",t.fields),n(3),x("Edit tokens (",t.setCount()," set)"),n(2),k(t.tokens),n(3),y(t.css()))},dependencies:[z],styles:[`app-theming{display:block}app-theming .presets{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1rem}app-theming .presets button{padding:.35rem .75rem;border:1px solid var(--border);border-radius:6px;background:transparent;color:var(--body);font:inherit;cursor:pointer}app-theming .presets button.active{border-color:var(--indigo);color:var(--indigo)}app-theming .scope{padding:1.25rem;border:1px solid var(--border);border-radius:10px;background:Canvas;color:CanvasText}app-theming .scope .preforms-input,app-theming .scope .preforms-textarea{width:100%;min-width:0}app-theming .editor{margin-top:1rem}app-theming .editor .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(18rem,1fr));gap:.5rem 1rem;margin-top:.75rem}app-theming .editor label{display:flex;flex-direction:column;gap:.2rem;font-size:.8rem;color:var(--muted)}app-theming .editor input{padding:.35rem .5rem;border:1px solid var(--border);border-radius:6px;background:var(--ink);color:var(--body);font:inherit}app-theming .css{margin:1rem 0 0;padding:.75rem 1rem;border-radius:8px;background:var(--ink);color:var(--body);font-family:var(--mono);font-size:.8rem;white-space:pre-wrap}
`],encapsulation:2})};var K=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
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
  providers: [provideNativeForms()],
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
`;var W={component:u,assets:[{label:"TS",language:"typescript",content:K}]},ue=W;export{ue as default};
