import{i as ln,n as cn,o as rr,r as dn}from"./chunk-CDU0LJ6c.js";import{t as de}from"./chunk-BWypUkF2.js";import{Bn as Qv,D as Js,En as KD,Hr as ph,Ir as lh,Nr as jp,Qr as uh,Rr as lv,Tr as fh,V as Xs,Vn as RD,ar as XD,bn as Hc,cr as Yv,er as Vp,gn as Gc,in as Ci,jr as jE,rr as Wp,ui as zo,un as FD}from"./main-7O2SF7HU.js";import{m as j,n as An,v as se}from"./chunk-6PhWHenH.js";import{t as ne}from"./chunk-CWEemsMW.js";var G=(()=>{class v{constructor(){this.signalModel=zo({price:49.99,priceEmpty:null}),this.signalForm=rr(this.signalModel,g=>{ln(g.price),dn(g.price,0),ln(g.priceEmpty),dn(g.priceEmpty,0)}),this.usageSignalForms=[{file:`app.component.ts`,code:`import { form, min, required } from '@angular/forms/signals';

signalModel = signal({ price: 49.99, priceEmpty: null });
signalForm = form(this.signalModel, (p) => {
  required(p.price);
  min(p.price, 0);
  required(p.priceEmpty);
  min(p.priceEmpty, 0);
});`},{file:`app.component.html`,code:`<shk-price-input [formField]="signalForm.price" label="Precio" />
<shk-price-input [formField]="signalForm.priceEmpty" label="Precio (vac\xEDo)" />`}],this.price=99.99,this.discount=15,this.isPercent=!0,this.priceControl=new j(42.5),this.percentControl=new j(12),this.percentIsPercent=!0,this.requiredVal=0,this.requiredError=!1,this.positiveCtrl=new j(0,se.min(.01)),this.minVal=25,this.positiveVal=10,this.minZeroVal=5,this.fixedPrice=499,this.usageBasic=[{file:`app.component.ts`,code:`price = 99.99;
        isPercent = true;
        discount = 15;`},{file:`app.component.html`,code:`<shk-price-input label="Precio" [(value)]="price" [decimals]="2" inputId="price" />
        <shk-price-input label="Descuento" [(value)]="discount" [(isPercentage)]="isPercent" [decimals]="0" inputId="discount" />`}],this.usageReactive=[{file:`app.component.ts`,code:`priceControl = new FormControl<number | null>(42.5);
        percentControl = new FormControl<number | null>(12);
        percentIsPercent = true;`},{file:`app.component.html`,code:`<shk-price-input [control]="priceControl" label="Precio (control reactivo)" currency="\u20AC" [decimals]="3" inputId="reactivePrice" />
      <shk-price-input [control]="percentControl" label="Porcentaje" [(isPercentage)]="percentIsPercent" [decimals]="2" inputId="reactivePercent" />`}],this.usageValidation=[{file:`app.component.html`,code:`<!-- Sin control: el error lo decide el padre con [showError] -->
<shk-price-input
  label="Requerido"
  [(value)]="requiredVal"
  [required]="true"
  [showError]="requiredError"
  errorMessage="Este campo es requerido"
  inputId="required"
/>
<!-- Con control: el borde rojo sigue la validez del FormControl al tocarlo -->
<shk-price-input
  label="Mayor que 0"
  [control]="positiveCtrl"
  errorMessage="El monto debe ser mayor que 0"
  inputId="positivectrl"
/>
<shk-price-input label="Con m\xEDnimo" [(value)]="minVal" [min]="10" inputId="minprice" />`},{file:`app.component.ts`,code:`requiredVal = 0;
requiredError = false;
positiveCtrl = new FormControl<number | null>(0, Validators.min(0.01));

validate() {
  this.requiredError = !this.requiredVal;
  this.positiveCtrl.markAsTouched();
  this.positiveCtrl.updateValueAndValidity();
}`}],this.usagePreventNegative=[{file:`app.component.html`,code:`<shk-price-input
        label="Sin negativos"
        [(value)]="positiveVal"
        [preventNegative]="true"
        currency="\xA3"
        [decimals]="2"
        inputId="positive"
      />
      <shk-price-input
        label="Con m\xEDnimo 0"
        [(value)]="minZeroVal"
        [min]="0"
        currency="\u20AC"
        inputId="minzero"
      />`}],this.usageDisabled=[{file:`app.component.html`,code:`<shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />`}]}validate(){this.requiredError=!this.requiredVal,this.positiveCtrl.markAsTouched(),this.positiveCtrl.updateValueAndValidity()}static{this.ɵfac=function(h){return new(h||v)}}static{this.ɵcmp=jE({type:v,selectors:[[`showcase-price-input`]],decls:82,vars:104,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-2`,`gap-4`],[`inputId`,`price`,3,`valueChange`,`label`,`value`,`decimals`],[`inputId`,`discount`,3,`valueChange`,`isPercentageChange`,`label`,`value`,`isPercentage`,`decimals`],[1,`flex`,`gap-4`,`text-sm`,`_shk-text-surface-400`,`mt-2`],[1,`_shk-text-primary`],[`inputId`,`reactivePrice`,3,`control`,`label`,`currency`,`decimals`],[`inputId`,`reactivePercent`,3,`isPercentageChange`,`control`,`label`,`isPercentage`,`decimals`],[1,`px-2`,`py-1`,`text-xs`,`bg-primary-600`,`text-white`,`rounded`,3,`click`],[1,`text-xs`,`_shk-text-surface-400`,`mb-3`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`],[`inputId`,`required`,3,`valueChange`,`label`,`value`,`required`,`showError`,`errorMessage`],[`inputId`,`positivectrl`,3,`label`,`control`,`errorMessage`],[`inputId`,`minprice`,3,`valueChange`,`label`,`value`,`min`],[1,`flex`,`gap-2`,`mt-4`],[`type`,`button`,1,`px-4`,`py-2`,`text-sm`,`font-semibold`,`_shk-text-white`,`_shk-bg-primary`,`rounded-lg`,`hover:[background-color:var(--shk-primary-700)]`,`transition-colors`,3,`click`],[`inputId`,`positive`,3,`valueChange`,`label`,`value`,`preventNegative`,`currency`,`decimals`],[`inputId`,`minzero`,3,`valueChange`,`label`,`value`,`min`,`currency`],[`inputId`,`fixed`,3,`valueChange`,`label`,`value`,`disabled`],[3,`formField`,`label`],[1,`text-sm`,`_shk-text-surface-400`,`self-center`,`md:col-span-2`],[1,`text-xs`]],template:function(h,e){h&1&&(Ci(0,`div`,0)(1,`div`)(2,`h2`,1),RD(3,` Price Input `),Hc(),Ci(4,`p`,2),RD(5),KD(6,`transloco`),Hc()(),Ci(7,`showcase-example`,3),KD(8,`transloco`),Ci(9,`div`,4)(10,`shk-price-input`,5),KD(11,`transloco`),ph(`valueChange`,function(i){return FD(e.price,i)||(e.price=i),i}),Hc(),Ci(12,`shk-price-input`,6),KD(13,`transloco`),ph(`valueChange`,function(i){return FD(e.discount,i)||(e.discount=i),i})(`isPercentageChange`,function(i){return FD(e.isPercent,i)||(e.isPercent=i),i}),Hc()(),Ci(14,`div`,7)(15,`div`),RD(16,` Precio: `),Ci(17,`strong`,8),RD(18),Hc()(),Ci(19,`div`),RD(20,` Descuento: `),Ci(21,`strong`,8),RD(22),Hc()()()(),Ci(23,`showcase-example`,3)(24,`div`,4),Vp(25,`shk-price-input`,9),Ci(26,`shk-price-input`,10),ph(`isPercentageChange`,function(i){return FD(e.percentIsPercent,i)||(e.percentIsPercent=i),i}),Hc()(),Ci(27,`div`,7)(28,`div`),RD(29,` Valor control precio: `),Ci(30,`strong`),RD(31),Hc()(),Ci(32,`div`),RD(33,` Valor control porcentaje: `),Ci(34,`strong`),RD(35),Hc()(),Ci(36,`button`,11),Wp(`click`,function(){return e.priceControl.setValue(123.45)}),RD(37,` Set 123.45 `),Hc()()(),Ci(38,`showcase-example`,3),KD(39,`transloco`),Ci(40,`p`,12),RD(41),KD(42,`transloco`),Hc(),Ci(43,`div`,13)(44,`shk-price-input`,14),KD(45,`transloco`),KD(46,`transloco`),ph(`valueChange`,function(i){return FD(e.requiredVal,i)||(e.requiredVal=i),i}),Hc(),Vp(47,`shk-price-input`,15),KD(48,`transloco`),KD(49,`transloco`),Ci(50,`shk-price-input`,16),KD(51,`transloco`),ph(`valueChange`,function(i){return FD(e.minVal,i)||(e.minVal=i),i}),Hc()(),Ci(52,`div`,17)(53,`button`,18),Wp(`click`,function(){return e.validate()}),RD(54),KD(55,`transloco`),Hc()()(),Ci(56,`showcase-example`,3)(57,`div`,4)(58,`shk-price-input`,19),ph(`valueChange`,function(i){return FD(e.positiveVal,i)||(e.positiveVal=i),i}),Hc(),Ci(59,`shk-price-input`,20),ph(`valueChange`,function(i){return FD(e.minZeroVal,i)||(e.minZeroVal=i),i}),Hc()()(),Ci(60,`showcase-example`,3),KD(61,`transloco`),Ci(62,`shk-price-input`,21),KD(63,`transloco`),ph(`valueChange`,function(i){return FD(e.fixedPrice,i)||(e.fixedPrice=i),i}),Hc()(),Ci(64,`showcase-example`,3),KD(65,`transloco`),Ci(66,`div`,4)(67,`shk-price-input`,22),KD(68,`transloco`),Qv(),Hc(),Ci(69,`shk-price-input`,22),KD(70,`transloco`),Qv(),Hc(),Ci(71,`div`,23),RD(72),KD(73,`transloco`),Ci(74,`code`,8),RD(75),Hc(),RD(76,` / `),Ci(77,`code`,8),RD(78),Hc(),Ci(79,`div`,24),RD(80),KD(81,`transloco`),Hc()()()()()),h&2&&(lv(5),lh(XD(6,66,`priceInput.desc`)),lv(2),jp(`title`,XD(8,68,`priceInput.basic`))(`snippets`,e.usageBasic),lv(3),jp(`label`,XD(11,70,`priceInput.price`)),fh(`value`,e.price),jp(`decimals`,2),lv(2),jp(`label`,XD(13,72,`priceInput.discount`)),fh(`value`,e.discount)(`isPercentage`,e.isPercent),jp(`decimals`,0),lv(6),Gc(`$`,e.price),lv(4),uh(``,e.discount,``,e.isPercent?`%`:`$`),lv(),jp(`title`,`Con FormControl (reactive)`)(`snippets`,e.usageReactive),lv(2),jp(`control`,e.priceControl)(`label`,`Precio (control reactivo)`)(`currency`,`€`)(`decimals`,3),lv(),jp(`control`,e.percentControl)(`label`,`Porcentaje`),fh(`isPercentage`,e.percentIsPercent),jp(`decimals`,2),lv(5),lh(e.priceControl.value),lv(4),Gc(``,e.percentControl.value,`%`),lv(3),jp(`title`,XD(39,74,`priceInput.validation`))(`snippets`,e.usageValidation),lv(3),lh(XD(42,76,`priceInput.validationDesc`)),lv(3),jp(`label`,XD(45,78,`priceInput.required`)),fh(`value`,e.requiredVal),jp(`required`,!0)(`showError`,e.requiredError)(`errorMessage`,XD(46,80,`priceInput.thisFieldRequired`)),lv(3),jp(`label`,XD(48,82,`priceInput.greaterThanZero`))(`control`,e.positiveCtrl)(`errorMessage`,XD(49,84,`priceInput.greaterThanZeroMsg`)),lv(3),jp(`label`,XD(51,86,`priceInput.withMinimum`)),fh(`value`,e.minVal),jp(`min`,10),lv(4),lh(XD(55,88,`priceInput.validate`)),lv(2),jp(`title`,`Prevenir negativos y moneda personalizada`)(`snippets`,e.usagePreventNegative),lv(2),jp(`label`,`Sin negativos`),fh(`value`,e.positiveVal),jp(`preventNegative`,!0)(`currency`,`£`)(`decimals`,2),lv(),jp(`label`,`Con mínimo 0 (equivale a prevenir negativos)`),fh(`value`,e.minZeroVal),jp(`min`,0)(`currency`,`€`),lv(),jp(`title`,XD(61,90,`priceInput.disabled`))(`snippets`,e.usageDisabled),lv(2),jp(`label`,XD(63,92,`priceInput.fixedPrice`)),fh(`value`,e.fixedPrice),jp(`disabled`,!0),lv(2),jp(`title`,XD(65,94,`priceInput.signalForms`))(`snippets`,e.usageSignalForms),lv(3),jp(`formField`,e.signalForm.price)(`label`,XD(68,96,`priceInput.signalLabel`)),Yv(),lv(2),jp(`formField`,e.signalForm.priceEmpty)(`label`,XD(70,98,`priceInput.signalEmptyLabel`)),Yv(),lv(3),Gc(` `,XD(73,100,`priceInput.value`),` `),lv(3),lh(e.signalModel().price),lv(3),lh(e.signalModel().priceEmpty||`—`),lv(2),lh(XD(81,102,`priceInput.signalHint`)))},dependencies:[de,cn,ne,Js,An,Xs],encapsulation:2})}}return v})();export{G as PriceInputPage};