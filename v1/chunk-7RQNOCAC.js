import{a as K}from"./chunk-SXEQWUUM.js";import{a as H}from"./chunk-6SYYXGWG.js";import{a as J}from"./chunk-GP74QMNB.js";import{a as X}from"./chunk-LC7TEPFI.js";import{a as Q}from"./chunk-2SEUUNGA.js";import{c as q,i as z,j as Y,n as G}from"./chunk-RKI3QQVQ.js";import"./chunk-G45NHQP4.js";import{a as Z}from"./chunk-JU5FUXEP.js";import{s as j,t as R}from"./chunk-5BB2BWXE.js";import{Ba as o,Mb as k,Nb as _,Ob as f,Pb as T,Ra as L,Sb as P,Tb as V,U as O,Ub as I,Z as x,_ as h,a as M,b as $,c as N,cc as d,d as A,dc as m,fb as S,hb as v,ib as y,jb as U,jc as D,ka as b,kb as W,lb as w,mb as F,nb as u,ob as s,pb as r,qb as E,vb as C,xb as g,zb as a}from"./chunk-L2DLTM4B.js";var te=(i,p)=>p.key;function ie(i,p){if(i&1){let e=C();s(0,"button",32),g("click",function(){x(e);let n=a().$implicit,c=a(2);return h(c.config.reset(n.key))}),_(1),d(2,"transloco"),r()}i&2&&(o(),T(" ",m(2,1,"config.reset")," "))}function ne(i,p){if(i&1&&(s(0,"p",26),_(1),r()),i&2){let e=a().$implicit;o(),f(e.description)}}function oe(i,p){if(i&1&&(s(0,"option",34),_(1),r()),i&2){let e=p.$implicit,t=p.$index,n=a(2).$implicit,c=a(2);u("value",t)("selected",c.isSelected(n,e.value)),o(),f(e.label)}}function ae(i,p){if(i&1&&(s(0,"option",35),_(1),r()),i&2){let e=a(2).$implicit;o(),f(e.value)}}function re(i,p){if(i&1){let e=C();s(0,"input",37),d(1,"transloco"),d(2,"transloco"),g("change",function(n){x(e);let c=a(2).$implicit,l=a(2);return h(l.setCustom(c,n.target))}),r()}if(i&2){let e=a(2).$implicit,t=a(2);k(t.field+" mt-2"),u("placeholder",m(1,4,"config.customValue")+(t.customExamples[e.key]?" ("+t.customExamples[e.key]+")":"")+"\u2026"),S("aria-label",m(2,6,"config.customValue")+": "+(e.label||e.key))}}function se(i,p){if(i&1){let e=C();s(0,"select",33),g("change",function(n){x(e);let c=a().$implicit,l=a(2);return h(l.setChoice(c,n.target.value))}),w(1,oe,2,3,"option",34,U),v(3,ae,2,1,"option",35),r(),v(4,re,3,8,"input",36)}if(i&2){let e=a().$implicit,t=a(2);k(t.field),u("id","opt-"+e.key),o(),F(e.choices),o(2),y(t.isCustomValue(e)?3:-1),o(),y(e.allowCustom?4:-1)}}function ce(i,p){if(i&1){let e=C();s(0,"input",38),g("change",function(n){x(e);let c=a().$implicit,l=a(2);return h(l.setNumber(c,n.target))}),r()}if(i&2){let e=a().$implicit,t=a(2);k(t.field),u("id","opt-"+e.key)("value",e.value),S("min",e.min??null)("max",e.max??null)}}function le(i,p){if(i&1){let e=C();s(0,"button",32),g("click",function(){x(e);let n=a(2).$implicit,c=a(2);return h(c.trySet(n,""))}),_(1),d(2,"transloco"),r()}i&2&&(o(),T(" ",m(2,1,"config.clear")," "))}function pe(i,p){if(i&1){let e=C();s(0,"div",28)(1,"input",39),g("input",function(n){x(e);let c=a().$implicit,l=a(2);return h(l.trySet(c,n.target.value))}),r(),s(2,"code",40),_(3),d(4,"transloco"),r(),v(5,le,3,3,"button",25),r()}if(i&2){let e=a().$implicit;o(),u("id","opt-"+e.key)("value",e.value||"#059669"),o(2),f(e.value||m(4,4,"config.themeColor")),o(2),y(e.value?5:-1)}}function de(i,p){if(i&1){let e=C();s(0,"input",41),g("change",function(n){x(e);let c=a().$implicit,l=a(2);return h(l.trySet(c,n.target.checked))}),r()}if(i&2){let e=a().$implicit;u("id","opt-"+e.key)("checked",e.value)}}function me(i,p){if(i&1){let e=C();s(0,"input",42),g("change",function(n){x(e);let c=a().$implicit,l=a(2);return h(l.trySet(c,n.target.value))}),r()}if(i&2){let e=a().$implicit,t=a(2);k(t.field),u("id","opt-"+e.key)("value",e.value)}}function ue(i,p){if(i&1&&(s(0,"p",31),_(1),r()),i&2){let e=a().$implicit,t=a(2);o(),f(t.errors()[e.key])}}function _e(i,p){if(i&1&&(s(0,"div",20)(1,"div",21)(2,"div",22)(3,"label",23),_(4),r(),s(5,"code",24),_(6),r(),v(7,ie,3,3,"button",25),r(),v(8,ne,2,1,"p",26),r(),s(9,"div"),v(10,se,5,5)(11,ce,1,6,"input",27)(12,pe,6,6,"div",28)(13,de,1,2,"input",29)(14,me,1,4,"input",30),v(15,ue,2,1,"p",31),r()()),i&2){let e,t=p.$implicit,n=a(2);o(3),S("for","opt-"+t.key),o(),T(" ",t.label||t.key," "),o(2),f(t.key),o(),y(t.isDefault?-1:7),o(),y(t.description?8:-1),o(2),y((e=t.type)==="select"?10:e==="number"?11:e==="color"?12:e==="boolean"?13:14),o(5),y(n.errors()[t.key]?15:-1)}}function fe(i,p){if(i&1&&(s(0,"showcase-example",5),d(1,"transloco"),s(2,"div",19),w(3,_e,16,7,"div",20,te),r()()),i&2){let e=p.$implicit,t=a();u("title",t.moduleTitles[e]?m(1,2,t.moduleTitles[e]):e)("snippets",t.snippetsFor(e)),o(3),F(t.optionsOf(e))}}var ge="shk-control block w-full px-3 py-2 text-sm rounded-lg border _shk-border _shk-bg-surface-50 _shk-text-surface-700",Ve=(()=>{class i{constructor(){this.config=O(q),this.field=ge,this.date=b(this.todayIso()),this.amount=b(1234.5),this.errors=b({}),this.formattedDate=D(()=>{let e=this.config.get("dates.locale")(),t=z(this.config.get("dates.format")(),e);return Y(this.date()??new Date,t,e)}),this.formattedAmount=D(()=>G(this.amount()??0,this.config.get("numbers.currency")(),this.config.get("numbers.locale")(),this.config.get("numbers.decimals")())),this.customExamples={"dates.locale":"it-IT","dates.format":"EEE d/MM/yyyy","numbers.locale":"de-DE","numbers.currency":"COP"},this.moduleTitles={dates:"config.modules.dates",numbers:"config.modules.numbers",theme:"config.modules.theme"},this.previewSnippets=[{file:"app.config.ts",code:`import { provideShk, withDates, withNumbers, withTheme } from 'shirkasoft-ui-components/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShk(
      withDates({ locale: 'es', format: 'dd/MM/yyyy' }),
      withNumbers({ locale: 'es-ES', currency: 'EUR' }),
      withTheme({ defaultTheme: 'indigo', themes: { indigo: { primary: '#4f46e5', label: '\xCDndigo' } } }),
      // las opciones se guardan en localStorage (\`shk-config\`) por defecto
    ),
  ],
};`},{file:"settings.component.ts",code:`const config = inject(ShkConfigService);

config.options();                       // registro: definici\xF3n + valor actual
config.get('dates.format')();           // signal \u2192 'dd/MM/yyyy'
config.set('numbers.currency', 'CUP');  // todos los componentes se actualizan
config.reset('numbers.currency');       // vuelve al valor por defecto`}],this.themeSnippets=[{file:"settings.component.html",code:`<!-- Sin bot\xF3n ni popover: se incrusta en la pantalla -->
<shk-theme-picker [inline]="true" />`},{file:"app.config.ts",code:`provideShk(
  withTheme({
    defaultTheme: 'indigo',
    // El tema del sistema se guarda en la capa compartida (backend)
    scope: 'shared',
    themes: {
      indigo: {
        primary: '#4f46e5',                 // escala 50\u2013950 clara y oscura
        label: '\xCDndigo',
        surface: 'slate',
        darkVars: { '--shk-surface-900': '#0b1120' },
      },
    },
  }),
  withSharedConfig({ provide: SHK_CONFIG_STORE, useClass: ApiConfigStore }),
)`},{file:"admin-config.component.ts",code:`const sync = inject(ShkConfigSync);

await sync.load();   // valores del sistema desde el backend
sync.preview();      // a partir de aqu\xED, set() escribe en el borrador
// \u2026el picker inline y los editores cambian el borrador en vivo\u2026
await sync.save();   // borrador \u2192 backend (revisi\xF3n + conflicto)
sync.discard();      // o se descarta sin tocar lo guardado`}]}optionsOf(e){return this.config.options().filter(t=>t.module===e)}isSelected(e,t){return e.value===t}isCustomValue(e){return!e.choices?.some(t=>t.value===e.value)}setChoice(e,t){if(t==="custom")return;let n=e.choices?.[Number(t)];n&&this.trySet(e,n.value)}setCustom(e,t){let n=t.value.trim();n&&this.trySet(e,n)&&(t.value="")}trySet(e,t){var ee;try{return this.config.set(e.key,t),this.errors.update(l=>{var B=l,{[ee=e.key]:n}=B,c=A(B,[N(ee)]);return c}),!0}catch(n){let c=n instanceof Error?n.message.replace("[shk-config] ",""):String(n);return this.errors.update(l=>$(M({},l),{[e.key]:c})),!1}}setNumber(e,t){this.trySet(e,t.value)||(t.value=String(e.value??""))}resetAll(){this.config.reset(),this.errors.set({})}todayIso(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}snippetsFor(e){return xe[e]??[]}static{this.\u0275fac=function(t){return new(t||i)}}static{this.\u0275cmp=L({type:i,selectors:[["showcase-config"]],decls:45,vars:44,consts:[[1,"w-full","space-y-6"],[1,"flex","flex-wrap","items-start","justify-between","gap-3"],[1,"text-xl","font-bold","_shk-text-surface-800"],[1,"text-sm","_shk-text-surface-400","mt-1"],["icon","refresh","severity","secondary",3,"onClick","label","outlined"],[3,"title","snippets"],[1,"grid","grid-cols-1","md:grid-cols-3","gap-4","items-start"],[3,"valueChange","label","value"],["inputId","cfg-amount",3,"valueChange","label","value"],[1,"space-y-2","text-sm"],[1,"flex","justify-between","gap-3"],[1,"_shk-text-surface-500"],[1,"_shk-text-surface-800"],[1,"flex","flex-wrap","gap-2","pt-1"],["icon","check",3,"label"],["severity","success",3,"value"],[1,"text-sm","_shk-text-surface-400","mb-4"],[1,"max-w-sm"],[3,"inline"],[1,"divide-y","divide-[color:var(--shk-surface-200)]"],[1,"grid","grid-cols-1","md:grid-cols-[1fr_minmax(0,18rem)]","gap-3","py-3","first:pt-0","last:pb-0"],[1,"min-w-0"],[1,"flex","flex-wrap","items-center","gap-2"],[1,"text-sm","font-medium","_shk-text-surface-800"],[1,"text-xs","px-1.5","py-0.5","rounded","_shk-bg-surface-100","_shk-text-surface-500"],["type","button",1,"text-xs","_shk-text-primary","hover:underline"],[1,"text-xs","_shk-text-surface-400","mt-0.5"],["type","number",3,"id","class","value"],[1,"flex","items-center","gap-2"],["type","checkbox",3,"id","checked"],["type","text",3,"id","class","value"],[1,"text-xs","mt-1","[color:var(--shk-error-600)]"],["type","button",1,"text-xs","_shk-text-primary","hover:underline",3,"click"],[3,"change","id"],[3,"value","selected"],["value","custom","selected",""],["type","text",3,"class","placeholder"],["type","text",3,"change","placeholder"],["type","number",3,"change","id","value"],["type","color",1,"h-9","w-14","rounded","border","_shk-border","cursor-pointer","bg-transparent",3,"input","id","value"],[1,"text-xs","_shk-text-surface-500"],["type","checkbox",3,"change","id","checked"],["type","text",3,"change","id","value"]],template:function(t,n){t&1&&(s(0,"div",0)(1,"div",1)(2,"div")(3,"h2",2),_(4),d(5,"transloco"),r(),s(6,"p",3),_(7),d(8,"transloco"),r()(),s(9,"shk-button",4),d(10,"transloco"),g("onClick",function(){return n.resetAll()}),r()(),s(11,"showcase-example",5),d(12,"transloco"),s(13,"div",6)(14,"shk-date-picker",7),d(15,"transloco"),I("valueChange",function(l){return V(n.date,l)||(n.date=l),l}),r(),s(16,"shk-price-input",8),d(17,"transloco"),I("valueChange",function(l){return V(n.amount,l)||(n.amount=l),l}),r(),s(18,"div",9)(19,"div",10)(20,"span",11),_(21),d(22,"transloco"),r(),s(23,"code",12),_(24),r()(),s(25,"div",10)(26,"span",11),_(27),d(28,"transloco"),r(),s(29,"code",12),_(30),r()(),s(31,"div",13),E(32,"shk-button",14),d(33,"transloco"),E(34,"shk-tag",15),d(35,"transloco"),r()()()(),s(36,"showcase-example",5),d(37,"transloco"),s(38,"p",16),_(39),d(40,"transloco"),r(),s(41,"div",17),E(42,"shk-theme-picker",18),r()(),w(43,fe,5,4,"showcase-example",5,W),r()),t&2&&(o(4),f(m(5,20,"config.title")),o(3),f(m(8,22,"config.desc")),o(2),u("label",m(10,24,"config.resetAll"))("outlined",!0),o(2),u("title",m(12,26,"config.preview"))("snippets",n.previewSnippets),o(3),u("label",m(15,28,"config.previewDate")),P("value",n.date),o(2),u("label",m(17,30,"config.previewAmount")),P("value",n.amount),o(5),f(m(22,32,"config.formattedDate")),o(3),f(n.formattedDate()),o(3),f(m(28,34,"config.formattedAmount")),o(3),f(n.formattedAmount()),o(2),u("label",m(33,36,"config.primaryButton")),o(2),u("value",m(35,38,"config.primaryTag")),o(2),u("title",m(37,40,"config.themeInline"))("snippets",n.themeSnippets),o(3),f(m(40,42,"config.themeInlineDesc")),o(3),u("inline",!0),o(),F(n.config.modules()))},dependencies:[R,Z,K,Q,J,X,H,j],encapsulation:2})}}return i})(),xe={dates:[{file:"app.config.ts",code:`provideShk(
  withDates({
    locale: 'es',           // dates.locale
    format: 'dd/MM/yyyy',   // dates.format ('' = autom\xE1tico por idioma)
    displayStyle: 'long',   // dates.displayStyle: long | medium | short | format
    hourFormat: '24',       // dates.hourFormat
    weekStart: 1,           // dates.weekStart (null = seg\xFAn el idioma)
  }),
)`},{file:"component.html",code:`<!-- Los inputs del componente siguen mandando sobre la configuraci\xF3n -->
<shk-date-picker label="Entrega" dateFormat="yyyy-MM-dd" locale="en-US" />`}],numbers:[{file:"app.config.ts",code:`provideShk(
  withNumbers({
    locale: 'es-ES',        // numbers.locale \u2192 1.234,56
    currency: 'EUR',        // numbers.currency (ISO 4217)
    currencySymbol: '',     // numbers.currencySymbol ('' = el de la moneda)
    decimals: null,         // numbers.decimals (null = los de la moneda: USD 2, JPY 0)
  }),
)`}],theme:[{file:"app.config.ts",code:`provideShk(
  withTheme({
    defaultTheme: 'indigo',
    defaultScheme: 'system',
    primary: '',            // theme.primary: color sobre cualquier tema ('' = el del tema)
    surface: '',            // theme.surface: slate | gray | zinc | neutral | stone
    scope: 'device',        // capa de escritura del picker (device = preferencia del usuario)
    themes: {
      indigo: { primary: '#4f46e5', label: '\xCDndigo' }, // escala 50\u2013950 clara y oscura
      marca: '#0f766e',
    },
  }),
)`},{file:"app.config.ts",code:`// Los packs son datos: el CSS se genera en runtime, sin importar themes/*.css
withTheme({
  themes: {
    marca: {
      primary: '#0f766e',
      surface: 'stone',
      darkVars: { '--shk-surface-900': '#0b1120' },
    },
  },
})`}]};export{Ve as ConfigPage};
