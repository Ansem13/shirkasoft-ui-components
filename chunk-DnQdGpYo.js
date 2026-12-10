import{t as kt}from"./chunk-g1nqcU78.js";import{Dn as KD,En as JI,Er as fh,H as Xs,Hn as RD,In as Ph,Jt as $I,Kr as qI,Lr as lh,Mr as jE,O as Js,Pr as jp,Ur as ph,Wr as q,Zn as UI,_n as Gc,a as Xe,an as Ci,bn as HI,ci as yu,cn as Cw,di as zo,dn as FD,ei as vu,f as rt,gn as GI,h as ve,i as we,ir as Wp,kr as iw,mn as G,o as Ze,or as XD,pn as Fp,r as F,rr as WI,sr as XI,ti as wD,tr as Vp,wn as I,xn as Hc,zr as lv}from"./main-7JU35VTY.js";import{t as V}from"./chunk-CsVinIMk.js";import{t as de$1}from"./chunk-eapkmH8k.js";import"./chunk-Dxz0X528.js";import{t as ne$1}from"./chunk-CAvKnKb2.js";var te=(i,p)=>p.key;function ie(i,p){if(i&1){let e=JI();Ci(0,`button`,32),Wp(`click`,function(){yu(e);let n=XI().$implicit,c=XI(2);return vu(c.config.reset(n.key))}),RD(1),KD(2,`transloco`),Hc()}i&2&&(lv(),Gc(` `,XD(2,1,`config.reset`),` `))}function ne(i,p){if(i&1&&(Ci(0,`p`,26),RD(1),Hc()),i&2){let e=XI().$implicit;lv(),lh(e.description)}}function oe(i,p){if(i&1&&(Ci(0,`option`,34),RD(1),Hc()),i&2){let e=p.$implicit,t=p.$index,n=XI(2).$implicit,c=XI(2);jp(`value`,t)(`selected`,c.isSelected(n,e.value)),lv(),lh(e.label)}}function ae(i,p){if(i&1&&(Ci(0,`option`,35),RD(1),Hc()),i&2){let e=XI(2).$implicit;lv(),lh(e.value)}}function re(i,p){if(i&1){let e=JI();Ci(0,`input`,37),KD(1,`transloco`),KD(2,`transloco`),Wp(`change`,function(n){yu(e);let c=XI(2).$implicit,l=XI(2);return vu(l.setCustom(c,n.target))}),Hc()}if(i&2){let e=XI(2).$implicit,t=XI(2);wD(t.field+` mt-2`),jp(`placeholder`,XD(1,4,`config.customValue`)+(t.customExamples[e.key]?` (`+t.customExamples[e.key]+`)`:``)+`…`),Fp(`aria-label`,XD(2,6,`config.customValue`)+`: `+(e.label||e.key))}}function se(i,p){if(i&1){let e=JI();Ci(0,`select`,33),Wp(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.setChoice(c,n.target.value))}),GI(1,oe,2,3,`option`,34,UI),HI(3,ae,2,1,`option`,35),Hc(),HI(4,re,3,8,`input`,36)}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),jp(`id`,`opt-`+e.key),lv(),qI(e.choices),lv(2),$I(t.isCustomValue(e)?3:-1),lv(),$I(e.allowCustom?4:-1)}}function ce(i,p){if(i&1){let e=JI();Ci(0,`input`,38),Wp(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.setNumber(c,n.target))}),Hc()}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),jp(`id`,`opt-`+e.key)(`value`,e.value),Fp(`min`,e.min??null)(`max`,e.max??null)}}function le(i,p){if(i&1){let e=JI();Ci(0,`button`,32),Wp(`click`,function(){yu(e);let n=XI(2).$implicit,c=XI(2);return vu(c.trySet(n,``))}),RD(1),KD(2,`transloco`),Hc()}i&2&&(lv(),Gc(` `,XD(2,1,`config.clear`),` `))}function pe(i,p){if(i&1){let e=JI();Ci(0,`div`,28)(1,`input`,39),Wp(`input`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.value))}),Hc(),Ci(2,`code`,40),RD(3),KD(4,`transloco`),Hc(),HI(5,le,3,3,`button`,25),Hc()}if(i&2){let e=XI().$implicit;lv(),jp(`id`,`opt-`+e.key)(`value`,e.value||`#059669`),lv(2),lh(e.value||XD(4,4,`config.themeColor`)),lv(2),$I(e.value?5:-1)}}function de(i,p){if(i&1){let e=JI();Ci(0,`input`,41),Wp(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.checked))}),Hc()}if(i&2){let e=XI().$implicit;jp(`id`,`opt-`+e.key)(`checked`,e.value)}}function me(i,p){if(i&1){let e=JI();Ci(0,`input`,42),Wp(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.value))}),Hc()}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),jp(`id`,`opt-`+e.key)(`value`,e.value)}}function ue(i,p){if(i&1&&(Ci(0,`p`,31),RD(1),Hc()),i&2){let e=XI().$implicit,t=XI(2);lv(),lh(t.errors()[e.key])}}function _e(i,p){if(i&1&&(Ci(0,`div`,20)(1,`div`,21)(2,`div`,22)(3,`label`,23),RD(4),Hc(),Ci(5,`code`,24),RD(6),Hc(),HI(7,ie,3,3,`button`,25),Hc(),HI(8,ne,2,1,`p`,26),Hc(),Ci(9,`div`),HI(10,se,5,5)(11,ce,1,6,`input`,27)(12,pe,6,6,`div`,28)(13,de,1,2,`input`,29)(14,me,1,4,`input`,30),HI(15,ue,2,1,`p`,31),Hc()()),i&2){let e,t=p.$implicit,n=XI(2);lv(3),Fp(`for`,`opt-`+t.key),lv(),Gc(` `,t.label||t.key,` `),lv(2),lh(t.key),lv(),$I(t.isDefault?-1:7),lv(),$I(t.description?8:-1),lv(2),$I((e=t.type)===`select`?10:e===`number`?11:e===`color`?12:e===`boolean`?13:14),lv(5),$I(n.errors()[t.key]?15:-1)}}function fe(i,p){if(i&1&&(Ci(0,`showcase-example`,5),KD(1,`transloco`),Ci(2,`div`,19),GI(3,_e,16,7,`div`,20,te),Hc()()),i&2){let e=p.$implicit,t=XI();jp(`title`,t.moduleTitles[e]?XD(1,2,t.moduleTitles[e]):e)(`snippets`,t.snippetsFor(e)),lv(3),qI(t.optionsOf(e))}}var ge=`shk-control block w-full px-3 py-2 text-sm rounded-lg border _shk-border _shk-bg-surface-50 _shk-text-surface-700`;var Ve=(()=>{class i{constructor(){this.config=I(ve),this.field=ge,this.date=zo(this.todayIso()),this.amount=zo(1234.5),this.errors=zo({}),this.formattedDate=iw(()=>{let e=this.config.get(`dates.locale`)(),t=Xe(this.config.get(`dates.format`)(),e);return Ze(this.date()??/* @__PURE__ */ new Date,t,e)}),this.formattedAmount=iw(()=>rt(this.amount()??0,this.config.get(`numbers.currency`)(),this.config.get(`numbers.locale`)(),this.config.get(`numbers.decimals`)())),this.customExamples={"dates.locale":`it-IT`,"dates.format":`EEE d/MM/yyyy`,"numbers.locale":`de-DE`,"numbers.currency":`COP`},this.moduleTitles={dates:`config.modules.dates`,numbers:`config.modules.numbers`,theme:`config.modules.theme`},this.previewSnippets=[{file:`app.config.ts`,code:`import { provideShk, withDates, withNumbers, withTheme } from 'shirkasoft-ui-components/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShk(
      withDates({ locale: 'es', format: 'dd/MM/yyyy' }),
      withNumbers({ locale: 'es-ES', currency: 'EUR' }),
      withTheme({ defaultTheme: 'indigo', themes: { indigo: { primary: '#4f46e5', label: '\xCDndigo' } } }),
      // las opciones se guardan en localStorage (\`shk-config\`) por defecto
    ),
  ],
};`},{file:`settings.component.ts`,code:`const config = inject(ShkConfigService);

config.options();                       // registro: definici\xF3n + valor actual
config.get('dates.format')();           // signal \u2192 'dd/MM/yyyy'
config.set('numbers.currency', 'CUP');  // todos los componentes se actualizan
config.reset('numbers.currency');       // vuelve al valor por defecto`}],this.themeSnippets=[{file:`settings.component.html`,code:`<!-- Sin bot\xF3n ni popover: se incrusta en la pantalla -->
<shk-theme-picker [inline]="true" />`},{file:`app.config.ts`,code:`provideShk(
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
)`},{file:`admin-config.component.ts`,code:`const sync = inject(ShkConfigSync);

await sync.load();   // valores del sistema desde el backend
sync.preview();      // a partir de aqu\xED, set() escribe en el borrador
// \u2026el picker inline y los editores cambian el borrador en vivo\u2026
await sync.save();   // borrador \u2192 backend (revisi\xF3n + conflicto)
sync.discard();      // o se descarta sin tocar lo guardado`}]}optionsOf(e){return this.config.options().filter(t=>t.module===e)}isSelected(e,t){return e.value===t}isCustomValue(e){return!e.choices?.some(t=>t.value===e.value)}setChoice(e,t){if(t===`custom`)return;let n=e.choices?.[Number(t)];n&&this.trySet(e,n.value)}setCustom(e,t){let n=t.value.trim();n&&this.trySet(e,n)&&(t.value=``)}trySet(e,t){var ee;try{return this.config.set(e.key,t),this.errors.update(l=>{var B=l,{[ee=e.key]:n}=B;return Ph(B,[Cw(ee)])}),!0}catch(n){let c=n instanceof Error?n.message.replace(`[shk-config] `,``):String(n);return this.errors.update(l=>q(G({},l),{[e.key]:c})),!1}}setNumber(e,t){this.trySet(e,t.value)||(t.value=String(e.value??``))}resetAll(){this.config.reset(),this.errors.set({})}todayIso(){let e=/* @__PURE__ */ new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}snippetsFor(e){return xe[e]??[]}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=jE({type:i,selectors:[[`showcase-config`]],decls:45,vars:44,consts:[[1,`w-full`,`space-y-6`],[1,`flex`,`flex-wrap`,`items-start`,`justify-between`,`gap-3`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[`icon`,`refresh`,`severity`,`secondary`,3,`onClick`,`label`,`outlined`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`,`items-start`],[3,`valueChange`,`label`,`value`],[`inputId`,`cfg-amount`,3,`valueChange`,`label`,`value`],[1,`space-y-2`,`text-sm`],[1,`flex`,`justify-between`,`gap-3`],[1,`_shk-text-surface-500`],[1,`_shk-text-surface-800`],[1,`flex`,`flex-wrap`,`gap-2`,`pt-1`],[`icon`,`check`,3,`label`],[`severity`,`success`,3,`value`],[1,`text-sm`,`_shk-text-surface-400`,`mb-4`],[1,`max-w-sm`],[3,`inline`],[1,`divide-y`,`divide-[color:var(--shk-surface-200)]`],[1,`grid`,`grid-cols-1`,`md:grid-cols-[1fr_minmax(0,18rem)]`,`gap-3`,`py-3`,`first:pt-0`,`last:pb-0`],[1,`min-w-0`],[1,`flex`,`flex-wrap`,`items-center`,`gap-2`],[1,`text-sm`,`font-medium`,`_shk-text-surface-800`],[1,`text-xs`,`px-1.5`,`py-0.5`,`rounded`,`_shk-bg-surface-100`,`_shk-text-surface-500`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`],[1,`text-xs`,`_shk-text-surface-400`,`mt-0.5`],[`type`,`number`,3,`id`,`class`,`value`],[1,`flex`,`items-center`,`gap-2`],[`type`,`checkbox`,3,`id`,`checked`],[`type`,`text`,3,`id`,`class`,`value`],[1,`text-xs`,`mt-1`,`[color:var(--shk-error-600)]`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`,3,`click`],[3,`change`,`id`],[3,`value`,`selected`],[`value`,`custom`,`selected`,``],[`type`,`text`,3,`class`,`placeholder`],[`type`,`text`,3,`change`,`placeholder`],[`type`,`number`,3,`change`,`id`,`value`],[`type`,`color`,1,`h-9`,`w-14`,`rounded`,`border`,`_shk-border`,`cursor-pointer`,`bg-transparent`,3,`input`,`id`,`value`],[1,`text-xs`,`_shk-text-surface-500`],[`type`,`checkbox`,3,`change`,`id`,`checked`],[`type`,`text`,3,`change`,`id`,`value`]],template:function(t,n){t&1&&(Ci(0,`div`,0)(1,`div`,1)(2,`div`)(3,`h2`,2),RD(4),KD(5,`transloco`),Hc(),Ci(6,`p`,3),RD(7),KD(8,`transloco`),Hc()(),Ci(9,`shk-button`,4),KD(10,`transloco`),Wp(`onClick`,function(){return n.resetAll()}),Hc()(),Ci(11,`showcase-example`,5),KD(12,`transloco`),Ci(13,`div`,6)(14,`shk-date-picker`,7),KD(15,`transloco`),ph(`valueChange`,function(l){return FD(n.date,l)||(n.date=l),l}),Hc(),Ci(16,`shk-price-input`,8),KD(17,`transloco`),ph(`valueChange`,function(l){return FD(n.amount,l)||(n.amount=l),l}),Hc(),Ci(18,`div`,9)(19,`div`,10)(20,`span`,11),RD(21),KD(22,`transloco`),Hc(),Ci(23,`code`,12),RD(24),Hc()(),Ci(25,`div`,10)(26,`span`,11),RD(27),KD(28,`transloco`),Hc(),Ci(29,`code`,12),RD(30),Hc()(),Ci(31,`div`,13),Vp(32,`shk-button`,14),KD(33,`transloco`),Vp(34,`shk-tag`,15),KD(35,`transloco`),Hc()()()(),Ci(36,`showcase-example`,5),KD(37,`transloco`),Ci(38,`p`,16),RD(39),KD(40,`transloco`),Hc(),Ci(41,`div`,17),Vp(42,`shk-theme-picker`,18),Hc()(),GI(43,fe,5,4,`showcase-example`,5,WI),Hc()),t&2&&(lv(4),lh(XD(5,20,`config.title`)),lv(3),lh(XD(8,22,`config.desc`)),lv(2),jp(`label`,XD(10,24,`config.resetAll`))(`outlined`,!0),lv(2),jp(`title`,XD(12,26,`config.preview`))(`snippets`,n.previewSnippets),lv(3),jp(`label`,XD(15,28,`config.previewDate`)),fh(`value`,n.date),lv(2),jp(`label`,XD(17,30,`config.previewAmount`)),fh(`value`,n.amount),lv(5),lh(XD(22,32,`config.formattedDate`)),lv(3),lh(n.formattedDate()),lv(3),lh(XD(28,34,`config.formattedAmount`)),lv(3),lh(n.formattedAmount()),lv(2),jp(`label`,XD(33,36,`config.primaryButton`)),lv(2),jp(`value`,XD(35,38,`config.primaryTag`)),lv(2),jp(`title`,XD(37,40,`config.themeInline`))(`snippets`,n.themeSnippets),lv(3),lh(XD(40,42,`config.themeInlineDesc`)),lv(3),jp(`inline`,!0),lv(),qI(n.config.modules()))},dependencies:[Js,ne$1,kt,de$1,F,V,we,Xs],encapsulation:2})}}return i})();var xe={dates:[{file:`app.config.ts`,code:`provideShk(
  withDates({
    locale: 'es',           // dates.locale
    format: 'dd/MM/yyyy',   // dates.format ('' = autom\xE1tico por idioma)
    displayStyle: 'long',   // dates.displayStyle: long | medium | short | format
    hourFormat: '24',       // dates.hourFormat
    weekStart: 1,           // dates.weekStart (null = seg\xFAn el idioma)
  }),
)`},{file:`component.html`,code:`<!-- Los inputs del componente siguen mandando sobre la configuraci\xF3n -->
<shk-date-picker label="Entrega" dateFormat="yyyy-MM-dd" locale="en-US" />`}],numbers:[{file:`app.config.ts`,code:`provideShk(
  withNumbers({
    locale: 'es-ES',        // numbers.locale \u2192 1.234,56
    currency: 'EUR',        // numbers.currency (ISO 4217)
    currencySymbol: '',     // numbers.currencySymbol ('' = el de la moneda)
    decimals: null,         // numbers.decimals (null = los de la moneda: USD 2, JPY 0)
  }),
)`}],theme:[{file:`app.config.ts`,code:`provideShk(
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
)`},{file:`app.config.ts`,code:`// Los packs son datos: el CSS se genera en runtime, sin importar themes/*.css
withTheme({
  themes: {
    marca: {
      primary: '#0f766e',
      surface: 'stone',
      darkVars: { '--shk-surface-900': '#0b1120' },
    },
  },
})`}]};export{Ve as ConfigPage};