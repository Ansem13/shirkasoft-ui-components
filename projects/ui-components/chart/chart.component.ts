import {
  Component,
  ChangeDetectionStrategy,
  input,
  viewChild,
  ElementRef,
  effect,
  untracked,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { Chart, registerables } from 'chart.js';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Chart.js wrapper that renders line, bar, pie, doughnut or polarArea charts
 * and updates them reactively as the inputs change.
 */
@Component({
  selector: 'shk-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-chart {
        position: relative;
        height: 100%;
        width: 100%;
      }
    `,
  ],
  template: `
    <div class="shk-chart">
      <canvas #canvas></canvas>
    </div>
  `,
})
export class ChartComponent implements AfterViewInit, OnDestroy {
  /** Guarantees Chart.js plugins are only registered once. */
  private static registered = false;

  /** Type of chart to render. */
  type = input<'line' | 'bar' | 'pie' | 'doughnut' | 'polarArea'>('bar');
  /** Chart.js datasets payload. */
  data = input<any>({ datasets: [] });
  /** Chart.js options object. */
  options = input<any>({});

  /** Reference to the inner canvas element. */
  private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  /** Live Chart.js instance. */
  private chartInstance: Chart | null = null;
  /** Whether the view has been initialized yet. */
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

  /** Creates the initial chart once the canvas is available. */
  ngAfterViewInit(): void {
    this.initialized = true;
    this.initChart();
  }

  /** Destroys the Chart.js instance. */
  ngOnDestroy(): void {
    this.chartInstance?.destroy();
  }

  /** Clears the canvas by reassigning its width. */
  private resetCanvas(): void {
    const canvas = this.canvasRef().nativeElement;
    canvas.width = canvas.width;
  }

  /** Creates a new Chart.js instance on the canvas. */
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

  /** Deep clones a value to detach it from Angular's reactive objects. */
  private deepClone<T>(value: T): T {
    try {
      if (typeof structuredClone === 'function') return structuredClone(value);
    } catch {}
    return JSON.parse(JSON.stringify(value));
  }

  /** Applies the new data/options, rebuilding the chart when the type changes. */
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
