import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ShkConfigService, ShkLabels, formatCurrency, formatNumber } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** How `value` is shown; numbers follow the `numbers.*` config (locale, currency). */
export type StatFormat = 'number' | 'currency' | 'percent' | 'compact' | 'none';

const ARROW_UP: any = [
  ['path', { d: 'm5 12 7-7 7 7' }],
  ['path', { d: 'M12 19V5' }],
];
const ARROW_DOWN: any = [
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'm19 12-7 7-7-7' }],
];

/** Sparkline drawing area (viewBox units). */
const W = 100;
const H = 32;

/**
 * Figure for dashboards: label, formatted value, change against a previous
 * period and an optional sparkline.
 *
 * ```html
 * <shk-stat-card label="Revenue" [value]="48250" format="currency"
 *   [change]="12.4" changeLabel="vs last month" [trend]="[30, 42, 38, 51, 49, 60]" />
 * ```
 *
 * `change` is a percentage: positive is shown green, negative red; set
 * `invertTrend` when going down is good (costs, churn, response time).
 */
@Component({
  selector: 'shk-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    <div class="shk-stat" [attr.aria-busy]="loading() || null">
      <div class="shk-stat-top">
        <p class="shk-stat-label">{{ label() }}</p>
        @if (icon()) {
          <span class="shk-stat-icon" aria-hidden="true"><svg [shkIcon]="iconData()"></svg></span>
        }
      </div>
      @if (loading()) {
        <span class="shk-stat-skeleton shk-stat-skeleton-value"></span>
        <span class="shk-stat-skeleton shk-stat-skeleton-line"></span>
      } @else {
        <p class="shk-stat-value">{{ valueText() }}</p>
        <div class="shk-stat-bottom">
          @if (change() !== null && change() !== undefined) {
            <span [class]="changeClass()">
              @if (direction() !== 0) {
                <svg [shkIcon]="direction() > 0 ? arrowUp : arrowDown" aria-hidden="true"></svg>
              }
              <span aria-hidden="true">{{ changeText() }}</span>
              <span class="shk-stat-sr-only">{{ changeSpoken() }}</span>
            </span>
          }
          @if (changeLabel()) {
            <span class="shk-stat-change-label">{{ changeLabel() }}</span>
          }
        </div>
        @if (sparkline(); as line) {
          <svg
            [class]="sparkClass()"
            [attr.viewBox]="'0 0 ' + width + ' ' + height"
            preserveAspectRatio="none"
            role="img"
            [attr.aria-label]="trendLabel()"
          >
            <path class="shk-stat-spark-area" [attr.d]="line.area" />
            <path class="shk-stat-spark-line" [attr.d]="line.path" vector-effect="non-scaling-stroke" />
          </svg>
        }
      }
      <ng-content />
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-stat {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
        height: 100%;
        box-sizing: border-box;
        padding: 1.125rem 1.25rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.75rem;
        background-color: #ffffff;
      }
      :host-context(.dark) .shk-stat {
        background-color: var(--shk-surface-50);
      }
      .shk-stat-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .shk-stat-label {
        margin: 0;
        font-size: 0.8125rem;
        font-weight: 500;
        color: var(--shk-surface-500);
      }
      .shk-stat-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border-radius: 0.5rem;
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      :host-context(.dark) .shk-stat-icon {
        background-color: var(--shk-surface-100);
        color: var(--shk-primary-400);
      }
      .shk-stat-icon svg {
        width: 1.125rem;
        height: 1.125rem;
      }
      .shk-stat-value {
        margin: 0;
        font-size: 1.625rem;
        font-weight: 700;
        line-height: 1.2;
        letter-spacing: -0.01em;
        color: var(--shk-surface-900);
        font-variant-numeric: tabular-nums;
      }
      .shk-stat-bottom {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.75rem;
      }
      .shk-stat-bottom:empty {
        display: none;
      }
      .shk-stat-change {
        display: inline-flex;
        align-items: center;
        gap: 0.125rem;
        padding: 0.0625rem 0.375rem;
        border-radius: 9999px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .shk-stat-change svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .shk-stat-change-good {
        background-color: var(--shk-success-50);
        color: var(--shk-success-800);
      }
      .shk-stat-change-bad {
        background-color: var(--shk-error-50);
        color: var(--shk-error-800);
      }
      .shk-stat-change-neutral {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-600);
      }
      .shk-stat-change-label {
        color: var(--shk-surface-500);
      }
      .shk-stat-spark {
        width: 100%;
        height: 2.5rem;
        margin-top: 0.25rem;
        overflow: visible;
        --shk-spark: var(--shk-primary-500);
      }
      .shk-stat-spark-good {
        --shk-spark: var(--shk-success-600);
      }
      .shk-stat-spark-bad {
        --shk-spark: var(--shk-error-500);
      }
      .shk-stat-spark-line {
        fill: none;
        stroke: var(--shk-spark);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .shk-stat-spark-area {
        fill: color-mix(in srgb, var(--shk-spark) 14%, transparent);
        stroke: none;
      }
      .shk-stat-skeleton {
        display: block;
        border-radius: 0.375rem;
        background-color: var(--shk-surface-100);
        animation: shk-stat-pulse 1.4s ease-in-out infinite;
      }
      .shk-stat-skeleton-value {
        width: 60%;
        height: 1.75rem;
      }
      .shk-stat-skeleton-line {
        width: 40%;
        height: 0.875rem;
      }
      @keyframes shk-stat-pulse {
        50% {
          opacity: 0.5;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .shk-stat-skeleton {
          animation: none;
        }
      }
      .shk-stat-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
      }
    `,
  ],
})
export class StatCardComponent {
  private readonly config = inject(ShkConfigService);
  private readonly labels = inject(ShkLabels);

  label = input<string>('');
  /** The figure. Strings are shown as they are. */
  value = input<number | string | null | undefined>(null);
  format = input<StatFormat>('number');
  /** Currency code; defaults to the `numbers.currency` config. */
  currency = input<string>('');
  /** Decimal digits; defaults per format (currency's own, 0–2 for numbers). */
  decimals = input<number | null>(null);
  /** Change against the previous period, in percent (12.5 → "+12.5%"). */
  change = input<number | null | undefined>(null);
  /** Text after the change, e.g. "vs last month". */
  changeLabel = input<string>('');
  /** Going down is good (costs, churn): colors are swapped. */
  invertTrend = input<boolean>(false);
  /** Values for the sparkline, oldest first (two or more). */
  trend = input<readonly number[]>([]);
  /** Icon in the corner: registered name or `IconNode`. */
  icon = input<string | any>('');
  /** Shows placeholders while the figure loads. */
  loading = input<boolean>(false);

  protected readonly arrowUp = ARROW_UP;
  protected readonly arrowDown = ARROW_DOWN;
  protected readonly width = W;
  protected readonly height = H;
  protected readonly iconData = computed(() => getIcon(this.icon()));

  private readonly locale = computed(
    () => (this.config.get('numbers.locale')() as string | undefined) || 'en-US',
  );

  protected readonly valueText = computed(() => this.formatValue(this.value()));

  protected readonly direction = computed(() => Math.sign(this.change() ?? 0));

  protected readonly changeTone = computed(() => {
    const d = this.direction();
    if (d === 0) return 'neutral';
    return d > 0 !== this.invertTrend() ? 'good' : 'bad';
  });

  protected readonly changeText = computed(() => {
    const c = this.change() ?? 0;
    const sign = c > 0 ? '+' : c < 0 ? '−' : '';
    return `${sign}${formatNumber(Math.abs(c), this.locale(), 1)}%`;
  });

  protected readonly changeSpoken = computed(() => {
    const c = this.change() ?? 0;
    const value = `${formatNumber(Math.abs(c), this.locale(), 1)}%`;
    if (c > 0) return this.labels.t('statCard.increase', { value });
    if (c < 0) return this.labels.t('statCard.decrease', { value });
    return this.labels.t('statCard.noChange');
  });

  /** Line color: the trend of the series, swapped with `invertTrend`. */
  protected readonly sparkTone = computed(() => {
    const t = this.trend();
    if (t.length < 2 || t[t.length - 1] === t[0]) return 'neutral';
    return t[t.length - 1] > t[0] !== this.invertTrend() ? 'good' : 'bad';
  });

  protected readonly changeClass = computed(() => `shk-stat-change shk-stat-change-${this.changeTone()}`);
  protected readonly sparkClass = computed(() => `shk-stat-spark shk-stat-spark-${this.sparkTone()}`);

  protected readonly sparkline = computed(() => sparklinePath(this.trend()));

  protected readonly trendLabel = computed(() => {
    const t = this.trend();
    if (t.length < 2) return '';
    return this.labels.t('statCard.trend', {
      first: this.formatValue(t[0]),
      last: this.formatValue(t[t.length - 1]),
    });
  });

  private formatValue(v: number | string | null | undefined): string {
    if (v === null || v === undefined || v === '') return '—';
    if (typeof v === 'string' || this.format() === 'none') return String(v);
    const locale = this.locale();
    const decimals = this.decimals();
    switch (this.format()) {
      case 'currency': {
        const currency =
          this.currency() || (this.config.get('numbers.currency')() as string | undefined) || 'USD';
        return formatCurrency(v, currency, locale, decimals);
      }
      case 'percent':
        return `${formatNumber(v, locale, decimals ?? 1, decimals ?? 0)}%`;
      case 'compact':
        try {
          return new Intl.NumberFormat(locale, {
            notation: 'compact',
            maximumFractionDigits: decimals ?? 1,
          }).format(v);
        } catch {
          return formatNumber(v, locale);
        }
      default:
        return formatNumber(v, locale, decimals ?? 2, decimals ?? 0);
    }
  }
}

/** SVG paths (line and filled area) for a series; `null` with fewer than two points. */
export function sparklinePath(values: readonly number[]): { path: string; area: string } | null {
  const points = values.filter((v) => Number.isFinite(v));
  if (points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const pad = 2;
  const coords = points.map((v, i) => {
    const x = (i / (points.length - 1)) * W;
    const y = max === min ? H / 2 : pad + (1 - (v - min) / span) * (H - pad * 2);
    return `${round(x)},${round(y)}`;
  });
  const path = `M${coords.join(' L')}`;
  return { path, area: `${path} L${W},${H} L0,${H} Z` };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
