import{h as l}from"./chunk-XXJZFURF.js";var j=[{id:"getting-started",title:"Getting started"},{id:"fields",title:"Fields"},{id:"validation",title:"Validation"},{id:"data-driven",title:"Data-driven forms"},{id:"customising",title:"Customising"},{id:"showcase",title:"Showcase"}],J="https://github.com/GilSokolov/preforms/blob/main/docs/",e=(o,t)=>({label:t,href:`/guides/${o}`}),i=(o,t)=>({label:t,href:`${J}${o}.md`});var c={id:"cart-builder",title:"Dynamic FieldArray",description:"\nA shopping cart with no template HTML. Add up to 8 items; subtotals and the total update as you type.\n\n- **FieldArray** adds and removes rows (`minItems`, `maxItems`) and `value` seeds the first one.\n- **OutputField** calculates. Inside a row it names `price` and `qty` directly; the total below reads `items` and watches `price[*]` and `qty[*]`.\n- **Aggregates** check the whole array: the total stays at or under $2000 and product names are unique.\n",category:"fields",docs:[e("cookbook","Cookbook")],demoFirst:!0,load:async()=>(await import("./chunk-7P7UBIYX.js")).default};var m={id:"captcha",title:"Captcha (Turnstile)",description:"A Captcha field draws a Cloudflare Turnstile widget and holds submit back until it has a token. The token proves nothing in the browser: your server must verify it with your secret key before it trusts the request. This demo uses Cloudflare's test key and a stand-in for the server. Sign up, then post without a token or with a made-up one.",category:"validation",docs:[i("security","Security"),i("field-matrix","Field matrix")],load:async()=>(await import("./chunk-76J52EKI.js")).default};var p={id:"async-validation",title:"Async Validation",description:`Check a value against your server while the user fills in the form, here whether a username is taken.

**Try this:** type \`admin\` and press Tab: the field says it is already taken. Change it to \`ann\` and the error clears.

A \`VALIDATE_ASYNC\` trigger calls \`fetchUrl\` each time the value changes, with \`$value\` replaced by what was typed. The reply names the field by \`id\` and lists its errors, or \`null\` when the value is fine.

\`\`\`ts
new UserName({
  triggers: [
    {
      on: FieldEventType.CHANGE,
      do: TriggerAction.VALIDATE_ASYNC,
      fetchUrl: '/api/check-username/$value',
    },
  ],
});

// The reply for "admin":
[{ id: 'username', errors: { taken: { message: 'already taken' } } }];
\`\`\`

This demo has no server: \`providePreformsFetcher\` answers the request in the browser.`,category:"validation",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-TS4VKDUU.js")).default};var f={id:"basic-form",title:"Basic Form Example",description:"Minimal form with text and email fields to get started quickly.",category:"getting-started",docs:[e("cookbook","Cookbook"),e("concepts","Concepts")],load:async()=>(await import("./chunk-I4J425IT.js")).default};var h={id:"common-fields",title:"Common Fields",description:`Displays all the prebuilt common fields available in the library, including
    name, email, address, phone, date of birth, gender, currency, description, and action buttons.
    Ideal for reference and testing.`,category:"fields",docs:[i("field-matrix","Field matrix")],load:async()=>(await import("./chunk-UBOAIPYM.js")).default};var u={id:"cross-field-validation",title:"Cross Field Validation",description:"Demonstrates real-world validation scenarios such as password confirmation, email confirmation, date ranges, and order validation.",category:"validation",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-WMWE6VIQ.js")).default};var E={id:"extensibility",title:"Custom Fields",description:"Shows custom fields like PasswordStrengthField and how to use the event system.",category:"customising",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-TIMTFARZ.js")).default};var g={id:"extensible-wizard",title:"Wizard Form",description:"Demonstrates how the form engine can be extended with custom fields. This example implements a WizardField component that renders multi-step form sections.",category:"showcase",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-BUBVTREK.js")).default};var y={id:"dynamic-select-fetch",title:"Fetch Form",description:`
Pick a product and the rest of the form changes to match it. The select has one trigger: on
\`change\` it fetches \`/api/forms/$value\` with \`mode: 'replace'\`, and the fields that come back
replace the whole form. Here a fetcher in the component stands in for the server.

Each response includes the select again, so the choice stays on screen. Use this when an early
answer changes the structure of the form, as in a product configurator or onboarding.
  `,category:"data-driven",demoFirst:!0,docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-JKD3DBHO.js")).default};var x={id:"form-fields",title:"Form Fields Reference",description:"Shows all built-in fields with quick examples for each type.",category:"fields",docs:[i("field-matrix","Field matrix"),i("field-examples","Field examples in JSON")],load:async()=>(await import("./chunk-57NVEUPY.js")).default};var A={id:"icons-fields",title:"Icons & Input Actions",description:`
Demonstrates interactive field icons. Includes:
- Password show/hide and generate buttons
- Number increment/decrement icons
- Clearable text field
- Info icon triggering a dialog
- Plain icons beside a label, description and hint
- Custom event triggers
`,category:"fields",docs:[i("icons","Icons")],load:async()=>(await import("./chunk-VWM2AZAO.js")).default};var D={id:"lazy-loading-fields",title:"Lazy Loaded Fields",description:"Demonstrates lazy-loading custom fields. The editor field component is loaded only when required.",category:"customising",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-RYSWD6ZI.js")).default};var k={id:"order-form",title:"Order Form",description:`
A product order page built from field objects alone, with no form template. Choices change the
price as you make them, the submit button shows the current total, and the quantity stepper is
two buttons with triggers. Fieldsets, rows, an image and headings lay out the page.
  `,load:async()=>(await import("./chunk-FAWBL76Q.js")).default,category:"showcase",docs:[e("cookbook","Cookbook")]};var w={id:"room-selection",title:"Dynamic Content",description:"Shows how triggers can dynamically reveal content based on a selected value. Selecting a room type displays the corresponding title and description.",category:"validation",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-ZUOIHRPI.js")).default};var b={id:"simple-validation-form",title:"Simple validation",description:"A text field with required, minimum and maximum length and a pattern rule, each with its own error message.",load:async()=>(await import("./chunk-ZKK65XY6.js")).default,category:"validation",docs:[e("cookbook","Cookbook"),i("accessibility","Accessibility")]};var _={id:"dynamic-select-fetch-remote",title:"Pokemon Game",description:`
A small battle game made of form fields: pick a Pokemon and a move, then attack until one side
faints. The faster side strikes first. A hit grows with the move's power and with a type
matchup: water does double damage to fire.

It shows how far data alone can go:

- **Fetch and projection:** one trigger fills a whole card.
- **Triggers:** the buttons only write fields; other fields react.
- **Calculated fields:** the HP and the result are expression strings, so a server could send
  the rules.
- **A custom field:** the HP bar is the one component written for this game.

---

Data and sprites from [PokeAPI](https://pokeapi.co); the animated sprites come from
[Pok\xE9mon Showdown](https://pokemonshowdown.com). Pok\xE9mon is a trademark of Nintendo, Creatures
and GAME FREAK. This demo is not affiliated with or endorsed by them.
  `,category:"showcase",demoFirst:!0,docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-H6QSWRSV.js")).default};var L={id:"theming",title:"Theming",description:`
Native fields take their colours, spacing and corners from \`--preforms-*\` CSS custom properties.
The library never sets them, so set them on any ancestor, and two forms on one page can look
different. A token you leave unset falls back to a system colour that follows light or dark mode.

Try the presets below, or edit single tokens. The Theming guide lists every token.
  `,category:"customising",demoFirst:!0,docs:[i("theming","Theming")],load:async()=>(await import("./chunk-FJI2CQTU.js")).default};var T={id:"autocomplete-search",title:"Autocomplete with Server Search",description:"\nSuggestions come from the server as the user types. There is no special option: an\n`input` trigger with a `debounce` runs a `fetch`, and the projection writes the\nresponse into the field's `options`. A newer request cancels the one still in flight.\n  ",category:"data-driven",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-OSPQNAJY.js")).default};var M={id:"generate-form",title:"Describe a form",description:"A model writes the form as JSON from a description. The loop checks it with validateForm and sends the problems back until it is valid, then the form renders. The model here is a scripted stand-in, so the demo runs offline.",category:"data-driven",docs:[e("generate-form","Generate a form with a model"),i("repair-loop","The repair loop")],load:async()=>(await import("./chunk-J3YGXNGR.js")).default};var S={id:"nested-groups",title:"Nested groups",description:"A group holds an object in the value. A dotted path such as address.country reaches a field inside it from a trigger condition, a calculation, a URL placeholder or a server error.",load:async()=>(await import("./chunk-QIOR36UT.js")).default,category:"fields",docs:[e("cookbook","Cookbook")]};var v={id:"layouts-form",title:"Layouts and Structure",description:"Fieldset, FormGrid and Details group and arrange fields without any template HTML.",category:"fields",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-7MYFXNI2.js")).default};var C={id:"json-form",title:"A form from JSON",description:"A form is data. This one is plain JSON, as a server would send it. loadForm parses it, fills in the defaults with normalizeForm, checks it with validateForm (a function cannot travel as JSON, so `json: true`), and only then renders it. Break the JSON, for example by pointing a trigger at an id that does not exist, and press Render form to see the problems.",category:"data-driven",docs:[e("cookbook-json","Cookbook in JSON"),i("security","Security")],load:async()=>(await import("./chunk-7LVSKCKD.js")).default};var O={id:"server-validation",title:"Check the value on the server",description:'The server owns the form definition, so it can check a submitted value against it with validateValue: required, type, options, min and max, and unknown keys. It returns the value typed (the string "30" becomes 30) and an error for each problem. Submit the form, then send a tampered request that skips the form entirely.',category:"data-driven",docs:[i("security","Security"),e("cookbook-json","Cookbook in JSON")],load:async()=>(await import("./chunk-KKXC2ISI.js")).default};var I={id:"normalize-form",title:"Fill in the defaults",description:"A form can be written loosely: no ids, no labels, options as plain strings, an old component name. normalizeForm returns a copy with the defaults filled in (kind, id, name, label, autocomplete, option labels), and a form that is already normalised comes back equal, so it is safe to run on every input. Edit the JSON to see what it adds.",category:"data-driven",docs:[e("cookbook-json","Cookbook in JSON")],load:async()=>(await import("./chunk-QG6Y7LL4.js")).default};var P={id:"model-to-json",title:"Code or JSON, the same form",description:"A form built from classes is already data. JSON.stringify turns it into the JSON a server could store or send, and normalizeForm on that JSON renders the same form again. Switch between the two to see that they behave alike; only one is written in code.",category:"data-driven",docs:[e("cookbook-json","Cookbook in JSON"),e("concepts","Concepts")],load:async()=>(await import("./chunk-TBTDV4NS.js")).default};var F={id:"live-quotes",title:"Live Quotes",description:`
A EUR/USD order ticket whose prices follow a stream.

- **One form trigger:** \`load\` on \`init\` subscribes once for the whole form.
- **\`mode: 'values'\`:** each \`{ bid, ask, time, id }\` message sets the fields it names.
- **A live total:** a calculated field follows the prices, the side and the amount.
- **The quote id:** a hidden field sends back the id of the prices that were on screen.

The same setup fits anywhere a server pushes values into an open form: FX or crypto order tickets,
betting odds, auction bids, live checkout totals or stock levels, and device readings an operator
signs off with a reading ID. Be careful with fields the user edits: each message overwrites every
field it names.

The quotes are simulated in the browser: there is no server.
  `,category:"data-driven",docs:[e("cookbook","Cookbook")],load:async()=>(await import("./chunk-IBX2UNZM.js")).default};var N=[f,x,h,A,v,S,c,b,u,p,m,w,C,P,I,O,y,T,F,M,E,D,L,k,g,_];var U="https://preforms.dev",s="Preforms",G=`Page not found | ${s}`,H="Preforms: dynamic forms for Angular, written as data",q="Preforms is a form engine for Angular where a form is data: fields declare their own validation, triggers and options, and a server or a model can send the whole form as JSON.";function X(o,t=160){let r=o.split(/^\s*(?:#{1,6}\s|[-*]\s)/m)[0]??"",a=(r.trim()?r:o).replace(/[*_`#>]/g,"").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\s+/g," ").trim();if(a.length<=t)return a;let n=a.slice(0,t-1);return n.slice(0,n.lastIndexOf(" ")).replace(/[,;:.\s]+$/,"")+"\u2026"}var V=`Docs | ${s}`,Y=`Examples | ${s}`,R=o=>l.find(t=>t.id===o),Bt=o=>{let t=R(o.paramMap.get("id"));return t?`${t.title} | ${s}`:`Guide not found | ${s}`},$=o=>N.find(t=>t.id===o),zt=o=>{let t=$(o.paramMap.get("id"));return t?`${t.title} | ${s}`:G};function Zt(o){let t=o.split(/[?#]/)[0]||"/",r=/^\/examples\/([^/]+)\/?$/.exec(t),a=r?$(decodeURIComponent(r[1])):void 0;if(a)return{title:`${a.title} | ${s}`,description:X(a.description),path:`/examples/${a.id}/`};let n=/^\/guides\/([^/]+)\/?$/.exec(t),d=n?R(decodeURIComponent(n[1])):void 0;return d?{title:`${d.title} | ${s}`,description:X(d.lead),path:`/guides/${d.id}/`}:/^\/guides\/?$/.test(t)?{title:V,description:"Guides for Preforms: migrating from ngx-formly or Reactive Forms, building Angular forms from JSON, recipes and troubleshooting.",path:"/guides/"}:/^\/examples\/?$/.test(t)?{title:Y,description:"Live Angular form examples with their code: fields, validation, forms from JSON and custom components.",path:"/examples/"}:{title:H,description:q,path:t==="/"?"/":t}}function Wt(o,t,r){let a=`${U}${r.path}`;t.updateTag({name:"description",content:r.description}),t.updateTag({property:"og:title",content:r.title}),t.updateTag({property:"og:description",content:r.description}),t.updateTag({property:"og:url",content:a}),t.updateTag({name:"twitter:title",content:r.title}),t.updateTag({name:"twitter:description",content:r.description});let n=o.querySelector('link[rel="canonical"]');n||(n=o.createElement("link"),n.rel="canonical",o.head.appendChild(n)),n.href=a}export{j as a,N as b,G as c,H as d,X as e,V as f,Y as g,Bt as h,zt as i,Zt as j,Wt as k};
