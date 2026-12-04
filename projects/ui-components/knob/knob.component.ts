import {
  Component,
  computed,
  forwardRef,
  input,
  model,
  output,
  signal,
  viewChild,
  ElementRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import type { FormValueControl } from '@angular/forms/signals';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * SVG radial knob with drag and keyboard support.
 *
 * Implements `ControlValueAccessor` (reactive/template-driven forms) and the
 * Angular Signal Forms `FormValueControl<number>` contract through its
 * `value` model, so it also works with `[formField]`.
 */
@Component({
  selector: 'shk-knob',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="shk-knob"
      [class.shk-knob-disabled]="effectiveDisabled()"
      [style]="{ width: size() + 'px', height: size() + 'px' }"
    >
      <svg
        #knobSvg
        class="shk-knob-svg"
        [attr.width]="size()"
        [attr.height]="size()"
        [attr.viewBox]="'0 0 ' + size() + ' ' + size()"
        role="slider"
        tabindex="0"
        [attr.aria-label]="ariaLabel() || 'Valor'"
        [attr.aria-valuemin]="effectiveMin()"
        [attr.aria-valuemax]="effectiveMax()"
        [attr.aria-valuenow]="value()"
        [class.shk-knob-svg-focusable]="!effectiveDisabled()"
        (pointerdown)="onPointerDown($event)"
        (blur)="onBlur()"
        (pointermove)="onPointerMove($event)"
        (pointerup)="onPointerUp($event)"
        (pointercancel)="onPointerUp($event)"
        (keydown.arrowup)="updateByKey(step())"
        (keydown.arrowright)="updateByKey(step())"
        (keydown.arrowdown)="updateByKey(-step())"
        (keydown.arrowleft)="updateByKey(-step())"
      >
        <path
          [attr.d]="rangeArc()"
          fill="none"
          [style.stroke]="rangeColor()"
          [attr.stroke-width]="strokeWidth()"
          stroke-linecap="round"
        ></path>
        <path
          [attr.d]="valueArc()"
          fill="none"
          [style.stroke]="valueColor()"
          [attr.stroke-width]="strokeWidth()"
          stroke-linecap="round"
        ></path>
      </svg>
      @if (showValue()) {
        <div class="shk-knob-label">{{ value() }}</div>
      }
    </div>
  `,
  styles: [
    `
      .shk-knob {
        position: relative;
        display: inline-block;
      }
      .shk-knob-svg {
        display: block;
        touch-action: none;
      }
      .shk-knob-svg-focusable {
        cursor: pointer;
        outline: none;
      }
      .shk-knob-svg-focusable:focus-visible {
        border-radius: 9999px;
        outline: 2px solid var(--shk-primary-400);
        outline-offset: 2px;
      }
      .shk-knob-disabled {
        opacity: 0.55;
      }
      .shk-knob-disabled .shk-knob-svg {
        cursor: not-allowed;
      }
      .shk-knob-label {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 1.125rem;
        font-weight: 600;
        color: var(--shk-surface-800);
        pointer-events: none;
        user-select: none;
      }
    `,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KnobComponent),
      multi: true,
    },
  ],
})
export class KnobComponent implements ControlValueAccessor, FormValueControl<number> {
  /** Current value. Two-way bindable with [(value)]. */
  value = model<number>(0);
  /**
   * Minimum value. Optional so the component satisfies the Signal Forms
   * `FormUiControl` contract (`min` accepts `undefined`); defaults to 0.
   */
  min = input<number | undefined>(0);
  /**
   * Maximum value. Optional so the component satisfies the Signal Forms
   * `FormUiControl` contract (`max` accepts `undefined`); defaults to 100.
   */
  max = input<number | undefined>(100);
  /** Increment used by arrows and pointer drag rounding. */
  step = input<number>(1);
  /** Diameter of the knob in px. */
  size = input<number>(100);
  /** Thickness of the arc stroke. */
  strokeWidth = input<number>(14);
  /** Color of the filled arc. */
  valueColor = input<string>('var(--shk-primary-600)');
  /** Color of the track arc. */
  rangeColor = input<string>('var(--shk-surface-200)');
  /** Whether the current value is shown in the center. */
  showValue = input<boolean>(true);
  /** Disables user interaction. */
  disabled = input<boolean>(false);
  /** Blocks editing but keeps the control styled as enabled. */
  readonly = input<boolean>(false);
  /** Accessible label. */
  ariaLabel = input<string>('');

  /** Emitted when the knob value changes. */
  change = output<number>();
  /** Emitted when the user releases the pointer. */
  end = output<number>();
  /** Emitted on blur so Signal Forms can mark the field as touched. */
  touch = output<void>();

  protected knobSvg = viewChild<ElementRef<SVGElement>>('knobSvg');

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};
  private dragging = false;
  private formDisabled = signal(false);

  /** Effective disabled state combining the `disabled` input and the form binding. */
  protected effectiveDisabled = computed(() => this.disabled() || this.formDisabled());
  /** Minimum value with the `0` fallback applied. */
  protected effectiveMin = computed(() => this.min() ?? 0);
  /** Maximum value with the `100` fallback applied. */
  protected effectiveMax = computed(() => this.max() ?? 100);

  protected r = computed(() => (this.size() - this.strokeWidth()) / 2);
  protected center = computed(() => this.size() / 2);
  protected fraction = computed(() => {
    const range = this.effectiveMax() - this.effectiveMin();
    if (range <= 0) return 0;
    return Math.max(0, Math.min(1, (this.value() - this.effectiveMin()) / range));
  });
  protected rangeArc = computed(() => this.getArcPath(135, 405));
  protected valueArc = computed(() => this.getArcPath(135, 135 + 270 * this.fraction()));

  writeValue(value: any): void {
    // `0` is a valid value (e.g. when min < 0); only non-numbers fall back to min.
    const numeric = value === null || value === undefined || value === '' ? NaN : Number(value);
    this.value.set(this.clamp(Number.isFinite(numeric) ? numeric : this.effectiveMin()));
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  /** Marks the control as touched when focus leaves the knob. */
  onBlur(): void {
    this.onTouched();
    this.touch.emit();
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  onPointerDown(event: PointerEvent): void {
    if (this.effectiveDisabled() || this.readonly()) return;
    this.dragging = true;
    this.knobSvg()?.nativeElement.setPointerCapture(event.pointerId);
    this.applyEvent(event);
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.dragging) return;
    this.applyEvent(event);
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.dragging) return;
    this.dragging = false;
    try {
      this.knobSvg()?.nativeElement.releasePointerCapture(event.pointerId);
    } catch {
      /* noop */
    }
    this.change.emit(this.value());
    this.end.emit(this.value());
  }

  updateByKey(step: number): void {
    if (this.effectiveDisabled() || this.readonly()) return;
    this.setValue(this.value() + step);
    this.onTouched();
  }

  private applyEvent(event: PointerEvent): void {
    const svg = this.knobSvg()?.nativeElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(event.clientY - cy, event.clientX - cx);
    const deg = ((angle * 180) / Math.PI + 360) % 360;
    let t = deg - 135;
    if (t < 0) t += 360;
    let fraction: number;
    if (t > 270) {
      fraction = 360 - t < t - 270 ? 0 : 1;
    } else {
      fraction = t / 270;
    }
    const raw = this.effectiveMin() + fraction * (this.effectiveMax() - this.effectiveMin());
    this.setValue(raw);
    this.onTouched();
  }

  private setValue(raw: number): void {
    const rounded = Math.round(raw / this.step()) * this.step();
    const clamped = this.clamp(rounded);
    this.value.set(clamped);
    this.onChange(clamped);
  }

  private clamp(value: number): number {
    return Math.max(this.effectiveMin(), Math.min(this.effectiveMax(), value));
  }

  private getArcPath(startDeg: number, endDeg: number): string {
    const cx = this.center();
    const cy = this.center();
    const r = this.r();
    const start = this.anglePoint(cx, cy, r, startDeg);
    const end = this.anglePoint(cx, cy, r, endDeg);
    const largeArc = endDeg - startDeg > 180 ? '1' : '0';
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }

  private anglePoint(
    cx: number,
    cy: number,
    r: number,
    angleDeg: number,
  ): { x: number; y: number } {
    const rad = (Math.PI * angleDeg) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  }
}
