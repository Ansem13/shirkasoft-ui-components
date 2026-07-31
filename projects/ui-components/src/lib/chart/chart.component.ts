import {
  Component,
  input,
  viewChild,
  ElementRef,
  effect,
  untracked,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { Chart, registerables } from 'chart.js';

@Component({
  selector: 'shk-chart',
  standalone: true,
  template: `
    <div class="relative h-full w-full">
      <canvas #canvas></canvas>
    </div>
  `,
})
export class ChartComponent implements AfterViewInit, OnDestroy {
  private static registered = false;

  type = input<'line' | 'bar' | 'pie' | 'doughnut' | 'polarArea'>('bar');
  data = input<any>({ datasets: [] });
  options = input<any>({});

  private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private chartInstance: Chart | null = null;
  private initialized = false;

  constructor() {
    if (!ChartComponent.registered) {
      Chart.register(...registerables);
      ChartComponent.registered = true;
    }

    effect(() => {
      const t = this.type();
      const d = this.data();
      const o = this.options();
      untracked(() => {
        if (!this.initialized) return;
        this.updateChart(t, d, o);
      });
    });
  }

  ngAfterViewInit(): void {
    this.initialized = true;
    this.initChart();
  }

  ngOnDestroy(): void {
    this.chartInstance?.destroy();
  }

  private resetCanvas(): void {
    const canvas = this.canvasRef().nativeElement;
    canvas.width = canvas.width;
  }

  private initChart(): void {
    this.resetCanvas();
    const canvas = this.canvasRef().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    this.chartInstance = new Chart(ctx, {
      type: this.type(),
      data: this.deepClone(this.data()),
      options: this.deepClone(this.options()),
    });
    this.chartInstance.resize();
  }

  private deepClone<T>(value: T): T {
    try {
      if (typeof structuredClone === 'function') return structuredClone(value);
    } catch {}
    return JSON.parse(JSON.stringify(value));
  }

  private updateChart(type: string, data: any, options: any): void {
    if (!this.chartInstance) {
      this.initChart();
      return;
    }

    const config = this.chartInstance.config as any;
    if (type !== config.type) {
      this.chartInstance.stop();
      this.chartInstance.destroy();
      this.chartInstance = null;
      this.resetCanvas();
      this.initChart();
      return;
    }

    this.chartInstance.data = data;
    this.chartInstance.options = options;
    this.chartInstance.update();
  }
}
