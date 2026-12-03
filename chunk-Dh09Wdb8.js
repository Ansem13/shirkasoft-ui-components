import{t as ne}from"./chunk-CplQO-Qx.js";import{$t as Bc,D as Js,Fn as Qo,Gn as VE,Gr as rh,Hr as qc,On as OD,Sr as ew,Ur as qp,Ut as zn,V as Xs,Vr as qI,Zr as uv,bn as Iu,cr as _i,dn as FI,er as XI,jn as PI,kr as jI,mn as GI,ni as xp,qr as sw,si as zI,tn as Bp,un as Eu,vn as Hp,xn as JD,xr as eD,yn as I,yr as dh,z as Ut}from"./main-3R2RYF5N.js";var J=()=>[import(`./chunk-B9z50JxF.js`).then(t=>t.ChartComponent)];function N(t,p){if(t&1){let e=XI();_i(0,`button`,6),qp(`click`,function(){let n=Eu(e).$implicit,j=eD();return Iu(j.selectedType.set(n))}),OD(1),Bc()}if(t&2){let e=p.$implicit,a=eD();rh(`_shk-bg-primary`,a.selectedType()===e)(`text-white`,a.selectedType()===e)(`_shk-bg-surface-100`,a.selectedType()!==e)(`_shk-text-surface-600`,a.selectedType()!==e),uv(),qc(` `,e,` `)}}function R(t,p){if(t&1&&(_i(0,`div`,7),Bp(1,`shk-chart`,8),Bc()),t&2){let e=eD();uv(),Hp(`type`,e.selectedType())(`data`,e.chartData())(`options`,e.chartOptions)}}function W(t,p){t&1&&Bp(0,`div`,9)}var Q=(()=>{class t{constructor(){this.transloco=I(zn),this.translations=Ut(this.transloco.selectTranslation(),{initialValue:{}}),this.selectedType=Qo(`bar`),this.types=[`bar`,`line`,`pie`,`doughnut`,`polarArea`],this.chartOptions={responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:`bottom`}}},this.chartData=sw(()=>{this.translations();let e=this.transloco.translateObject(`chart.labels`);return{labels:[e.Jan,e.Feb,e.Mar,e.Apr,e.May,e.Jun],datasets:[{label:this.transloco.translate(`chart.sales2025`),data:[65,59,80,81,56,95],backgroundColor:[`rgba(16, 185, 129, 0.7)`,`rgba(59, 130, 246, 0.7)`,`rgba(245, 158, 11, 0.7)`,`rgba(239, 68, 68, 0.7)`,`rgba(139, 92, 246, 0.7)`,`rgba(236, 72, 153, 0.7)`],borderColor:[`#10b981`,`#3b82f6`,`#f59e0b`,`#ef4444`,`#8b5cf6`,`#ec4899`],borderWidth:2},{label:this.transloco.translate(`chart.sales2024`),data:[45,72,60,55,78,62],backgroundColor:`rgba(16, 185, 129, 0.3)`,borderColor:`#059669`,borderWidth:2,borderDash:[5,5]}]}}),this.usage=[{file:`app.component.ts`,code:`import { ChartComponent } from 'shirkasoft-ui-components/chart';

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
</div>`}]}static{this.ɵfac=function(a){return new(a||t)}}static{this.ɵcmp=VE({type:t,selectors:[[`showcase-chart`]],decls:16,vars:7,consts:[[1,`w-full`,`space-y-6`],[1,`text-xl`,`font-bold`,`_shk-text-surface-800`],[1,`text-sm`,`_shk-text-surface-400`,`mt-1`],[3,`title`,`snippets`],[1,`flex`,`gap-2`,`mb-4`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`_shk-bg-primary`,`text-white`,`_shk-bg-surface-100`,`_shk-text-surface-600`],[1,`px-3`,`py-1.5`,`text-xs`,`font-medium`,`rounded-lg`,`transition-colors`,3,`click`],[1,`h-80`],[3,`type`,`data`,`options`],[1,`h-80`,`animate-pulse`,`rounded-xl`,`_shk-bg-surface-100`]],template:function(a,n){a&1&&(_i(0,`div`,0)(1,`div`)(2,`h2`,1),OD(3,`Chart`),Bc(),_i(4,`p`,2),OD(5),JD(6,`transloco`),Bc()(),_i(7,`showcase-example`,3),JD(8,`transloco`),_i(9,`div`,4),qI(10,N,2,9,`button`,5,GI),Bc(),xp(12,R,2,3)(13,W,1,0),PI(14,12,J,null,13),jI(0,-1),FI(),Bc()()),a&2&&(uv(5),dh(ew(6,3,`chart.desc`)),uv(2),Hp(`title`,ew(8,5,`chart.types`))(`snippets`,n.usage),uv(3),zI(n.types))},dependencies:[ne,Js,Xs],encapsulation:2})}}return t})();export{Q as ChartPage};