import{a as y}from"./chunk-T6FLPBTZ.js";import{a as f}from"./chunk-P5RUYAZC.js";import{a}from"./chunk-H2KFGSPB.js";import{a as o}from"./chunk-4DQQKQPO.js";import"./chunk-5JIXSV4H.js";import{b as w}from"./chunk-KKCRQFOS.js";import{a as g}from"./chunk-SBH5RSEP.js";import"./chunk-EKCA4Y3P.js";import"./chunk-NVGB5SCF.js";import{m as b}from"./chunk-JLQ64UDT.js";import"./chunk-JSSA7HG2.js";import"./chunk-2IJWP74F.js";import"./chunk-ISCIIWAP.js";import"./chunk-CT3WIIIC.js";import"./chunk-4XO7XRTW.js";import{Db as l,Eb as p,Fb as u,Nb as m,eb as d,fa as i,hc as c}from"./chunk-27C23TTY.js";import"./chunk-PGHOU3HN.js";var h=`import { Component, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Preforms } from '@preforms/angular/core';
import { provideNativeForms } from '@preforms/angular/native';
import { Submit } from '@preforms/ts/buttons';
import { FieldGroup, OutputField, Select, TextField } from '@preforms/ts';

@Component({
  selector: 'app-nested-groups',
  template: \`<preforms (submittedData)="logData($event)" [fields]="fields" />\`,
  imports: [Preforms],
  encapsulation: ViewEncapsulation.None,
  providers: [provideNativeForms()],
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
              do: 'update',
              target: 'state',
              condition: { field: 'address.country', operator: 'eq', value: 'United States' },
              state: { hidden: false },
              else: { hidden: true },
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
      calculation: "address.city ? address.city + ', ' + address.country : address.country",
    }),
    new Submit('Save'),
  ];

  logData(data: Record<string, unknown>) {
    this.formChange.emit(data);
  }
}
`;var t=class n{formChange=new i;fields=[new o({key:"name",label:"Name",required:!0}),new f({key:"address",id:"address",label:"Address",fields:[new a({key:"country",id:"country",label:"Country",options:["Norway","United States"],value:"Norway",triggers:[{on:"change",do:"update",target:"state",condition:{field:"address.country",operator:"eq",value:"United States"},state:{hidden:!1},else:{hidden:!0}}]}),new a({key:"state",id:"state",label:"State",hidden:!0,options:["California","Texas"]}),new o({key:"city",id:"city",label:"City",required:!0})]}),new y({key:"label",label:"Ship to",for:["address.city","address.country"],calculation:"address.city ? address.city + ', ' + address.country : address.country"}),new g("Save")];logData(r){this.formChange.emit(r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=d({type:n,selectors:[["app-nested-groups"]],outputs:{formChange:"formChange"},features:[c([w()])],decls:1,vars:1,consts:[[3,"submittedData","fields"]],template:function(e,s){e&1&&(p(0,"preforms",0),m("submittedData",function(C){return s.logData(C)}),u()),e&2&&l("fields",s.fields)},dependencies:[b],encapsulation:2})};var S={component:t,assets:[{label:"TS",language:"typescript",content:h}]},V=S;export{V as default};
