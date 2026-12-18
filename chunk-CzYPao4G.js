import{t as yt}from"./chunk-ezutLU3m.js";import{$r as vu,Cr as ch,Er as dh,Fn as RD,Fr as jE,Gr as rw,H as Xs,Hn as Ti,Jn as UI,Jt as $I,Lr as jp,O as Js,Or as fh,Qn as Vc,Sn as KD,Tr as cv,Ur as qI,Vr as q,Wr as qo,Yn as Up,a as Xe,ar as XI,cn as FD,dn as G,ei as wD,f as rt,h as ve,hn as HI,i as Pe,jn as Pp,nr as Wc,o as Ze,pn as GI,r as F,si as yu,tr as WI,un as Fp,ur as ZD,vn as I,wn as Lh,xn as JI,xr as bw}from"./main-QF236PMM.js";import{t as z}from"./chunk-fnbe2WP4.js";import{t as oe$1}from"./chunk-C5LoaB-_.js";import"./chunk-BjJhBGtd.js";import{t as ne$1}from"./chunk-VafyHqNz.js";var te=(i,p)=>p.key;function ie(i,p){if(i&1){let e=JI();Ti(0,`button`,32),Up(`click`,function(){yu(e);let n=XI().$implicit,c=XI(2);return vu(c.config.reset(n.key))}),RD(1),ZD(2,`transloco`),Vc()}i&2&&(cv(),Wc(` `,KD(2,1,`config.reset`),` `))}function ne(i,p){if(i&1&&(Ti(0,`p`,26),RD(1),Vc()),i&2){let e=XI().$implicit;cv(),ch(e.description)}}function oe(i,p){if(i&1&&(Ti(0,`option`,34),RD(1),Vc()),i&2){let e=p.$implicit,t=p.$index,n=XI(2).$implicit,c=XI(2);Fp(`value`,t)(`selected`,c.isSelected(n,e.value)),cv(),ch(e.label)}}function ae(i,p){if(i&1&&(Ti(0,`option`,35),RD(1),Vc()),i&2){let e=XI(2).$implicit;cv(),ch(e.value)}}function re(i,p){if(i&1){let e=JI();Ti(0,`input`,37),ZD(1,`transloco`),ZD(2,`transloco`),Up(`change`,function(n){yu(e);let c=XI(2).$implicit,l=XI(2);return vu(l.setCustom(c,n.target))}),Vc()}if(i&2){let e=XI(2).$implicit,t=XI(2);wD(t.field+` mt-2`),Fp(`placeholder`,KD(1,4,`config.customValue`)+(t.customExamples[e.key]?` (`+t.customExamples[e.key]+`)`:``)+`…`),Pp(`aria-label`,KD(2,6,`config.customValue`)+`: `+(e.label||e.key))}}function se(i,p){if(i&1){let e=JI();Ti(0,`select`,33),Up(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.setChoice(c,n.target.value))}),GI(1,oe,2,3,`option`,34,UI),HI(3,ae,2,1,`option`,35),Vc(),HI(4,re,3,8,`input`,36)}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),Fp(`id`,`opt-`+e.key),cv(),qI(e.choices),cv(2),$I(t.isCustomValue(e)?3:-1),cv(),$I(e.allowCustom?4:-1)}}function ce(i,p){if(i&1){let e=JI();Ti(0,`input`,38),Up(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.setNumber(c,n.target))}),Vc()}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),Fp(`id`,`opt-`+e.key)(`value`,e.value),Pp(`min`,e.min??null)(`max`,e.max??null)}}function le(i,p){if(i&1){let e=JI();Ti(0,`button`,32),Up(`click`,function(){yu(e);let n=XI(2).$implicit,c=XI(2);return vu(c.trySet(n,``))}),RD(1),ZD(2,`transloco`),Vc()}i&2&&(cv(),Wc(` `,KD(2,1,`config.clear`),` `))}function pe(i,p){if(i&1){let e=JI();Ti(0,`div`,28)(1,`input`,39),Up(`input`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.value))}),Vc(),Ti(2,`code`,40),RD(3),ZD(4,`transloco`),Vc(),HI(5,le,3,3,`button`,25),Vc()}if(i&2){let e=XI().$implicit;cv(),Fp(`id`,`opt-`+e.key)(`value`,e.value||`#059669`),cv(2),ch(e.value||KD(4,4,`config.themeColor`)),cv(2),$I(e.value?5:-1)}}function de(i,p){if(i&1){let e=JI();Ti(0,`input`,41),Up(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.checked))}),Vc()}if(i&2){let e=XI().$implicit;Fp(`id`,`opt-`+e.key)(`checked`,e.value)}}function me(i,p){if(i&1){let e=JI();Ti(0,`input`,42),Up(`change`,function(n){yu(e);let c=XI().$implicit,l=XI(2);return vu(l.trySet(c,n.target.value))}),Vc()}if(i&2){let e=XI().$implicit,t=XI(2);wD(t.field),Fp(`id`,`opt-`+e.key)(`value`,e.value)}}function ue(i,p){if(i&1&&(Ti(0,`p`,31),RD(1),Vc()),i&2){let e=XI().$implicit,t=XI(2);cv(),ch(t.errors()[e.key])}}function _e(i,p){if(i&1&&(Ti(0,`div`,20)(1,`div`,21)(2,`div`,22)(3,`label`,23),RD(4),Vc(),Ti(5,`code`,24),RD(6),Vc(),HI(7,ie,3,3,`button`,25),Vc(),HI(8,ne,2,1,`p`,26),Vc(),Ti(9,`div`),HI(10,se,5,5)(11,ce,1,6,`input`,27)(12,pe,6,6,`div`,28)(13,de,1,2,`input`,29)(14,me,1,4,`input`,30),HI(15,ue,2,1,`p`,31),Vc()()),i&2){let e,t=p.$implicit,n=XI(2);cv(3),Pp(`for`,`opt-`+t.key),cv(),Wc(` `,t.label||t.key,` `),cv(2),ch(t.key),cv(),$I(t.isDefault?-1:7),cv(),$I(t.description?8:-1),cv(2),$I((e=t.type)===`select`?10:e===`number`?11:e===`color`?12:e===`boolean`?13:14),cv(5),$I(n.errors()[t.key]?15:-1)}}function fe(i,p){if(i&1&&(Ti(0,`showcase-example`,5),ZD(1,`transloco`),Ti(2,`div`,19),GI(3,_e,16,7,`div`,20,te),Vc()()),i&2){let e=p.$implicit,t=XI();Fp(`title`,t.moduleTitles[e]?KD(1,2,t.moduleTitles[e]):e)(`snippets`,t.snippetsFor(e)),cv(3),qI(t.optionsOf(e))}}var ge=`shk-control block w-full px-3 py-2 text-sm rounded-lg border _shk-border _shk-bg-surface-50 _shk-text-surface-700`;var Ve=(()=>{class i{constructor(){this.config=I(ve),this.field=ge,this.date=qo(this.todayIso()),this.amount=qo(1234.5),this.errors=qo({}),this.formattedDate=rw(()=>{let e=this.config.get(`dates.locale`)(),t=Xe(this.config.get(`dates.format`)(),e);return Ze(this.date()??/* @__PURE__ */ new Date,t,e)}),this.formattedAmount=rw(()=>rt(this.amount()??0,this.config.get(`numbers.currency`)(),this.config.get(`numbers.locale`)(),this.config.get(`numbers.decimals`)())),this.customExamples={"dates.locale":`it-IT`,"dates.format":`EEE d/MM/yyyy`,"numbers.locale":`de-DE`,"numbers.currency":`COP`},this.moduleTitles={dates:`config.modules.dates`,numbers:`config.modules.numbers`,theme:`config.modules.theme`},this.previewSnippets=[{file:`app.config.ts`,code:`import { provideShk, withDates, withNumbers, withTheme } from 'shirkasoft-ui-components/config';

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
sync.discard();      // o se descarta sin tocar lo guardado`}]}optionsOf(e){return this.config.options().filter(t=>t.module===e)}isSelected(e,t){return e.value===t}isCustomValue(e){return!e.choices?.some(t=>t.value===e.value)}setChoice(e,t){if(t===`custom`)return;let n=e.choices?.[Number(t)];n&&this.trySet(e,n.value)}setCustom(e,t){let n=t.value.trim();n&&this.trySet(e,n)&&(t.value=``)}trySet(e,t){var ee;try{return this.config.set(e.key,t),this.errors.update(l=>{var B=l,{[ee=e.key]:n}=B;return Lh(B,[bw(ee)])}),!0}catch(n){let c=n instanceof Error?n.message.replace(`[shk-config] `,``):String(n);return this.errors.update(l=>q(G({},l),{[e.key]:c})),!1}}setNumber(e,t){this.trySet(e,t.value)||(t.value=String(e.value??``))}resetAll(){this.config.reset(),this.errors.set({})}todayIso(){let e=/* @__PURE__ */ new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}snippetsFor(e){return xe[e]??[]}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=jE({type:i,selectors:[[`showcase-config`]],decls:45,vars:44,consts:[[1,`w-full`,`space-y-6`],[1,`flex`,`flex-wrap`,`items-start`,`justify-between`,`gap-3`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[`icon`,`refresh`,`severity`,`secondary`,3,`onClick`,`label`,`outlined`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`,`items-start`],[3,`valueChange`,`label`,`value`],[`inputId`,`cfg-amount`,3,`valueChange`,`label`,`value`],[1,`space-y-2`,`text-sm`],[1,`flex`,`justify-between`,`gap-3`],[1,`_shk-text-surface-500`],[1,`_shk-text-surface-800`],[1,`flex`,`flex-wrap`,`gap-2`,`pt-1`],[`icon`,`check`,3,`label`],[`severity`,`success`,3,`value`],[1,`text-sm`,`_shk-text-surface-400`,`mb-4`],[1,`max-w-sm`],[3,`inline`],[1,`divide-y`,`divide-[color:var(--shk-surface-200)]`],[1,`grid`,`grid-cols-1`,`md:grid-cols-[1fr_minmax(0,18rem)]`,`gap-3`,`py-3`,`first:pt-0`,`last:pb-0`],[1,`min-w-0`],[1,`flex`,`flex-wrap`,`items-center`,`gap-2`],[1,`text-sm`,`font-medium`,`_shk-text-surface-800`],[1,`text-xs`,`px-1.5`,`py-0.5`,`rounded`,`_shk-bg-surface-100`,`_shk-text-surface-500`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`],[1,`text-xs`,`_shk-text-surface-400`,`mt-0.5`],[`type`,`number`,3,`id`,`class`,`value`],[1,`flex`,`items-center`,`gap-2`],[`type`,`checkbox`,3,`id`,`checked`],[`type`,`text`,3,`id`,`class`,`value`],[1,`text-xs`,`mt-1`,`[color:var(--shk-error-600)]`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`,3,`click`],[3,`change`,`id`],[3,`value`,`selected`],[`value`,`custom`,`selected`,``],[`type`,`text`,3,`class`,`placeholder`],[`type`,`text`,3,`change`,`placeholder`],[`type`,`number`,3,`change`,`id`,`value`],[`type`,`color`,1,`h-9`,`w-14`,`rounded`,`border`,`_shk-border`,`cursor-pointer`,`bg-transparent`,3,`input`,`id`,`value`],[1,`text-xs`,`_shk-text-surface-500`],[`type`,`checkbox`,3,`change`,`id`,`checked`],[`type`,`text`,3,`change`,`id`,`value`]],template:function(t,n){t&1&&(Ti(0,`div`,0)(1,`div`,1)(2,`div`)(3,`h2`,2),RD(4),ZD(5,`transloco`),Vc(),Ti(6,`p`,3),RD(7),ZD(8,`transloco`),Vc()(),Ti(9,`shk-button`,4),ZD(10,`transloco`),Up(`onClick`,function(){return n.resetAll()}),Vc()(),Ti(11,`showcase-example`,5),ZD(12,`transloco`),Ti(13,`div`,6)(14,`shk-date-picker`,7),ZD(15,`transloco`),fh(`valueChange`,function(l){return FD(n.date,l)||(n.date=l),l}),Vc(),Ti(16,`shk-price-input`,8),ZD(17,`transloco`),fh(`valueChange`,function(l){return FD(n.amount,l)||(n.amount=l),l}),Vc(),Ti(18,`div`,9)(19,`div`,10)(20,`span`,11),RD(21),ZD(22,`transloco`),Vc(),Ti(23,`code`,12),RD(24),Vc()(),Ti(25,`div`,10)(26,`span`,11),RD(27),ZD(28,`transloco`),Vc(),Ti(29,`code`,12),RD(30),Vc()(),Ti(31,`div`,13),jp(32,`shk-button`,14),ZD(33,`transloco`),jp(34,`shk-tag`,15),ZD(35,`transloco`),Vc()()()(),Ti(36,`showcase-example`,5),ZD(37,`transloco`),Ti(38,`p`,16),RD(39),ZD(40,`transloco`),Vc(),Ti(41,`div`,17),jp(42,`shk-theme-picker`,18),Vc()(),GI(43,fe,5,4,`showcase-example`,5,WI),Vc()),t&2&&(cv(4),ch(KD(5,20,`config.title`)),cv(3),ch(KD(8,22,`config.desc`)),cv(2),Fp(`label`,KD(10,24,`config.resetAll`))(`outlined`,!0),cv(2),Fp(`title`,KD(12,26,`config.preview`))(`snippets`,n.previewSnippets),cv(3),Fp(`label`,KD(15,28,`config.previewDate`)),dh(`value`,n.date),cv(2),Fp(`label`,KD(17,30,`config.previewAmount`)),dh(`value`,n.amount),cv(5),ch(KD(22,32,`config.formattedDate`)),cv(3),ch(n.formattedDate()),cv(3),ch(KD(28,34,`config.formattedAmount`)),cv(3),ch(n.formattedAmount()),cv(2),Fp(`label`,KD(33,36,`config.primaryButton`)),cv(2),Fp(`value`,KD(35,38,`config.primaryTag`)),cv(2),Fp(`title`,KD(37,40,`config.themeInline`))(`snippets`,n.themeSnippets),cv(3),ch(KD(40,42,`config.themeInlineDesc`)),cv(3),Fp(`inline`,!0),cv(),qI(n.config.modules()))},dependencies:[Js,ne$1,yt,oe$1,F,z,Pe,Xs],encapsulation:2})}}return i})();var xe={dates:[{file:`app.config.ts`,code:`provideShk(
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