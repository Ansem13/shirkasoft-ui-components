import{a as B}from"./chunk-VYZMN4VW.js";import{q as F,r as V,s as O,t as I}from"./chunk-CIEGOSER.js";import{$ as b,Ab as s,Ca as o,Lb as S,Ob as l,Pb as E,Qb as M,Sa as x,V as u,Za as _,_ as f,db as y,dc as m,eb as C,ec as h,fb as v,kc as A,la as g,lb as T,mb as k,nb as D,ob as c,pb as i,qb as r,rb as d,wb as w,yb as P}from"./chunk-7FXT3IGJ.js";var J=()=>[import("./chunk-GKJGG24R.js").then(t=>t.ChartComponent)];function N(t,p){if(t&1){let e=w();i(0,"button",6),P("click",function(){let n=f(e).$implicit,j=s();return b(j.selectedType.set(n))}),l(1),r()}if(t&2){let e=p.$implicit,a=s();S("_shk-bg-primary",a.selectedType()===e)("text-white",a.selectedType()===e)("_shk-bg-surface-100",a.selectedType()!==e)("_shk-text-surface-600",a.selectedType()!==e),o(),M(" ",e," ")}}function R(t,p){if(t&1&&(i(0,"div",7),d(1,"shk-chart",8),r()),t&2){let e=s();o(),c("type",e.selectedType())("data",e.chartData())("options",e.chartOptions)}}function W(t,p){t&1&&d(0,"div",9)}var Q=(()=>{class t{constructor(){this.transloco=u(V),this.translations=F(this.transloco.selectTranslation(),{initialValue:{}}),this.selectedType=g("bar"),this.types=["bar","line","pie","doughnut","polarArea"],this.chartOptions={responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom"}}},this.chartData=A(()=>{this.translations();let e=this.transloco.translateObject("chart.labels");return{labels:[e.Jan,e.Feb,e.Mar,e.Apr,e.May,e.Jun],datasets:[{label:this.transloco.translate("chart.sales2025"),data:[65,59,80,81,56,95],backgroundColor:["rgba(16, 185, 129, 0.7)","rgba(59, 130, 246, 0.7)","rgba(245, 158, 11, 0.7)","rgba(239, 68, 68, 0.7)","rgba(139, 92, 246, 0.7)","rgba(236, 72, 153, 0.7)"],borderColor:["#10b981","#3b82f6","#f59e0b","#ef4444","#8b5cf6","#ec4899"],borderWidth:2},{label:this.transloco.translate("chart.sales2024"),data:[45,72,60,55,78,62],backgroundColor:"rgba(16, 185, 129, 0.3)",borderColor:"#059669",borderWidth:2,borderDash:[5,5]}]}}),this.usage=[{file:"app.component.ts",code:`import { ChartComponent } from 'shirkasoft-ui-components/chart';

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
}`},{file:"app.component.html",code:`<div class="h-80">
  <shk-chart [type]="selectedType" [data]="data" [options]="options" />
</div>`}]}static{this.\u0275fac=function(a){return new(a||t)}}static{this.\u0275cmp=x({type:t,selectors:[["showcase-chart"]],decls:16,vars:7,consts:[[1,"w-full","space-y-6"],[1,"text-xl","font-bold","_shk-text-surface-800"],[1,"text-sm","_shk-text-surface-400","mt-1"],[3,"title","snippets"],[1,"flex","gap-2","mb-4"],[1,"px-3","py-1.5","text-xs","font-medium","rounded-lg","transition-colors",3,"_shk-bg-primary","text-white","_shk-bg-surface-100","_shk-text-surface-600"],[1,"px-3","py-1.5","text-xs","font-medium","rounded-lg","transition-colors",3,"click"],[1,"h-80"],[3,"type","data","options"],[1,"h-80","animate-pulse","rounded-xl","_shk-bg-surface-100"]],template:function(a,n){a&1&&(i(0,"div",0)(1,"div")(2,"h2",1),l(3,"Chart"),r(),i(4,"p",2),l(5),m(6,"transloco"),r()(),i(7,"showcase-example",3),m(8,"transloco"),i(9,"div",4),k(10,N,2,9,"button",5,T),r(),_(12,R,2,3)(13,W,1,0),y(14,12,J,null,13),v(0,-1),C(),r()()),a&2&&(o(5),E(h(6,3,"chart.desc")),o(2),c("title",h(8,5,"chart.types"))("snippets",n.usage),o(3),D(n.types))},dependencies:[B,I,O],encapsulation:2})}}return t})();export{Q as ChartPage};
