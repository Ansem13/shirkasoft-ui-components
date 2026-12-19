import{t as ne}from"./chunk-DIbnv6kA.js";import{$n as Op,Ar as bi,Er as Zp,Hn as KI,Hr as iv,Ir as ew,Jr as kI,Kt as so,Mn as GI,Mr as bp,Nn as Go,On as FE,Qr as mu,Rt as oo,Vn as JI,Wn as LI,Wr as jc,Xr as kp,ai as qD,ci as rh,fr as UI,nr as PI,nt as Xn,or as SD,pr as Uc,rr as QD,rt as Xt,vr as Vp,xr as WI,zn as I,zr as gu}from"./main-O3UKL4JB.js";var J=()=>[import(`./chunk-DClWjW2H.js`).then(t=>t.ChartComponent)];function N(t,p){if(t&1){let e=KI();bi(0,`button`,6),Vp(`click`,function(){let n=gu(e).$implicit,j=JI();return mu(j.selectedType.set(n))}),SD(1),jc()}if(t&2){let e=p.$implicit,a=JI();Zp(`_shk-bg-primary`,a.selectedType()===e)(`text-white`,a.selectedType()===e)(`_shk-bg-surface-100`,a.selectedType()!==e)(`_shk-text-surface-600`,a.selectedType()!==e),iv(),Uc(` `,e,` `)}}function R(t,p){if(t&1&&(bi(0,`div`,7),kp(1,`shk-chart`,8),jc()),t&2){let e=JI();iv(),Op(`type`,e.selectedType())(`data`,e.chartData())(`options`,e.chartOptions)}}function W(t,p){t&1&&kp(0,`div`,9)}var Q=(()=>{class t{constructor(){this.transloco=I(Xn),this.translations=Xt(this.transloco.selectTranslation(),{initialValue:{}}),this.selectedType=Go(`bar`),this.types=[`bar`,`line`,`pie`,`doughnut`,`polarArea`],this.chartOptions={responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:`bottom`}}},this.chartData=ew(()=>{this.translations();let e=this.transloco.translateObject(`chart.labels`);return{labels:[e.Jan,e.Feb,e.Mar,e.Apr,e.May,e.Jun],datasets:[{label:this.transloco.translate(`chart.sales2025`),data:[65,59,80,81,56,95],backgroundColor:[`rgba(16, 185, 129, 0.7)`,`rgba(59, 130, 246, 0.7)`,`rgba(245, 158, 11, 0.7)`,`rgba(239, 68, 68, 0.7)`,`rgba(139, 92, 246, 0.7)`,`rgba(236, 72, 153, 0.7)`],borderColor:[`#10b981`,`#3b82f6`,`#f59e0b`,`#ef4444`,`#8b5cf6`,`#ec4899`],borderWidth:2},{label:this.transloco.translate(`chart.sales2024`),data:[45,72,60,55,78,62],backgroundColor:`rgba(16, 185, 129, 0.3)`,borderColor:`#059669`,borderWidth:2,borderDash:[5,5]}]}}),this.usage=[{file:`app.component.ts`,code:`import { ChartComponent } from 'shirkasoft-ui-components/chart';

@Component({
  // ...
  imports: [ChartComponent],
})
export class AppComponent {
  selectedType = 'bar'; // 'bar' | 'line' | 'pie' | 'doughnut' | 'polarArea'

  data = {
    labels: ['Enero', 'Febrero', 'Marzo'],
    datasets: [{ label: 'Ventas', data: [65, 59, 80] }],
  };

  options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
  };
}`},{file:`app.component.html`,code:`<div class="h-80">
  <shk-chart [type]="selectedType" [data]="data" [options]="options" />
</div>`}]}static{this.ɵfac=function(a){return new(a||t)}}static{this.ɵcmp=FE({type:t,selectors:[[`showcase-chart`]],decls:16,vars:7,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`flex`,`gap-2`,`mb-4`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`_shk-bg-primary`,`text-white`,`_shk-bg-surface-100`,`_shk-text-surface-600`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`click`],[1,`h-80`],[3,`type`,`data`,`options`],[1,`h-80`,`animate-pulse`,`rounded-xl`,`_shk-bg-surface-100`]],template:function(a,n){a&1&&(bi(0,`div`,0)(1,`div`)(2,`h1`,1),SD(3,`Chart`),jc(),bi(4,`p`,2),SD(5),qD(6,`transloco`),jc()(),bi(7,`showcase-example`,3),qD(8,`transloco`),bi(9,`div`,4),WI(10,N,2,9,`button`,5,UI),jc(),bp(12,R,2,3)(13,W,1,0),kI(14,12,J,null,13),PI(0,-1),LI(),jc()()),a&2&&(iv(5),rh(QD(6,3,`chart.desc`)),iv(2),Op(`title`,QD(8,5,`chart.types`))(`snippets`,n.usage),iv(3),GI(n.types))},dependencies:[ne,oo,so],encapsulation:2})}}return t})();export{Q as ChartPage};