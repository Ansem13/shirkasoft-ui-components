import{t as ne}from"./chunk-VafyHqNz.js";import{$r as vu,An as PI,B as Ut,Cn as LI,Cr as ch,Dn as Mp,Dr as eh,Fn as RD,Fr as jE,Gr as rw,H as Xs,Hn as Ti,Kt as zn,Lr as jp,O as Js,Qn as Vc,Sn as KD,Tr as cv,Ur as qI,Wr as qo,Yn as Up,ar as XI,ln as FI,nr as Wc,pn as GI,si as yu,tr as WI,un as Fp,ur as ZD,vn as I,xn as JI}from"./main-QF236PMM.js";var J=()=>[import(`./chunk-DuD0s6Ir.js`).then(t=>t.ChartComponent)];function N(t,p){if(t&1){let e=JI();Ti(0,`button`,6),Up(`click`,function(){let n=yu(e).$implicit,j=XI();return vu(j.selectedType.set(n))}),RD(1),Vc()}if(t&2){let e=p.$implicit,a=XI();eh(`_shk-bg-primary`,a.selectedType()===e)(`text-white`,a.selectedType()===e)(`_shk-bg-surface-100`,a.selectedType()!==e)(`_shk-text-surface-600`,a.selectedType()!==e),cv(),Wc(` `,e,` `)}}function R(t,p){if(t&1&&(Ti(0,`div`,7),jp(1,`shk-chart`,8),Vc()),t&2){let e=XI();cv(),Fp(`type`,e.selectedType())(`data`,e.chartData())(`options`,e.chartOptions)}}function W(t,p){t&1&&jp(0,`div`,9)}var Q=(()=>{class t{constructor(){this.transloco=I(zn),this.translations=Ut(this.transloco.selectTranslation(),{initialValue:{}}),this.selectedType=qo(`bar`),this.types=[`bar`,`line`,`pie`,`doughnut`,`polarArea`],this.chartOptions={responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:`bottom`}}},this.chartData=rw(()=>{this.translations();let e=this.transloco.translateObject(`chart.labels`);return{labels:[e.Jan,e.Feb,e.Mar,e.Apr,e.May,e.Jun],datasets:[{label:this.transloco.translate(`chart.sales2025`),data:[65,59,80,81,56,95],backgroundColor:[`rgba(16, 185, 129, 0.7)`,`rgba(59, 130, 246, 0.7)`,`rgba(245, 158, 11, 0.7)`,`rgba(239, 68, 68, 0.7)`,`rgba(139, 92, 246, 0.7)`,`rgba(236, 72, 153, 0.7)`],borderColor:[`#10b981`,`#3b82f6`,`#f59e0b`,`#ef4444`,`#8b5cf6`,`#ec4899`],borderWidth:2},{label:this.transloco.translate(`chart.sales2024`),data:[45,72,60,55,78,62],backgroundColor:`rgba(16, 185, 129, 0.3)`,borderColor:`#059669`,borderWidth:2,borderDash:[5,5]}]}}),this.usage=[{file:`app.component.ts`,code:`import { ChartComponent } from 'shirkasoft-ui-components/chart';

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
</div>`}]}static{this.ɵfac=function(a){return new(a||t)}}static{this.ɵcmp=jE({type:t,selectors:[[`showcase-chart`]],decls:16,vars:7,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`flex`,`gap-2`,`mb-4`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`_shk-bg-primary`,`text-white`,`_shk-bg-surface-100`,`_shk-text-surface-600`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`click`],[1,`h-80`],[3,`type`,`data`,`options`],[1,`h-80`,`animate-pulse`,`rounded-xl`,`_shk-bg-surface-100`]],template:function(a,n){a&1&&(Ti(0,`div`,0)(1,`div`)(2,`h2`,1),RD(3,`Chart`),Vc(),Ti(4,`p`,2),RD(5),ZD(6,`transloco`),Vc()(),Ti(7,`showcase-example`,3),ZD(8,`transloco`),Ti(9,`div`,4),GI(10,N,2,9,`button`,5,WI),Vc(),Mp(12,R,2,3)(13,W,1,0),LI(14,12,J,null,13),FI(0,-1),PI(),Vc()()),a&2&&(cv(5),ch(KD(6,3,`chart.desc`)),cv(2),Fp(`title`,KD(8,5,`chart.types`))(`snippets`,n.usage),cv(3),qI(n.types))},dependencies:[ne,Js,Xs],encapsulation:2})}}return t})();export{Q as ChartPage};