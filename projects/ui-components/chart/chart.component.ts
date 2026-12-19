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
  booleanAttribute,
} from '@angular/core';
import { Chart, registerables } from 'chart.js';

import {
  cloneChartConfig,
  mergeChartOptions,
  readThemeColors,
  themeChartData,
  themeChartOptions,
} from './chart.utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Chart.js wrapper that renders line, bar, pie, doughnut or polarArea charts
 * and updates them reactively as the inputs change.
 *
 * Text, grid, tooltip and the series without their own colors follow the
 * active `--shk-*` theme and dark mode, and repaint when they change. Anything
 * set in `options` or in a dataset wins over those defaults. Option callbacks
 * (e.g. `scales.y.ticks.callback` to format "$") are kept.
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
  /** Chart.js options object. Functions (callbacks) are kept as they are. */
  options = input<any>({});
  /** Applies the theme colors to text, grid, tooltip and uncolored series. */
  themed = input(true, { transform: booleanAttribute });

  /** Reference to the inner canvas element. */
  private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  /** Live Chart.js instance. */
  private chartInstance: Chart | null = null;
  /** Whether the view has been initialized yet. */
  private initialized = false;
  /** Watches <html> for theme / dark mode changes. */
  private themeObserver: MutationObserver | null = null;
  /** Theme colors of the last paint, to skip repaints when they didn't change. */
  private lastColors = '';

  constructor() {
    if (!ChartComponent.registered) {
      Chart.register(...registerables);
      ChartComponent.registered = true;
    }

    effect(() => {
      const t = this.type();
      const d = this.data();
      const o = this.options();
      this.themed();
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
    this.watchTheme();
  }

  /** Destroys the Chart.js instance. */
  ngOnDestroy(): void {
    this.themeObserver?.disconnect();
    this.themeObserver = null;
    this.chartInstance?.destroy();
  }

  /**
   * Repaints when <html> changes class, style or attributes: the dark class,
   * the `data-shk-theme` pack or `--shk-*` variables set inline.
   */
  private watchTheme(): void {
    if (typeof MutationObserver === 'undefined') return;
    this.themeObserver = new MutationObserver(() => {
      if (!this.themed() || !this.chartInstance) return;
      // Any attribute of <html> can change (lang, scroll classes…): repaint
      // only when the theme colors are really different.
      if (JSON.stringify(readThemeColors()) === this.lastColors) return;
      this.updateChart(this.type(), this.data(), this.options());
    });
    this.themeObserver.observe(document.documentElement, { attributes: true });
  }

  /** Data and options as Chart.js gets them: copies, with the theme defaults. */
  private resolve(type: string, data: any, options: any): { data: any; options: any } {
    if (!this.themed()) {
      return { data: cloneChartConfig(data), options: cloneChartConfig(options ?? {}) };
    }
    const colors = readThemeColors();
    this.lastColors = JSON.stringify(colors);
    return {
      data: themeChartData(type, data, colors),
      options: mergeChartOptions(themeChartOptions(type, colors), options ?? {}),
    };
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
    const { data, options } = this.resolve(this.type(), this.data(), this.options());
    this.chartInstance = new Chart(ctx, { type: this.type(), data, options });
    this.chartInstance.resize();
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

    const resolved = this.resolve(type, data, options);
    this.chartInstance.data = resolved.data;
    this.chartInstance.options = resolved.options;
    this.chartInstance.update();
  }
}
