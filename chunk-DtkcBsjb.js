import{i as ln,n as cn,o as rr,r as dn}from"./chunk-BLK0vL_K.js";import{t as oe}from"./chunk-C5LoaB-_.js";import{Cr as ch,Er as dh,Fn as RD,Fr as jE,H as Xs,Hn as Ti,Lr as jp,O as Js,Or as fh,Pn as Qv,Qn as Vc,Rr as lh,Sn as KD,Tr as cv,Wr as qo,Yn as Up,cn as FD,cr as Yv,nr as Wc,un as Fp,ur as ZD}from"./main-QF236PMM.js";import{m as j,n as An,v as se}from"./chunk-BjJhBGtd.js";import{t as ne}from"./chunk-VafyHqNz.js";var G=(()=>{class v{constructor(){this.signalModel=qo({price:49.99,priceEmpty:null}),this.signalForm=rr(this.signalModel,g=>{ln(g.price),dn(g.price,0),ln(g.priceEmpty),dn(g.priceEmpty,0)}),this.usageSignalForms=[{file:`app.component.ts`,code:`import { form, min, required } from '@angular/forms/signals';

signalModel = signal({ price: 49.99, priceEmpty: null });
signalForm = form(this.signalModel, (p) => {
  required(p.price);
  min(p.price, 0);
  required(p.priceEmpty);
  min(p.priceEmpty, 0);
});`},{file:`app.component.html`,code:`<shk-price-input [formField]="signalForm.price" label="Precio" />
<shk-price-input [formField]="signalForm.priceEmpty" label="Precio (vac\xEDo)" />`}],this.price=99.99,this.discount=15,this.isPercent=!0,this.priceControl=new j(42.5),this.percentControl=new j(12),this.percentIsPercent=!0,this.requiredVal=null,this.requiredError=!1,this.positiveCtrl=new j(0,se.min(.01)),this.minVal=25,this.positiveVal=10,this.minZeroVal=5,this.fixedPrice=499,this.usageBasic=[{file:`app.component.ts`,code:`price = 99.99;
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
<shk-price-input label="Con m\xEDnimo" [(value)]="minVal" [min]="10" inputId="minprice" />`},{file:`app.component.ts`,code:`requiredVal: number | null = null;
requiredError = false;
positiveCtrl = new FormControl<number | null>(0, Validators.min(0.01));

validate() {
  this.requiredError = this.requiredVal === null;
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
      />`}],this.usageDisabled=[{file:`app.component.html`,code:`<shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />`}]}validate(){this.requiredError=this.requiredVal===null,this.positiveCtrl.markAsTouched(),this.positiveCtrl.updateValueAndValidity()}static{this.ɵfac=function(h){return new(h||v)}}static{this.ɵcmp=jE({type:v,selectors:[[`showcase-price-input`]],decls:82,vars:104,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-2`,`gap-4`],[`inputId`,`price`,3,`valueChange`,`label`,`value`,`decimals`],[`inputId`,`discount`,3,`valueChange`,`isPercentageChange`,`label`,`value`,`isPercentage`,`decimals`],[1,`flex`,`gap-4`,`text-sm`,`_shk-text-surface-400`,`mt-2`],[1,`_shk-text-primary`],[`inputId`,`reactivePrice`,3,`control`,`label`,`currency`,`decimals`],[`inputId`,`reactivePercent`,3,`isPercentageChange`,`control`,`label`,`isPercentage`,`decimals`],[1,`px-2`,`py-1`,`text-xs`,`bg-primary-600`,`text-white`,`rounded`,3,`click`],[1,`text-xs`,`_shk-text-surface-400`,`mb-3`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`],[`inputId`,`required`,3,`valueChange`,`label`,`value`,`required`,`showError`,`errorMessage`],[`inputId`,`positivectrl`,3,`label`,`control`,`errorMessage`],[`inputId`,`minprice`,3,`valueChange`,`label`,`value`,`min`],[1,`flex`,`gap-2`,`mt-4`],[`type`,`button`,1,`px-4`,`py-2`,`text-sm`,`font-semibold`,`_shk-text-white`,`_shk-bg-primary`,`rounded-lg`,`hover:[background-color:var(--shk-primary-700)]`,`transition-colors`,3,`click`],[`inputId`,`positive`,3,`valueChange`,`label`,`value`,`preventNegative`,`currency`,`decimals`],[`inputId`,`minzero`,3,`valueChange`,`label`,`value`,`min`,`currency`],[`inputId`,`fixed`,3,`valueChange`,`label`,`value`,`disabled`],[3,`formField`,`label`],[1,`text-sm`,`_shk-text-surface-400`,`self-center`,`md:col-span-2`],[1,`text-xs`]],template:function(h,e){h&1&&(Ti(0,`div`,0)(1,`div`)(2,`h2`,1),RD(3,` Price Input `),Vc(),Ti(4,`p`,2),RD(5),ZD(6,`transloco`),Vc()(),Ti(7,`showcase-example`,3),ZD(8,`transloco`),Ti(9,`div`,4)(10,`shk-price-input`,5),ZD(11,`transloco`),fh(`valueChange`,function(i){return FD(e.price,i)||(e.price=i),i}),Vc(),Ti(12,`shk-price-input`,6),ZD(13,`transloco`),fh(`valueChange`,function(i){return FD(e.discount,i)||(e.discount=i),i})(`isPercentageChange`,function(i){return FD(e.isPercent,i)||(e.isPercent=i),i}),Vc()(),Ti(14,`div`,7)(15,`div`),RD(16,` Precio: `),Ti(17,`strong`,8),RD(18),Vc()(),Ti(19,`div`),RD(20,` Descuento: `),Ti(21,`strong`,8),RD(22),Vc()()()(),Ti(23,`showcase-example`,3)(24,`div`,4),jp(25,`shk-price-input`,9),Ti(26,`shk-price-input`,10),fh(`isPercentageChange`,function(i){return FD(e.percentIsPercent,i)||(e.percentIsPercent=i),i}),Vc()(),Ti(27,`div`,7)(28,`div`),RD(29,` Valor control precio: `),Ti(30,`strong`),RD(31),Vc()(),Ti(32,`div`),RD(33,` Valor control porcentaje: `),Ti(34,`strong`),RD(35),Vc()(),Ti(36,`button`,11),Up(`click`,function(){return e.priceControl.setValue(123.45)}),RD(37,` Set 123.45 `),Vc()()(),Ti(38,`showcase-example`,3),ZD(39,`transloco`),Ti(40,`p`,12),RD(41),ZD(42,`transloco`),Vc(),Ti(43,`div`,13)(44,`shk-price-input`,14),ZD(45,`transloco`),ZD(46,`transloco`),fh(`valueChange`,function(i){return FD(e.requiredVal,i)||(e.requiredVal=i),i}),Vc(),jp(47,`shk-price-input`,15),ZD(48,`transloco`),ZD(49,`transloco`),Ti(50,`shk-price-input`,16),ZD(51,`transloco`),fh(`valueChange`,function(i){return FD(e.minVal,i)||(e.minVal=i),i}),Vc()(),Ti(52,`div`,17)(53,`button`,18),Up(`click`,function(){return e.validate()}),RD(54),ZD(55,`transloco`),Vc()()(),Ti(56,`showcase-example`,3)(57,`div`,4)(58,`shk-price-input`,19),fh(`valueChange`,function(i){return FD(e.positiveVal,i)||(e.positiveVal=i),i}),Vc(),Ti(59,`shk-price-input`,20),fh(`valueChange`,function(i){return FD(e.minZeroVal,i)||(e.minZeroVal=i),i}),Vc()()(),Ti(60,`showcase-example`,3),ZD(61,`transloco`),Ti(62,`shk-price-input`,21),ZD(63,`transloco`),fh(`valueChange`,function(i){return FD(e.fixedPrice,i)||(e.fixedPrice=i),i}),Vc()(),Ti(64,`showcase-example`,3),ZD(65,`transloco`),Ti(66,`div`,4)(67,`shk-price-input`,22),ZD(68,`transloco`),Qv(),Vc(),Ti(69,`shk-price-input`,22),ZD(70,`transloco`),Qv(),Vc(),Ti(71,`div`,23),RD(72),ZD(73,`transloco`),Ti(74,`code`,8),RD(75),Vc(),RD(76,` / `),Ti(77,`code`,8),RD(78),Vc(),Ti(79,`div`,24),RD(80),ZD(81,`transloco`),Vc()()()()()),h&2&&(cv(5),ch(KD(6,66,`priceInput.desc`)),cv(2),Fp(`title`,KD(8,68,`priceInput.basic`))(`snippets`,e.usageBasic),cv(3),Fp(`label`,KD(11,70,`priceInput.price`)),dh(`value`,e.price),Fp(`decimals`,2),cv(2),Fp(`label`,KD(13,72,`priceInput.discount`)),dh(`value`,e.discount)(`isPercentage`,e.isPercent),Fp(`decimals`,0),cv(6),Wc(`$`,e.price),cv(4),lh(``,e.discount,``,e.isPercent?`%`:`$`),cv(),Fp(`title`,`Con FormControl (reactive)`)(`snippets`,e.usageReactive),cv(2),Fp(`control`,e.priceControl)(`label`,`Precio (control reactivo)`)(`currency`,`€`)(`decimals`,3),cv(),Fp(`control`,e.percentControl)(`label`,`Porcentaje`),dh(`isPercentage`,e.percentIsPercent),Fp(`decimals`,2),cv(5),ch(e.priceControl.value),cv(4),Wc(``,e.percentControl.value,`%`),cv(3),Fp(`title`,KD(39,74,`priceInput.validation`))(`snippets`,e.usageValidation),cv(3),ch(KD(42,76,`priceInput.validationDesc`)),cv(3),Fp(`label`,KD(45,78,`priceInput.required`)),dh(`value`,e.requiredVal),Fp(`required`,!0)(`showError`,e.requiredError)(`errorMessage`,KD(46,80,`priceInput.thisFieldRequired`)),cv(3),Fp(`label`,KD(48,82,`priceInput.greaterThanZero`))(`control`,e.positiveCtrl)(`errorMessage`,KD(49,84,`priceInput.greaterThanZeroMsg`)),cv(3),Fp(`label`,KD(51,86,`priceInput.withMinimum`)),dh(`value`,e.minVal),Fp(`min`,10),cv(4),ch(KD(55,88,`priceInput.validate`)),cv(2),Fp(`title`,`Prevenir negativos y moneda personalizada`)(`snippets`,e.usagePreventNegative),cv(2),Fp(`label`,`Sin negativos`),dh(`value`,e.positiveVal),Fp(`preventNegative`,!0)(`currency`,`£`)(`decimals`,2),cv(),Fp(`label`,`Con mínimo 0 (equivale a prevenir negativos)`),dh(`value`,e.minZeroVal),Fp(`min`,0)(`currency`,`€`),cv(),Fp(`title`,KD(61,90,`priceInput.disabled`))(`snippets`,e.usageDisabled),cv(2),Fp(`label`,KD(63,92,`priceInput.fixedPrice`)),dh(`value`,e.fixedPrice),Fp(`disabled`,!0),cv(2),Fp(`title`,KD(65,94,`priceInput.signalForms`))(`snippets`,e.usageSignalForms),cv(3),Fp(`formField`,e.signalForm.price)(`label`,KD(68,96,`priceInput.signalLabel`)),Yv(),cv(2),Fp(`formField`,e.signalForm.priceEmpty)(`label`,KD(70,98,`priceInput.signalEmptyLabel`)),Yv(),cv(3),Wc(` `,KD(73,100,`priceInput.value`),` `),cv(3),ch(e.signalModel().price),cv(3),ch(e.signalModel().priceEmpty||`—`),cv(2),ch(KD(81,102,`priceInput.signalHint`)))},dependencies:[oe,cn,ne,Js,An,Xs],encapsulation:2})}}return v})();export{G as PriceInputPage};