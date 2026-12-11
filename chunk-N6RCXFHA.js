import{a as t}from"./chunk-LCSCCQOB.js";import{a as v}from"./chunk-FLXSH7WD.js";import{a as f}from"./chunk-YYGN6HJK.js";import{b as w}from"./chunk-ZEPQTL5I.js";import{a as g}from"./chunk-4ZNR27NC.js";import"./chunk-VISKCBM6.js";import"./chunk-BRBHQZLL.js";import{b as o,m as h}from"./chunk-HLM7BISG.js";import"./chunk-JSSA7HG2.js";import"./chunk-VQXOBYWX.js";import"./chunk-ISCIIWAP.js";import"./chunk-FDJWYKGQ.js";import"./chunk-3OWDM3B4.js";import{Cb as m,Db as u,Eb as d,Mb as p,db as l,fa as s,gc as c}from"./chunk-TISHW4DH.js";import"./chunk-PGHOU3HN.js";var y=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { Select } from '@preforms/ts/fields';
import { Divider, Title, TitleLevel, Caption } from '@preforms/ts/layout';

@Component({
  selector: 'app-room-selection',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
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
`;var i=class r{formChange=new s;fields=[new f({key:"room",value:"king",label:"Choose a room",options:["king","queen","junior"],required:!0,triggers:[{on:"change",do:"update",state:{hidden:!0},target:["king-title","queen-title","junior-title","king-description","queen-description","junior-description"]},{on:"change",do:"update",state:{hidden:!1},target:["$value-title","$value-description"]}]}),new v({label:"Room Details"}),new o({value:"King Room",id:"king-title"},2),new o({value:"Queen Room",hidden:!0,id:"queen-title"},2),new o({value:"Junior Room",hidden:!0,id:"junior-title"},2),new t({value:`A majestic retreat designed for travelers who appreciate space and elegance. 
The King Room features a sprawling bed fit for royalty, panoramic city views, 
and an oversized lounge area perfect for relaxing after a day of adventure.`,id:"king-description"}),new t({value:`Comfort meets sophistication in the Queen Room. Cozy yet stylish, 
it boasts a plush queen-sized bed, ambient lighting, and curated decor.`,hidden:!0,id:"queen-description"}),new t({value:`The Junior Room is compact but clever. Smart furniture and quirky 
design touches make it perfect for travelers who want efficiency with style.`,hidden:!0,id:"junior-description"}),new g("Book Room")];logData(n){this.formChange.emit(n)}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=l({type:r,selectors:[["app-room-selection"]],outputs:{formChange:"formChange"},features:[c([w()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,a){e&1&&(u(0,"preforms",0),p("submittedData",function(C){return a.logData(C)}),d()),e&2&&m("fields",a.fields)},dependencies:[h],encapsulation:2})};var R={component:i,assets:[{label:"TS",language:"typescript",content:y}]},K=R;export{K as default};
