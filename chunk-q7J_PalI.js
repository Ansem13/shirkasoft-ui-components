import{a as gn,i as fn,l as mn,s as ir}from"./chunk-DLo9XOfu.js";import{t as ae}from"./chunk-DDWRHCIj.js";import{$n as Op,Ar as bi,Ci as zv,Hr as iv,Kt as so,Nn as Go,On as FE,Pn as Gv,Rt as oo,Wr as jc,Xr as kp,ai as qD,ci as rh,fi as sh,kr as ah,or as SD,pr as Uc,qr as kD,rr as QD,ti as oh,vr as Vp}from"./main-CPFGEQW2.js";import{m as j,n as An,v as se}from"./chunk-7CWl8IfN.js";import{t as ne}from"./chunk-BWB-g5PN.js";var G=(()=>{class h{constructor(){this.signalModel=Go({price:49.99,priceEmpty:null}),this.signalForm=ir(this.signalModel,g=>{mn(g.price),fn(g.price,0),mn(g.priceEmpty),fn(g.priceEmpty,0)}),this.usageSignalForms=[{file:`app.component.ts`,code:`import { form, min, required } from '@angular/forms/signals';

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
      />`}],this.usageDisabled=[{file:`app.component.html`,code:`<shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />`}]}validate(){this.requiredError=this.requiredVal===null,this.positiveCtrl.markAsTouched(),this.positiveCtrl.updateValueAndValidity()}static{this.ɵfac=function(v){return new(v||h)}}static{this.ɵcmp=FE({type:h,selectors:[[`showcase-price-input`]],decls:82,vars:104,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`grid`,`grid-cols-1`,`md:grid-cols-2`,`gap-4`],[`inputId`,`price`,3,`valueChange`,`label`,`value`,`decimals`],[`inputId`,`discount`,3,`valueChange`,`isPercentageChange`,`label`,`value`,`isPercentage`,`decimals`],[1,`flex`,`gap-4`,`text-sm`,`_shk-text-surface-400`,`mt-2`],[1,`_shk-text-primary`],[`inputId`,`reactivePrice`,3,`control`,`label`,`currency`,`decimals`],[`inputId`,`reactivePercent`,3,`isPercentageChange`,`control`,`label`,`isPercentage`,`decimals`],[1,`px-2`,`py-1`,`text-xs`,`_shk-bg-primary`,`text-white`,`rounded`,3,`click`],[1,`text-xs`,`_shk-text-surface-400`,`mb-3`],[1,`grid`,`grid-cols-1`,`md:grid-cols-3`,`gap-4`],[`inputId`,`required`,3,`valueChange`,`label`,`value`,`required`,`showError`,`errorMessage`],[`inputId`,`positivectrl`,3,`label`,`control`,`errorMessage`],[`inputId`,`minprice`,3,`valueChange`,`label`,`value`,`min`],[1,`flex`,`gap-2`,`mt-4`],[`type`,`button`,1,`px-4`,`py-2`,`text-sm`,`font-semibold`,`_shk-text-white`,`_shk-bg-primary`,`rounded-lg`,`hover:[background-color:var(--shk-primary-700)]`,`transition-colors`,3,`click`],[`inputId`,`positive`,3,`valueChange`,`label`,`value`,`preventNegative`,`currency`,`decimals`],[`inputId`,`minzero`,3,`valueChange`,`label`,`value`,`min`,`currency`],[`inputId`,`fixed`,3,`valueChange`,`label`,`value`,`disabled`],[3,`formField`,`label`],[1,`text-sm`,`_shk-text-surface-400`,`self-center`,`md:col-span-2`],[1,`text-xs`]],template:function(v,e){v&1&&(bi(0,`div`,0)(1,`div`)(2,`h1`,1),SD(3,` Price Input `),jc(),bi(4,`p`,2),SD(5),qD(6,`transloco`),jc()(),bi(7,`showcase-example`,3),qD(8,`transloco`),bi(9,`div`,4)(10,`shk-price-input`,5),qD(11,`transloco`),ah(`valueChange`,function(i){return kD(e.price,i)||(e.price=i),i}),jc(),bi(12,`shk-price-input`,6),qD(13,`transloco`),ah(`valueChange`,function(i){return kD(e.discount,i)||(e.discount=i),i})(`isPercentageChange`,function(i){return kD(e.isPercent,i)||(e.isPercent=i),i}),jc()(),bi(14,`div`,7)(15,`div`),SD(16,` Precio: `),bi(17,`strong`,8),SD(18),jc()(),bi(19,`div`),SD(20,` Descuento: `),bi(21,`strong`,8),SD(22),jc()()()(),bi(23,`showcase-example`,3)(24,`div`,4),kp(25,`shk-price-input`,9),bi(26,`shk-price-input`,10),ah(`isPercentageChange`,function(i){return kD(e.percentIsPercent,i)||(e.percentIsPercent=i),i}),jc()(),bi(27,`div`,7)(28,`div`),SD(29,` Valor control precio: `),bi(30,`strong`),SD(31),jc()(),bi(32,`div`),SD(33,` Valor control porcentaje: `),bi(34,`strong`),SD(35),jc()(),bi(36,`button`,11),Vp(`click`,function(){return e.priceControl.setValue(123.45)}),SD(37,` Set 123.45 `),jc()()(),bi(38,`showcase-example`,3),qD(39,`transloco`),bi(40,`p`,12),SD(41),qD(42,`transloco`),jc(),bi(43,`div`,13)(44,`shk-price-input`,14),qD(45,`transloco`),qD(46,`transloco`),ah(`valueChange`,function(i){return kD(e.requiredVal,i)||(e.requiredVal=i),i}),jc(),kp(47,`shk-price-input`,15),qD(48,`transloco`),qD(49,`transloco`),bi(50,`shk-price-input`,16),qD(51,`transloco`),ah(`valueChange`,function(i){return kD(e.minVal,i)||(e.minVal=i),i}),jc()(),bi(52,`div`,17)(53,`button`,18),Vp(`click`,function(){return e.validate()}),SD(54),qD(55,`transloco`),jc()()(),bi(56,`showcase-example`,3)(57,`div`,4)(58,`shk-price-input`,19),ah(`valueChange`,function(i){return kD(e.positiveVal,i)||(e.positiveVal=i),i}),jc(),bi(59,`shk-price-input`,20),ah(`valueChange`,function(i){return kD(e.minZeroVal,i)||(e.minZeroVal=i),i}),jc()()(),bi(60,`showcase-example`,3),qD(61,`transloco`),bi(62,`shk-price-input`,21),qD(63,`transloco`),ah(`valueChange`,function(i){return kD(e.fixedPrice,i)||(e.fixedPrice=i),i}),jc()(),bi(64,`showcase-example`,3),qD(65,`transloco`),bi(66,`div`,4)(67,`shk-price-input`,22),qD(68,`transloco`),Gv(),jc(),bi(69,`shk-price-input`,22),qD(70,`transloco`),Gv(),jc(),bi(71,`div`,23),SD(72),qD(73,`transloco`),bi(74,`code`,8),SD(75),jc(),SD(76,` / `),bi(77,`code`,8),SD(78),jc(),bi(79,`div`,24),SD(80),qD(81,`transloco`),jc()()()()()),v&2&&(iv(5),rh(QD(6,66,`priceInput.desc`)),iv(2),Op(`title`,QD(8,68,`priceInput.basic`))(`snippets`,e.usageBasic),iv(3),Op(`label`,QD(11,70,`priceInput.price`)),sh(`value`,e.price),Op(`decimals`,2),iv(2),Op(`label`,QD(13,72,`priceInput.discount`)),sh(`value`,e.discount)(`isPercentage`,e.isPercent),Op(`decimals`,0),iv(6),Uc(`$`,e.price),iv(4),oh(``,e.discount,``,e.isPercent?`%`:`$`),iv(),Op(`title`,`Con FormControl (reactive)`)(`snippets`,e.usageReactive),iv(2),Op(`control`,e.priceControl)(`label`,`Precio (control reactivo)`)(`currency`,`€`)(`decimals`,3),iv(),Op(`control`,e.percentControl)(`label`,`Porcentaje`),sh(`isPercentage`,e.percentIsPercent),Op(`decimals`,2),iv(5),rh(e.priceControl.value),iv(4),Uc(``,e.percentControl.value,`%`),iv(3),Op(`title`,QD(39,74,`priceInput.validation`))(`snippets`,e.usageValidation),iv(3),rh(QD(42,76,`priceInput.validationDesc`)),iv(3),Op(`label`,QD(45,78,`priceInput.required`)),sh(`value`,e.requiredVal),Op(`required`,!0)(`showError`,e.requiredError)(`errorMessage`,QD(46,80,`priceInput.thisFieldRequired`)),iv(3),Op(`label`,QD(48,82,`priceInput.greaterThanZero`))(`control`,e.positiveCtrl)(`errorMessage`,QD(49,84,`priceInput.greaterThanZeroMsg`)),iv(3),Op(`label`,QD(51,86,`priceInput.withMinimum`)),sh(`value`,e.minVal),Op(`min`,10),iv(4),rh(QD(55,88,`priceInput.validate`)),iv(2),Op(`title`,`Prevenir negativos y moneda personalizada`)(`snippets`,e.usagePreventNegative),iv(2),Op(`label`,`Sin negativos`),sh(`value`,e.positiveVal),Op(`preventNegative`,!0)(`currency`,`£`)(`decimals`,2),iv(),Op(`label`,`Con mínimo 0 (equivale a prevenir negativos)`),sh(`value`,e.minZeroVal),Op(`min`,0)(`currency`,`€`),iv(),Op(`title`,QD(61,90,`priceInput.disabled`))(`snippets`,e.usageDisabled),iv(2),Op(`label`,QD(63,92,`priceInput.fixedPrice`)),sh(`value`,e.fixedPrice),Op(`disabled`,!0),iv(2),Op(`title`,QD(65,94,`priceInput.signalForms`))(`snippets`,e.usageSignalForms),iv(3),Op(`formField`,e.signalForm.price)(`label`,QD(68,96,`priceInput.signalLabel`)),zv(),iv(2),Op(`formField`,e.signalForm.priceEmpty)(`label`,QD(70,98,`priceInput.signalEmptyLabel`)),zv(),iv(3),Uc(` `,QD(73,100,`priceInput.value`),` `),iv(3),rh(e.signalModel().price),iv(3),rh(e.signalModel().priceEmpty||`—`),iv(2),rh(QD(81,102,`priceInput.signalHint`)))},dependencies:[ae,gn,ne,oo,An,so],encapsulation:2})}}return h})();export{G as PriceInputPage};