import{a as b,b as v}from"./chunk-62UHPGGW.js";import{a as c}from"./chunk-76GAHADQ.js";import{a as d}from"./chunk-4HD55VSN.js";import{a as re}from"./chunk-F7GRUJL7.js";import{a as pe}from"./chunk-ZJSFUSZR.js";import{a as ee}from"./chunk-YB55VBV4.js";import{a as oe}from"./chunk-QGRKMIA7.js";import{a as O}from"./chunk-RLHF4H7O.js";import{a as ae}from"./chunk-LMW2DJDG.js";import{a as f}from"./chunk-EUCBKZQB.js";import{a as D}from"./chunk-4LDHBA6N.js";import{a as te}from"./chunk-N7VXYKKQ.js";import{a as se,b as me}from"./chunk-WOXWHJEG.js";import{a as _}from"./chunk-XFNGA2CV.js";import"./chunk-N3XUONNV.js";import{e as ne,m as ie}from"./chunk-BITFOEDZ.js";import"./chunk-JSSA7HG2.js";import"./chunk-F7FGYMQJ.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{$b as J,Cb as B,Db as W,Eb as q,Gb as A,Hb as G,Lb as z,Mb as V,Pa as k,ac as N,cc as Q,db as w,dc as X,fa as U,g as K,gc as Z,hb as j,qa as Y}from"./chunk-TISHW4DH.js";import{a as p,b as l,d as L,h as H,i as C}from"./chunk-PGHOU3HN.js";var E=class extends f{constructor(t,o={}){let s=Array.isArray(t)?l(p({},o),{fields:t}):t,{gap:r,position:n}=s,i=L(s,["gap","position"]);super(l(p({},i),{component:"form-actions"}))}};var x=(e,t)=>`(${t}.types ?? []).reduce((total, type) => total *
    ((${e}.double ?? []).includes(type) ? 2
    : (${e}.half ?? []).includes(type) ? 0.5
    : (${e}.none ?? []).includes(type) ? 0 : 1), 1)`,M=(e,t)=>`strike ? Math.round(Math.max(5, ${e}.attack - ${t}.defense / 2)
    * (${e}.power ?? 40) / 60 * ${x(e,t)}) : 0`,de=`strike
  ? (p1.speed >= p2.speed && (p2.left ?? p2.hp) <= toEnemy
    ? (p1.left ?? p1.hp)
    : Math.max(0, (p1.left ?? p1.hp) - toPlayer))
  : null`,ce=`strike
  ? (p1.speed < p2.speed && p1.left === 0
    ? (p2.left ?? p2.hp)
    : Math.max(0, (p2.left ?? p2.hp) - toEnemy))
  : null`,le=(e,t)=>`(${x(e,t)} > 1 ? ' (super effective!)'
    : ${x(e,t)} === 0 ? ' (no effect)'
    : ${x(e,t)} < 1 ? ' (not very effective)' : '')`,ue=`
  p2.left === 0 ? p2.name + ' fainted. You win!'
  : p1.left === 0 ? p1.name + ' fainted. You lose!'
  : settled ? p1.moveName + ' took ' + toEnemy + ' HP' + ${le("p1","p2")} + '. '
    + p2.name + ' used ' + p2.moveName + ' for ' + toPlayer + ${le("p2","p1")} + '.'
  : ''`;function fe(e){let{p1:t,p2:o,result:r}=e,n=({name:i,left:s,hp:u})=>({pokemon:i,hp:`${s??u} / ${u}`});return{result:r,you:n(t),enemy:n(o)}}var F=class extends d{component="hp-meter"},m=class extends se{get max(){return Number(this.control.parent?.get("hp")?.value??0)}get left(){return Number(this.output??this.max)}};C(m,"\u0275fac",(()=>{let t;return function(r){return(t||(t=Y(m)))(r||m)}})()),C(m,"\u0275cmp",w({type:m,selectors:[["app-hp-meter"]],features:[j],decls:4,vars:10,consts:[["min","0",3,"max","low","high","optimum","value"]],template:function(o,r){o&1&&(A(0,"label"),N(1),A(2,"meter",0),N(3),G()()),o&2&&(J(r.field.className),k(),X(" HP ",r.left," / ",r.max," "),k(),z("max",r.max)("low",r.max*.25)("high",r.max*.5)("optimum",r.max)("value",r.left),k(),Q(" ",r.left," "))},encapsulation:2})),m=H([ne({component:"hp-meter"})],m);function S(e,t,o,r){let n=s=>new te({type:"text",key:s,id:`${e}-${s}`,hidden:!0}),i=new f({className:"card",fields:[new re({label:t}),new c({src:"",alt:`${t} Pokemon`,key:"image",id:`${e}-image`}),new f({className:"badges",fields:["badge1","badge2"].map(s=>new c({src:"",alt:"",key:s,id:`${e}-${s}`,className:"badge"}))}),new d({key:"typeText",id:`${e}-typeText`,label:"",className:"type-text",for:[e],calculation:`${e}.types ? 'Type: ' + ${e}.types.join(', ') : ''`}),...["name","types","hp","attack","defense","speed"].map(n),...["moveName","power","double","half","none"].map(n),new d({key:"stats",id:`${e}-stats`,label:"",for:[e],calculation:`${e}.name
          ? ${e}.name + ' \xB7 ATK ' + ${e}.attack
            + ' \xB7 DEF ' + ${e}.defense + ' \xB7 SPD ' + ${e}.speed
          : ''`}),new F({key:"left",id:`${e}-left`,for:["strike"],calculation:o})]});return new ee({key:e,hidden:!0,fields:[i],triggers:[...r,{on:"select",do:"update",state:{hidden:!1}}]})}var y="https://pokeapi.co/api/v2",g=`${y}/pokemon/random`,I=new Map;function h(e){let t=I.get(e);return t||(t=fetch(e).then(o=>o.json()),t.catch(()=>I.delete(e)),I.set(e,t)),t}async function ke(e){let{damage_relations:t}=await h(e.type.url),o=r=>r.map(n=>n.name);return{name:e.name,power:e.power??40,double:o(t.double_damage_to),half:o(t.half_damage_to),none:o(t.no_damage_to)}}function he(e,t){let o=Math.max(1,Math.floor(e.length/t));return e.filter((r,n)=>n%o===0).slice(0,t)}var ge=e=>e?.sprites?.["generation-viii"]?.["sword-shield"]?.name_icon??"";async function ye(e){let t=await Promise.all(["physical","special"].map(a=>h(`${y}/move-damage-class/${a}`))),o=await Promise.all(e.types.map(a=>h(a.type.url))),r=a=>new Set(a.flatMap(De=>De.moves.map(Me=>Me.name))),n=r(t),i=r(o),s=e.moves.map(a=>a.move).filter(a=>n.has(a.name)),u=he(s.filter(a=>i.has(a.name)),2),Oe=he(s.filter(a=>!i.has(a.name)),4-u.length),$=[...u,...Oe],R=$[Math.floor(Math.random()*$.length)];return l(p({},e),{attacks:$,hp:e.stats[0].base_stat*2,typeNames:e.types.map(a=>a.type.name),badges:[ge(o[0]),ge(o[1])],move:R&&await ke(await h(R.url))})}var He=1/8;function Ke(e){let{showdown:t}=e.sprites.other;return t.front_shiny?l(p({},e),{name:`shiny ${e.name}`,sprites:l(p({},e.sprites),{other:l(p({},e.sprites.other),{showdown:l(p({},t),{front_default:t.front_shiny})})})}):e}function we(e){let t=e===g?`${y}/pokemon/${Math.floor(Math.random()*151)+1}`:e;return K(h(t).then(o=>e===g&&Math.random()<He?ye(Ke(o)):t.includes("/pokemon/")?ye(o):t.includes("/move/")?ke(o):o))}var be=e=>({moveName:`${e}name`,power:`${e}power`,double:`${e}double`,half:`${e}half`,none:`${e}none`});function ve(e,t,o,r){return{on:e,source:t,do:"fetch",fetchUrl:o,mode:"patch",projection:{target:"value",select:r}}}function T(e,t,o,r){return ve(e,t,o,p({name:"name",types:"typeNames",badge1:"badges[0]",badge2:"badges[1]",hp:"hp",attack:"stats[1].base_stat",defense:"stats[2].base_stat",speed:"stats[5].base_stat",image:`sprites.other.showdown.${r}`},r==="front_default"?be("move."):{}))}function Ee(){return ve("change","move","$value",be(""))}var xe="p1.left === 0 || p2.left === 0";function Fe(){return[new O({key:"type",label:"1. Choose a Pokemon type",options:[],triggers:[b(`${y}/type/`,{from:"results",value:"url",label:"name"})]}),new O({key:"pokemon",label:"2. Choose your Pokemon",hidden:!0,options:[],triggers:[b("$value",{source:"type",from:"pokemon",value:"pokemon.url",label:"pokemon.name"}),{on:"select",source:"type",do:"update",state:{hidden:!1}}]}),new D({key:"strike",hidden:!0,triggers:[{on:["select","click"],source:["pokemon","newOpponent"],do:"update",target:["strike","settled"],state:{value:0}},{on:"click",source:"attack",do:"update",target:["strike","settled"],state:{value:1}}]}),new D({key:"settled",hidden:!0}),new d({key:"toEnemy",hidden:!0,for:["strike"],calculation:M("p1","p2")}),new d({key:"toPlayer",hidden:!0,for:["strike"],calculation:M("p2","p1")}),new ae({className:"arena",gap:"12px",fields:[S("p1","You",de,[T("select","pokemon","$value","back_default"),Ee()]),S("p2","Enemy",ce,[T("select","pokemon",g,"front_default"),T("click","newOpponent",g,"front_default")])]}),new c({key:"hit",src:"hit.gif",alt:"",className:"hit",hidden:!0,triggers:[{on:"click",source:"attack",do:"update",state:{hidden:!1}},{on:"click",source:"attack",do:"update",state:{hidden:!0},debounce:600}]}),new c({key:"fireworks",src:"fireworks.gif",alt:"Fireworks",className:"fireworks",hidden:!0,triggers:[v("p2.left !== 0","result")]}),new d({key:"result",className:"result",label:"",for:["settled"],calculation:ue}),new oe({key:"move",label:"3. Choose your move",className:"move",hidden:!0,options:[],triggers:[b("$value",{source:"pokemon",on:"select",from:"attacks",value:"url",label:"name"}),{on:"select",source:"pokemon",do:"update",state:{hidden:!1,value:""}}]}),new E([new _({key:"attack",type:"button",label:"Attack!",hidden:!0,triggers:[v(`!move || ${xe}`,["pokemon","move","result"],["select","change"]),{on:"click",do:"submit",skipValidation:!0}]}),new _({key:"newOpponent",type:"button",label:"New opponent",hidden:!0,triggers:[v(`!(${xe})`,"result")]})])]}var P=class e{formChange=new U;fields=Fe();logData(t){this.formChange.emit(fe(t))}static \u0275fac=function(o){return new(o||e)};static \u0275cmp=w({type:e,selectors:[["app-dynamic-form-fetch-remote"]],outputs:{formChange:"formChange"},features:[Z([me(),pe(we)])],decls:1,vars:1,consts:[["className","pokemon",3,"submittedData","fields"]],template:function(o,r){o&1&&(W(0,"preforms",0),V("submittedData",function(i){return r.logData(i)}),q()),o&2&&B("fields",r.fields)},dependencies:[ie],styles:[`.pokemon .arena{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.pokemon .arena preforms-field-group.card{display:block;padding:8px;border:1px solid var(--preforms-border, rgba(136, 136, 136, .2666666667));border-radius:8px;text-align:center}.pokemon .card .preforms-image{display:flex;align-items:flex-end;justify-content:center;height:96px}.pokemon .card .preforms-image img{max-width:100%;max-height:100%}.pokemon .card preforms-field-group.badges{display:flex;justify-content:center;gap:4px;height:16px;margin-top:4px}.pokemon .card .preforms-image.badge{height:16px;margin:0}.pokemon .card .badge img[src=""]{display:none}.pokemon .card .type-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.pokemon .card output{display:block;margin:8px 0;text-transform:capitalize}.pokemon .card meter{display:block;width:100%;height:1rem}.pokemon .preforms-image.hit{position:relative;height:0;margin:0;pointer-events:none}.pokemon .hit img{position:absolute;bottom:80px;left:50%;translate:-50%}.pokemon .fireworks img{max-width:100%;margin:0 auto}@media(prefers-reduced-motion:reduce){.pokemon .fireworks,.pokemon .hit{display:none}}.pokemon .result{display:block}.pokemon .result output:first-letter{text-transform:uppercase}.pokemon .result output{display:block;margin:12px 0;text-align:center;font-weight:700}.pokemon .preforms-radio-group{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 12px;padding:0;border:0}.pokemon .preforms-choice.move{display:flex;align-items:center;gap:6px;margin:0;padding:8px;border:1px solid var(--preforms-border, rgba(136, 136, 136, .2666666667));border-radius:8px;cursor:pointer;text-transform:capitalize}.pokemon .preforms-choice.move:has(:checked){border-color:var(--preforms-accent, AccentColor)}.pokemon .preforms-form-actions{justify-content:center;gap:12px}
`],encapsulation:2})};var Te=`import {
  FieldButton,
  FieldEventType,
  FormActions,
  FormRow,
  TriggerAction,
  fetchOptions,
  hideWhen,
} from '@preforms/ts';
import { FormImage } from '@preforms/ts/layout';
import { NumberField, OutputField, Radio, Select } from '@preforms/ts/fields';

import { damage, ENEMY_HP, PLAYER_HP, RESULT } from './battle-rules';
import { createPlayer } from './player-card';
import { fetchMove, fetchPokemon, POKEAPI, RANDOM_POKEMON } from './pokemon-api';

/** True once one side is out of HP. */
const FAINTED = 'p1.left === 0 || p2.left === 0';

/** The whole game, top to bottom: two selects, the arena, the result and the buttons. */
export function createBattleForm() {
  return [
    new Select({
      key: 'type',
      label: '1. Choose a Pokemon type',
      options: [],
      triggers: [
        fetchOptions(\`\${POKEAPI}/type/\`, { from: 'results', value: 'url', label: 'name' }),
      ],
    }),
    new Select({
      key: 'pokemon',
      label: '2. Choose your Pokemon',
      hidden: true,
      options: [],
      triggers: [
        fetchOptions('$value', {
          source: 'type',
          from: 'pokemon',
          value: 'pokemon.url',
          label: 'pokemon.name',
        }),
        {
          on: FieldEventType.SELECT,
          source: 'type',
          do: TriggerAction.UPDATE,
          state: { hidden: false },
        },
      ],
    }),

    // Writing \`strike\` recalculates both health bars. \`settled\` is written right after it,
    // so the result reads the new health bars.
    new NumberField({
      key: 'strike',
      hidden: true,
      triggers: [
        // A new Pokemon or a new opponent starts the battle over.
        {
          on: [FieldEventType.SELECT, FieldEventType.CLICK],
          source: ['pokemon', 'newOpponent'],
          do: TriggerAction.UPDATE,
          target: ['strike', 'settled'],
          state: { value: 0 },
        },
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          target: ['strike', 'settled'],
          state: { value: 1 },
        },
      ],
    }),
    new NumberField({ key: 'settled', hidden: true }),

    // The damage of this turn, which both health bars read.
    new OutputField({
      key: 'toEnemy',
      hidden: true,
      for: ['strike'],
      calculation: damage('p1', 'p2'),
    }),
    new OutputField({
      key: 'toPlayer',
      hidden: true,
      for: ['strike'],
      calculation: damage('p2', 'p1'),
    }),

    new FormRow({
      className: 'arena',
      gap: '12px',
      fields: [
        // \`$value\` is the picked Pokemon's own API address.
        createPlayer('p1', 'You', PLAYER_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', '$value', 'back_default'),
          fetchMove(),
        ]),
        createPlayer('p2', 'Enemy', ENEMY_HP, [
          fetchPokemon(FieldEventType.SELECT, 'pokemon', RANDOM_POKEMON, 'front_default'),
          fetchPokemon(FieldEventType.CLICK, 'newOpponent', RANDOM_POKEMON, 'front_default'),
        ]),
      ],
    }),
    // Flashes on each attack: shown at once, hidden again by a debounced trigger.
    new FormImage({
      key: 'hit',
      src: 'hit.gif',
      alt: '',
      className: 'hit',
      hidden: true,
      triggers: [
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          state: { hidden: false },
        },
        {
          on: FieldEventType.CLICK,
          source: 'attack',
          do: TriggerAction.UPDATE,
          state: { hidden: true },
          debounce: 600,
        },
      ],
    }),
    // Shown only when you win.
    new FormImage({
      key: 'fireworks',
      src: 'fireworks.gif',
      alt: 'Fireworks',
      className: 'fireworks',
      hidden: true,
      triggers: [hideWhen('p2.left !== 0', 'result')],
    }),
    new OutputField({
      key: 'result',
      className: 'result',
      label: '',
      for: ['settled'],
      calculation: RESULT,
    }),

    // Radios, so all four moves are on screen at once.
    new Radio({
      key: 'move',
      label: '3. Choose your move',
      className: 'move',
      hidden: true,
      options: [],
      triggers: [
        fetchOptions('$value', {
          source: 'pokemon',
          on: FieldEventType.SELECT,
          from: 'attacks',
          value: 'url',
          label: 'name',
        }),
        {
          on: FieldEventType.SELECT,
          source: 'pokemon',
          do: TriggerAction.UPDATE,
          state: { hidden: false, value: '' },
        },
      ],
    }),

    // One button at a time: Attack during a battle, New opponent once someone has fainted.
    // \`result\` changes whenever a battle ends or starts over, so both listen to it.
    new FormActions([
      new FieldButton({
        key: 'attack',
        type: 'button',
        label: 'Attack!',
        hidden: true,
        triggers: [
          // A new Pokemon has no move picked yet.
          hideWhen(
            \`!move || \${FAINTED}\`,
            ['pokemon', 'move', 'result'],
            [FieldEventType.SELECT, FieldEventType.CHANGE],
          ),
          // Submitting is what fills the page's Result panel.
          { on: FieldEventType.CLICK, do: TriggerAction.SUBMIT, skipValidation: true },
        ],
      }),
      new FieldButton({
        key: 'newOpponent',
        type: 'button',
        label: 'New opponent',
        hidden: true,
        triggers: [hideWhen(\`!(\${FAINTED})\`, 'result')],
      }),
    ]),
  ];
}
`;var Pe=`import {
  FieldEventType,
  FieldGroup,
  FieldWrapper,
  TriggerAction,
  type FetchTrigger,
} from '@preforms/ts';
import { InputField, OutputField } from '@preforms/ts/fields';
import { Divider, FormImage } from '@preforms/ts/layout';

import { HpMeterField } from './hp-meter';

/** One side of the battle: a card that starts hidden and appears once a Pokemon is picked. */
export function createPlayer(
  key: 'p1' | 'p2',
  title: string,
  hpLeft: string,
  fetches: FetchTrigger[],
) {
  // The raw numbers, kept as data for the calculations and not drawn.
  const data = (name: string) =>
    new InputField({ type: 'text', key: name, id: \`\${key}-\${name}\`, hidden: true });

  const card = new FieldWrapper({
    className: 'card',
    fields: [
      new Divider({ label: title }),
      new FormImage({ src: '', alt: \`\${title} Pokemon\`, key: 'image', id: \`\${key}-image\` }),
      // The pictures say nothing to a screen reader: \`typeText\` below does.
      new FieldWrapper({
        className: 'badges',
        fields: ['badge1', 'badge2'].map(
          (badge) =>
            new FormImage({
              src: '',
              alt: '',
              key: badge,
              id: \`\${key}-\${badge}\`,
              className: 'badge',
            }),
        ),
      }),
      new OutputField({
        key: 'typeText',
        id: \`\${key}-typeText\`,
        label: '',
        className: 'type-text',
        for: [key],
        calculation: \`\${key}.types ? 'Type: ' + \${key}.types.join(', ') : ''\`,
      }),
      ...['name', 'types', 'hp', 'attack', 'defense', 'speed'].map(data),
      ...['moveName', 'power', 'double', 'half', 'none'].map(data),
      new OutputField({
        key: 'stats',
        id: \`\${key}-stats\`,
        label: '',
        for: [key],
        calculation: \`\${key}.name
          ? \${key}.name + ' \xB7 ATK ' + \${key}.attack
            + ' \xB7 DEF ' + \${key}.defense + ' \xB7 SPD ' + \${key}.speed
          : ''\`,
      }),
      new HpMeterField({ key: 'left', id: \`\${key}-left\`, for: ['strike'], calculation: hpLeft }),
    ],
  });

  return new FieldGroup({
    key,
    hidden: true,
    fields: [card],
    triggers: [
      ...fetches,
      {
        on: FieldEventType.SELECT,
        do: TriggerAction.UPDATE,
        state: { hidden: false },
      },
    ],
  });
}
`;var $e=`// Battle rules, as expressions: data a server could send.

/** How the attacker's move type does against each of the defender's types. */
const matchup = (a: string, d: string) =>
  \`(\${d}.types ?? []).reduce((total, type) => total *
    ((\${a}.double ?? []).includes(type) ? 2
    : (\${a}.half ?? []).includes(type) ? 0.5
    : (\${a}.none ?? []).includes(type) ? 0 : 1), 1)\`;

/** HP a hit takes: attack against defense, scaled by the move's power and the matchup. */
export const damage = (a: 'p1' | 'p2', d: 'p1' | 'p2') =>
  \`strike ? Math.round(Math.max(5, \${a}.attack - \${d}.defense / 2)
    * (\${a}.power ?? 40) / 60 * \${matchup(a, d)}) : 0\`;

// The faster side strikes first, and a side that faints from that hit does not hit back.
export const PLAYER_HP = \`strike
  ? (p1.speed >= p2.speed && (p2.left ?? p2.hp) <= toEnemy
    ? (p1.left ?? p1.hp)
    : Math.max(0, (p1.left ?? p1.hp) - toPlayer))
  : null\`;
// Calculated after yours, so \`p1.left\` is already this turn's.
export const ENEMY_HP = \`strike
  ? (p1.speed < p2.speed && p1.left === 0
    ? (p2.left ?? p2.hp)
    : Math.max(0, (p2.left ?? p2.hp) - toEnemy))
  : null\`;

const note = (a: string, d: string) =>
  \`(\${matchup(a, d)} > 1 ? ' (super effective!)'
    : \${matchup(a, d)} === 0 ? ' (no effect)'
    : \${matchup(a, d)} < 1 ? ' (not very effective)' : '')\`;

export const RESULT = \`
  p2.left === 0 ? p2.name + ' fainted. You win!'
  : p1.left === 0 ? p1.name + ' fainted. You lose!'
  : settled ? p1.moveName + ' took ' + toEnemy + ' HP' + \${note('p1', 'p2')} + '. '
    + p2.name + ' used ' + p2.moveName + ' for ' + toPlayer + \${note('p2', 'p1')} + '.'
  : ''\`;

type Side = { name: string; hp: number; left: number | null };

/** What the page's Result panel shows, taken from the form's values. */
export function battleSummary(values: Record<string, unknown>) {
  const { p1, p2, result } = values as { p1: Side; p2: Side; result: string };
  const side = ({ name, left, hp }: Side) => ({ pokemon: name, hp: \`\${left ?? hp} / \${hp}\` });
  return { result, you: side(p1), enemy: side(p2) };
}
`;var Ce=`import { FieldEventType, TriggerAction, type FetchTrigger } from '@preforms/ts';
import { from } from 'rxjs';

export const POKEAPI = 'https://pokeapi.co/api/v2';
/** PokeAPI has no random endpoint: the fetcher below turns this into one. */
export const RANDOM_POKEMON = \`\${POKEAPI}/pokemon/random\`;

const cache = new Map<string, Promise<any>>();

function get(url: string): Promise<any> {
  let request = cache.get(url);
  if (!request) {
    request = fetch(url).then((res) => res.json());
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return request;
}

/** A move and what its type does to others, joined from two requests. */
async function moveDetails(move: any) {
  const { damage_relations: relations } = await get(move.type.url);
  const names = (list: { name: string }[]) => list.map((type) => type.name);
  return {
    name: move.name,
    // A few damaging moves have no fixed power.
    power: move.power ?? 40,
    double: names(relations.double_damage_to),
    half: names(relations.half_damage_to),
    none: names(relations.no_damage_to),
  };
}

/** Up to \`count\` items spread over the list: the same ones every time for the same list. */
function spread<T>(list: T[], count: number): T[] {
  const step = Math.max(1, Math.floor(list.length / count));
  return list.filter((_, i) => i % step === 0).slice(0, count);
}

/** The picture of a type's name, e.g. a "WATER" label. */
const badge = (type: any) => type?.sprites?.['generation-viii']?.['sword-shield']?.name_icon ?? '';

/** Adds four damaging moves to a Pokemon, and picks one of them for the enemy to use. */
async function battleReady(pokemon: any) {
  const classes = await Promise.all(
    ['physical', 'special'].map((name) => get(\`\${POKEAPI}/move-damage-class/\${name}\`)),
  );
  const types = await Promise.all(pokemon.types.map((t: any) => get(t.type.url)));
  const names = (lists: any[]) => new Set(lists.flatMap((l) => l.moves.map((m: any) => m.name)));
  const damaging = names(classes);
  const ownType = names(types);

  // Two moves of its own type, so matchups matter, and the rest from the others.
  const known: any[] = pokemon.moves
    .map((m: any) => m.move)
    .filter((m: any) => damaging.has(m.name));
  const own = spread(
    known.filter((m: any) => ownType.has(m.name)),
    2,
  );
  const others = spread(
    known.filter((m: any) => !ownType.has(m.name)),
    4 - own.length,
  );
  const attacks = [...own, ...others];
  const picked = attacks[Math.floor(Math.random() * attacks.length)];

  return {
    ...pokemon,
    attacks,
    // Doubled, so a battle lasts more than one hit.
    hp: pokemon.stats[0].base_stat * 2,
    typeNames: pokemon.types.map((t: any) => t.type.name),
    // The second one is empty for a Pokemon with one type.
    badges: [badge(types[0]), badge(types[1])],
    move: picked && (await moveDetails(await get(picked.url))),
  };
}

/** How often the enemy is a shiny one. Far more often than in the games, so you see it. */
const SHINY_CHANCE = 1 / 8;

/** The same Pokemon in its other colours, and named so. */
function shiny(pokemon: any) {
  const { showdown } = pokemon.sprites.other;
  if (!showdown.front_shiny) return pokemon;
  return {
    ...pokemon,
    name: \`shiny \${pokemon.name}\`,
    sprites: {
      ...pokemon.sprites,
      other: {
        ...pokemon.sprites.other,
        showdown: { ...showdown, front_default: showdown.front_shiny },
      },
    },
  };
}

/**
 * Runs every \`fetch\` trigger of the form (given to \`providePreformsFetcher\`). A trigger makes
 * one request, so the responses that need more than one are joined here.
 */
export function pokemonFetcher(url: string) {
  const target =
    url === RANDOM_POKEMON ? \`\${POKEAPI}/pokemon/\${Math.floor(Math.random() * 151) + 1}\` : url;
  return from(
    get(target).then((res) => {
      if (url === RANDOM_POKEMON && Math.random() < SHINY_CHANCE) return battleReady(shiny(res));
      if (target.includes('/pokemon/')) return battleReady(res);
      if (target.includes('/move/')) return moveDetails(res);
      return res;
    }),
  );
}

/** Where a move's fields are in a response: at the root, or under \`move\`. */
const moveFields = (at: string) => ({
  moveName: \`\${at}name\`,
  power: \`\${at}power\`,
  double: \`\${at}double\`,
  half: \`\${at}half\`,
  none: \`\${at}none\`,
});

/** Fills a card from a request: the projection maps the response onto its fields. */
function fillCard(
  on: FieldEventType,
  source: string,
  url: string,
  select: Record<string, string>,
): FetchTrigger {
  return {
    on,
    source,
    do: TriggerAction.FETCH,
    fetchUrl: url,
    mode: 'patch',
    projection: { target: 'value', select },
  };
}

export function fetchPokemon(
  on: FieldEventType,
  source: string,
  url: string,
  sprite: 'back_default' | 'front_default',
) {
  return fillCard(on, source, url, {
    name: 'name',
    types: 'typeNames',
    badge1: 'badges[0]',
    badge2: 'badges[1]',
    hp: 'hp',
    attack: 'stats[1].base_stat',
    defense: 'stats[2].base_stat',
    speed: 'stats[5].base_stat',
    image: \`sprites.other.showdown.\${sprite}\`,
    // Only the enemy's card uses these: yours come from the move you pick.
    ...(sprite === 'front_default' ? moveFields('move.') : {}),
  });
}

/** Your move, picked from the dropdown. */
export function fetchMove() {
  // A radio group sends \`change\`, not \`select\`.
  return fillCard(FieldEventType.CHANGE, 'move', '$value', moveFields(''));
}
`;var Ae=`import { Component } from '@angular/core';
import { OutputFieldBase, PreformsElement } from '@preforms/angular/core';
import { OutputField } from '@preforms/ts';

/** A calculated field drawn as a health bar. Its value is the HP left. */
export class HpMeterField extends OutputField {
  override readonly component = 'hp-meter';
}

@PreformsElement({ component: 'hp-meter' })
@Component({
  selector: 'app-hp-meter',
  template: \`
    <label [class]="field.className">
      HP {{ left }} / {{ max }}
      <meter
        min="0"
        [max]="max"
        [low]="max * 0.25"
        [high]="max * 0.5"
        [optimum]="max"
        [value]="left"
      >
        {{ left }}
      </meter>
    </label>
  \`,
})
export class HpMeterComponent extends OutputFieldBase {
  /** The full HP is the \`hp\` field next to this one in the same group. */
  get max(): number {
    return Number(this.control.parent?.get('hp')?.value ?? 0);
  }

  /** Nothing calculated yet means nobody has been hit. */
  get left(): number {
    return Number(this.output ?? this.max);
  }
}
`;var Ne=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms, providePreformsFetcher } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';

import { createBattleForm } from './battle-form';
import { battleSummary } from './battle-rules';
import { pokemonFetcher } from './pokemon-api';

@Component({
  selector: 'app-dynamic-form-fetch-remote',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" className="pokemon" />\`,
  styleUrl: './dynamic-form-fetch-remote.component.scss',
  imports: [Preforms],
  providers: [provideNativeForms(), providePreformsFetcher(pokemonFetcher)],
  encapsulation: ViewEncapsulation.None,
})
export class DynamicFormFetchRemoteComponent {
  @Output() formChange = new EventEmitter<Record<string, unknown>>();

  fields = createBattleForm();

  /** Shows the state of the battle after each attack. */
  logData(values: Record<string, unknown>) {
    this.formChange.emit(battleSummary(values));
  }
}
`;var _e=`.pokemon {
  .arena {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  /* Same rows in both cards, so sprites, stats and HP bars line up. */
  /* The extra selectors outrank the library's own wrapper and image styles. */
  .arena preforms-field-group.card {
    display: block;
    padding: 8px;
    border: 1px solid var(--preforms-border, #8884);
    border-radius: 8px;
    text-align: center;
  }

  .card .preforms-image {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    height: 96px;
  }

  /* The sprites are small GIFs: shown at their own size, only ever scaled down. */
  .card .preforms-image img {
    max-width: 100%;
    max-height: 100%;
  }

  /* The two type labels sit side by side, under the sprite. */
  .card preforms-field-group.badges {
    display: flex;
    justify-content: center;
    gap: 4px;
    height: 16px;
    margin-top: 4px;
  }

  .card .preforms-image.badge {
    height: 16px;
    margin: 0;
  }

  .card .badge img[src=''] {
    display: none;
  }

  .card .type-text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .card output {
    display: block;
    margin: 8px 0;
    text-transform: capitalize;
  }

  .card meter {
    display: block;
    width: 100%;
    height: 1rem;
  }

  /* Drawn over the cards without taking space, so nothing moves on a hit. */
  .preforms-image.hit {
    position: relative;
    height: 0;
    margin: 0;
    pointer-events: none;
  }

  .hit img {
    position: absolute;
    bottom: 80px;
    left: 50%;
    translate: -50%;
  }

  .fireworks img {
    max-width: 100%;
    margin: 0 auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .fireworks,
    .hit {
      display: none;
    }
  }

  .result {
    display: block;
  }

  .result output::first-letter {
    text-transform: uppercase;
  }

  .result output {
    display: block;
    margin: 12px 0;
    text-align: center;
    font-weight: 700;
  }

  /* Two by two, like the move menu in the games. */
  .preforms-radio-group {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin: 0 0 12px;
    padding: 0;
    border: 0;
  }

  .preforms-choice.move {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 8px;
    border: 1px solid var(--preforms-border, #8884);
    border-radius: 8px;
    cursor: pointer;
    text-transform: capitalize;
  }

  .preforms-choice.move:has(:checked) {
    border-color: var(--preforms-accent, AccentColor);
  }

  .preforms-form-actions {
    justify-content: center;
    gap: 12px;
  }
}
`;var ze={component:P,assets:[{label:"Form",language:"typescript",content:Te},{label:"Player card",language:"typescript",content:Pe},{label:"Rules",language:"typescript",content:$e},{label:"API",language:"typescript",content:Ce},{label:"HP bar",language:"typescript",content:Ae},{label:"Component",language:"typescript",content:Ne},{label:"SCSS",language:"scss",content:_e}]},Wt=ze;export{Wt as default};
