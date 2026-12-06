import{t as ne}from"./chunk-CWEemsMW.js";import{$r as vu,Cn as I,D as Js,Dn as LI,En as KD,Gr as qI,Gt as zn,Ir as lh,Nr as jp,Or as iw,Pn as PI,Rr as lv,Tn as JI,V as Xs,Vn as RD,Xr as th,ar as XD,bn as Hc,dn as FI,er as Vp,gn as Gc,hn as GI,in as Ci,jn as Np,jr as jE,nr as WI,or as XI,rr as Wp,si as yu,ui as zo,z as Ut}from"./main-7O2SF7HU.js";var J=()=>[import(`./chunk-CfaBpdNQ.js`).then(t=>t.ChartComponent)];function N(t,p){if(t&1){let e=JI();Ci(0,`button`,6),Wp(`click`,function(){let n=yu(e).$implicit,j=XI();return vu(j.selectedType.set(n))}),RD(1),Hc()}if(t&2){let e=p.$implicit,a=XI();th(`_shk-bg-primary`,a.selectedType()===e)(`text-white`,a.selectedType()===e)(`_shk-bg-surface-100`,a.selectedType()!==e)(`_shk-text-surface-600`,a.selectedType()!==e),lv(),Gc(` `,e,` `)}}function R(t,p){if(t&1&&(Ci(0,`div`,7),Vp(1,`shk-chart`,8),Hc()),t&2){let e=XI();lv(),jp(`type`,e.selectedType())(`data`,e.chartData())(`options`,e.chartOptions)}}function W(t,p){t&1&&Vp(0,`div`,9)}var Q=(()=>{class t{constructor(){this.transloco=I(zn),this.translations=Ut(this.transloco.selectTranslation(),{initialValue:{}}),this.selectedType=zo(`bar`),this.types=[`bar`,`line`,`pie`,`doughnut`,`polarArea`],this.chartOptions={responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:`bottom`}}},this.chartData=iw(()=>{this.translations();let e=this.transloco.translateObject(`chart.labels`);return{labels:[e.Jan,e.Feb,e.Mar,e.Apr,e.May,e.Jun],datasets:[{label:this.transloco.translate(`chart.sales2025`),data:[65,59,80,81,56,95],backgroundColor:[`rgba(16, 185, 129, 0.7)`,`rgba(59, 130, 246, 0.7)`,`rgba(245, 158, 11, 0.7)`,`rgba(239, 68, 68, 0.7)`,`rgba(139, 92, 246, 0.7)`,`rgba(236, 72, 153, 0.7)`],borderColor:[`#10b981`,`#3b82f6`,`#f59e0b`,`#ef4444`,`#8b5cf6`,`#ec4899`],borderWidth:2},{label:this.transloco.translate(`chart.sales2024`),data:[45,72,60,55,78,62],backgroundColor:`rgba(16, 185, 129, 0.3)`,borderColor:`#059669`,borderWidth:2,borderDash:[5,5]}]}}),this.usage=[{file:`app.component.ts`,code:`import { ChartComponent } from 'shirkasoft-ui-components/chart';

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
</div>`}]}static{this.ɵfac=function(a){return new(a||t)}}static{this.ɵcmp=jE({type:t,selectors:[[`showcase-chart`]],decls:16,vars:7,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`flex`,`gap-2`,`mb-4`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`_shk-bg-primary`,`text-white`,`_shk-bg-surface-100`,`_shk-text-surface-600`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`click`],[1,`h-80`],[3,`type`,`data`,`options`],[1,`h-80`,`animate-pulse`,`rounded-xl`,`_shk-bg-surface-100`]],template:function(a,n){a&1&&(Ci(0,`div`,0)(1,`div`)(2,`h2`,1),RD(3,`Chart`),Hc(),Ci(4,`p`,2),RD(5),KD(6,`transloco`),Hc()(),Ci(7,`showcase-example`,3),KD(8,`transloco`),Ci(9,`div`,4),GI(10,N,2,9,`button`,5,WI),Hc(),Np(12,R,2,3)(13,W,1,0),LI(14,12,J,null,13),FI(0,-1),PI(),Hc()()),a&2&&(lv(5),lh(XD(6,3,`chart.desc`)),lv(2),jp(`title`,XD(8,5,`chart.types`))(`snippets`,n.usage),lv(3),qI(n.types))},dependencies:[ne,Js,Xs],encapsulation:2})}}return t})();export{Q as ChartPage};