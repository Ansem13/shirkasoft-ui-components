import{t as he}from"./chunk-CdTFMgxn.js";import{$n as Op,Ar as bi,En as ED,Hn as KI,Hr as iv,Ir as ew,Kt as so,Mn as GI,Nn as Go,On as FE,Qr as mu,Rt as oo,Vn as JI,Wr as jc,Xr as kp,_n as BI,ai as qD,ar as Rp,c as Se,ci as rh,cn as $I,d as et,fi as sh,fr as UI,gr as VI,ii as q,jn as G,kr as ah,l as Ze,n as F,or as SD,pn as Ah,pr as Uc,qr as kD,r as Pe,rr as QD,u as at,vr as Vp,wn as Dw,xr as WI,zn as I,zr as gu}from"./main-4XPHFRX4.js";import{t as z}from"./chunk-DGpi18lf.js";import{t as ae$1}from"./chunk-OVeLj1Et.js";import"./chunk-DgyOz9UZ.js";import{t as ne$1}from"./chunk-BRML8MmL.js";var te=(i,p)=>p.key;function ie(i,p){if(i&1){let e=KI();bi(0,`button`,32),Vp(`click`,function(){gu(e);let n=JI().$implicit,c=JI(2);return mu(c.config.reset(n.key))}),SD(1),qD(2,`transloco`),jc()}i&2&&(iv(),Uc(` `,QD(2,1,`config.reset`),` `))}function ne(i,p){if(i&1&&(bi(0,`p`,26),SD(1),jc()),i&2){let e=JI().$implicit;iv(),rh(e.description)}}function oe(i,p){if(i&1&&(bi(0,`option`,34),SD(1),jc()),i&2){let e=p.$implicit,t=p.$index,n=JI(2).$implicit,c=JI(2);Op(`value`,t)(`selected`,c.isSelected(n,e.value)),iv(),rh(e.label)}}function ae(i,p){if(i&1&&(bi(0,`option`,35),SD(1),jc()),i&2){let e=JI(2).$implicit;iv(),rh(e.value)}}function re(i,p){if(i&1){let e=KI();bi(0,`input`,37),qD(1,`transloco`),qD(2,`transloco`),Vp(`change`,function(n){gu(e);let c=JI(2).$implicit,l=JI(2);return mu(l.setCustom(c,n.target))}),jc()}if(i&2){let e=JI(2).$implicit,t=JI(2);ED(t.field+` mt-2`),Op(`placeholder`,QD(1,4,`config.customValue`)+(t.customExamples[e.key]?` (`+t.customExamples[e.key]+`)`:``)+`…`),Rp(`aria-label`,QD(2,6,`config.customValue`)+`: `+(e.label||e.key))}}function se(i,p){if(i&1){let e=KI();bi(0,`select`,33),Vp(`change`,function(n){gu(e);let c=JI().$implicit,l=JI(2);return mu(l.setChoice(c,n.target.value))}),WI(1,oe,2,3,`option`,34,$I),VI(3,ae,2,1,`option`,35),jc(),VI(4,re,3,8,`input`,36)}if(i&2){let e=JI().$implicit,t=JI(2);ED(t.field),Op(`id`,`opt-`+e.key),iv(),GI(e.choices),iv(2),BI(t.isCustomValue(e)?3:-1),iv(),BI(e.allowCustom?4:-1)}}function ce(i,p){if(i&1){let e=KI();bi(0,`input`,38),Vp(`change`,function(n){gu(e);let c=JI().$implicit,l=JI(2);return mu(l.setNumber(c,n.target))}),jc()}if(i&2){let e=JI().$implicit,t=JI(2);ED(t.field),Op(`id`,`opt-`+e.key)(`value`,e.value),Rp(`min`,e.min??null)(`max`,e.max??null)}}function le(i,p){if(i&1){let e=KI();bi(0,`button`,32),Vp(`click`,function(){gu(e);let n=JI(2).$implicit,c=JI(2);return mu(c.trySet(n,``))}),SD(1),qD(2,`transloco`),jc()}i&2&&(iv(),Uc(` `,QD(2,1,`config.clear`),` `))}function pe(i,p){if(i&1){let e=KI();bi(0,`div`,28)(1,`input`,39),Vp(`input`,function(n){gu(e);let c=JI().$implicit,l=JI(2);return mu(l.trySet(c,n.target.value))}),jc(),bi(2,`code`,40),SD(3),qD(4,`transloco`),jc(),VI(5,le,3,3,`button`,25),jc()}if(i&2){let e=JI().$implicit;iv(),Op(`id`,`opt-`+e.key)(`value`,e.value||`#059669`),iv(2),rh(e.value||QD(4,4,`config.themeColor`)),iv(2),BI(e.value?5:-1)}}function de(i,p){if(i&1){let e=KI();bi(0,`input`,41),Vp(`change`,function(n){gu(e);let c=JI().$implicit,l=JI(2);return mu(l.trySet(c,n.target.checked))}),jc()}if(i&2){let e=JI().$implicit;Op(`id`,`opt-`+e.key)(`checked`,e.value)}}function me(i,p){if(i&1){let e=KI();bi(0,`input`,42),Vp(`change`,function(n){gu(e);let c=JI().$implicit,l=JI(2);return mu(l.trySet(c,n.target.value))}),jc()}if(i&2){let e=JI().$implicit,t=JI(2);ED(t.field),Op(`id`,`opt-`+e.key)(`value`,e.value)}}function ue(i,p){if(i&1&&(bi(0,`p`,31),SD(1),jc()),i&2){let e=JI().$implicit,t=JI(2);iv(),rh(t.errors()[e.key])}}function _e(i,p){if(i&1&&(bi(0,`div`,20)(1,`div`,21)(2,`div`,22)(3,`label`,23),SD(4),jc(),bi(5,`code`,24),SD(6),jc(),VI(7,ie,3,3,`button`,25),jc(),VI(8,ne,2,1,`p`,26),jc(),bi(9,`div`),VI(10,se,5,5)(11,ce,1,6,`input`,27)(12,pe,6,6,`div`,28)(13,de,1,2,`input`,29)(14,me,1,4,`input`,30),VI(15,ue,2,1,`p`,31),jc()()),i&2){let e,t=p.$implicit,n=JI(2);iv(3),Rp(`for`,`opt-`+t.key),iv(),Uc(` `,t.label||t.key,` `),iv(2),rh(t.key),iv(),BI(t.isDefault?-1:7),iv(),BI(t.description?8:-1),iv(2),BI((e=t.type)===`select`?10:e===`number`?11:e===`color`?12:e===`boolean`?13:14),iv(5),BI(n.errors()[t.key]?15:-1)}}function fe(i,p){if(i&1&&(bi(0,`showcase-example`,5),qD(1,`transloco`),bi(2,`div`,19),WI(3,_e,16,7,`div`,20,te),jc()()),i&2){let e=p.$implicit,t=JI();Op(`title`,t.moduleTitles[e]?QD(1,2,t.moduleTitles[e]):e)(`snippets`,t.snippetsFor(e)),iv(3),GI(t.optionsOf(e))}}var ge=`shk-control block w-full px-3 py-2 text-sm rounded-lg border _shk-border _shk-bg-surface-50 _shk-text-surface-700`;var Ve=(()=>{class i{constructor(){this.config=I(Se),this.field=ge,this.date=Go(this.todayIso()),this.amount=Go(1234.5),this.errors=Go({}),this.formattedDate=ew(()=>{let e=this.config.get(`dates.locale`)(),t=Ze(this.config.get(`dates.format`)(),e);return et(this.date()??/* @__PURE__ */ new Date,t,e)}),this.formattedAmount=ew(()=>at(this.amount()??0,this.config.get(`numbers.currency`)(),this.config.get(`numbers.locale`)(),this.config.get(`numbers.decimals`)())),this.customExamples={"dates.locale":`it-IT`,"dates.format":`EEE d/MM/yyyy`,"numbers.locale":`de-DE`,"numbers.currency":`COP`},this.moduleTitles={dates:`config.modules.dates`,numbers:`config.modules.numbers`,theme:`config.modules.theme`},this.previewSnippets=[{file:`app.config.ts`,code:`import { provideShk, withDates, withNumbers, withTheme } from 'shirkasoft-ui-components/config';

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
sync.discard();      // o se descarta sin tocar lo guardado`}]}optionsOf(e){return this.config.options().filter(t=>t.module===e)}isSelected(e,t){return e.value===t}isCustomValue(e){return!e.choices?.some(t=>t.value===e.value)}setChoice(e,t){if(t===`custom`)return;let n=e.choices?.[Number(t)];n&&this.trySet(e,n.value)}setCustom(e,t){let n=t.value.trim();n&&this.trySet(e,n)&&(t.value=``)}trySet(e,t){var ee;try{return this.config.set(e.key,t),this.errors.update(l=>{var B=l,{[ee=e.key]:n}=B;return Ah(B,[Dw(ee)])}),!0}catch(n){let c=n instanceof Error?n.message.replace(`[shk-config] `,``):String(n);return this.errors.update(l=>q(G({},l),{[e.key]:c})),!1}}setNumber(e,t){this.trySet(e,t.value)||(t.value=String(e.value??``))}resetAll(){this.config.reset(),this.errors.set({})}todayIso(){let e=/* @__PURE__ */ new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}snippetsFor(e){return xe[e]??[]}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=FE({type:i,selectors:[[`showcase-config`]],decls:45,vars:44,consts:[[1,`w-full`,`space-y-6`],[1,`flex`,`flex-wrap`,`items-start`,`justify-between`,`gap-3`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[`icon`,`refresh`,`severity`,`secondary`,3,`onClick`,`label`,`outlined`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`,`items-start`],[3,`valueChange`,`label`,`value`],[`inputId`,`cfg-amount`,3,`valueChange`,`label`,`value`],[1,`space-y-2`,`text-sm`],[1,`flex`,`justify-between`,`gap-3`],[1,`_shk-text-surface-500`],[1,`_shk-text-surface-800`],[1,`flex`,`flex-wrap`,`gap-2`,`pt-1`],[`icon`,`check`,3,`label`],[`severity`,`success`,3,`value`],[1,`text-sm`,`_shk-text-surface-400`,`mb-4`],[1,`max-w-sm`],[3,`inline`],[1,`divide-y`,`divide-[color:var(--shk-surface-200)]`],[1,`grid`,`grid-cols-1`,`md:grid-cols-[1fr_minmax(0,18rem)]`,`gap-3`,`py-3`,`first:pt-0`,`last:pb-0`],[1,`min-w-0`],[1,`flex`,`flex-wrap`,`items-center`,`gap-2`],[1,`text-sm`,`font-medium`,`_shk-text-surface-800`],[1,`text-xs`,`px-1.5`,`py-0.5`,`rounded`,`_shk-bg-surface-100`,`_shk-text-surface-500`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`],[1,`text-xs`,`_shk-text-surface-400`,`mt-0.5`],[`type`,`number`,3,`id`,`class`,`value`],[1,`flex`,`items-center`,`gap-2`],[`type`,`checkbox`,3,`id`,`checked`],[`type`,`text`,3,`id`,`class`,`value`],[1,`text-xs`,`mt-1`,`[color:var(--shk-error-600)]`],[`type`,`button`,1,`text-xs`,`_shk-text-primary`,`hover:underline`,3,`click`],[3,`change`,`id`],[3,`value`,`selected`],[`value`,`custom`,`selected`,``],[`type`,`text`,3,`class`,`placeholder`],[`type`,`text`,3,`change`,`placeholder`],[`type`,`number`,3,`change`,`id`,`value`],[`type`,`color`,1,`h-9`,`w-14`,`rounded`,`border`,`_shk-border`,`cursor-pointer`,`bg-transparent`,3,`input`,`id`,`value`],[1,`text-xs`,`_shk-text-surface-500`],[`type`,`checkbox`,3,`change`,`id`,`checked`],[`type`,`text`,3,`change`,`id`,`value`]],template:function(t,n){t&1&&(bi(0,`div`,0)(1,`div`,1)(2,`div`)(3,`h1`,2),SD(4),qD(5,`transloco`),jc(),bi(6,`p`,3),SD(7),qD(8,`transloco`),jc()(),bi(9,`shk-button`,4),qD(10,`transloco`),Vp(`onClick`,function(){return n.resetAll()}),jc()(),bi(11,`showcase-example`,5),qD(12,`transloco`),bi(13,`div`,6)(14,`shk-date-picker`,7),qD(15,`transloco`),ah(`valueChange`,function(l){return kD(n.date,l)||(n.date=l),l}),jc(),bi(16,`shk-price-input`,8),qD(17,`transloco`),ah(`valueChange`,function(l){return kD(n.amount,l)||(n.amount=l),l}),jc(),bi(18,`div`,9)(19,`div`,10)(20,`span`,11),SD(21),qD(22,`transloco`),jc(),bi(23,`code`,12),SD(24),jc()(),bi(25,`div`,10)(26,`span`,11),SD(27),qD(28,`transloco`),jc(),bi(29,`code`,12),SD(30),jc()(),bi(31,`div`,13),kp(32,`shk-button`,14),qD(33,`transloco`),kp(34,`shk-tag`,15),qD(35,`transloco`),jc()()()(),bi(36,`showcase-example`,5),qD(37,`transloco`),bi(38,`p`,16),SD(39),qD(40,`transloco`),jc(),bi(41,`div`,17),kp(42,`shk-theme-picker`,18),jc()(),WI(43,fe,5,4,`showcase-example`,5,UI),jc()),t&2&&(iv(4),rh(QD(5,20,`config.title`)),iv(3),rh(QD(8,22,`config.desc`)),iv(2),Op(`label`,QD(10,24,`config.resetAll`))(`outlined`,!0),iv(2),Op(`title`,QD(12,26,`config.preview`))(`snippets`,n.previewSnippets),iv(3),Op(`label`,QD(15,28,`config.previewDate`)),sh(`value`,n.date),iv(2),Op(`label`,QD(17,30,`config.previewAmount`)),sh(`value`,n.amount),iv(5),rh(QD(22,32,`config.formattedDate`)),iv(3),rh(n.formattedDate()),iv(3),rh(QD(28,34,`config.formattedAmount`)),iv(3),rh(n.formattedAmount()),iv(2),Op(`label`,QD(33,36,`config.primaryButton`)),iv(2),Op(`value`,QD(35,38,`config.primaryTag`)),iv(2),Op(`title`,QD(37,40,`config.themeInline`))(`snippets`,n.themeSnippets),iv(3),rh(QD(40,42,`config.themeInlineDesc`)),iv(3),Op(`inline`,!0),iv(),GI(n.config.modules()))},dependencies:[oo,ne$1,he,ae$1,F,z,Pe,so],encapsulation:2})}}return i})();var xe={dates:[{file:`app.config.ts`,code:`provideShk(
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