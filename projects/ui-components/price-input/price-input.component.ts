import { Component, model, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Numeric input tailored for currency values with a optional percentage mode.
 * Uses two-way bindable models: `value` and `isPercentage`.
 */
@Component({
  selector: 'shk-price-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './price-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceInputComponent {
  /** Numeric value, bindable with [(value)]. */
  value = model.required<number>();
  /** Whether the input works as a percentage, bindable with [(isPercentage)]. */
  isPercentage = model<boolean>(false);
  /** Label displayed above the field. */
  label = input<string>('');
  /** id attribute applied to the native input. */
  inputId = input<string>('');
  /** Marks the field as required. */
  required = input<boolean>(false);
  /** Disables the input. */
  disabled = input<boolean>(false);
  /** Minimum allowed value. */
  min = input<number>(0);
  /** Maximum allowed value. */
  max = input<number>(Infinity);
  /** Shows the error styling on the field. */
  showError = input<boolean>(false);
  /** Message rendered when the field is in error state. */
  errorMessage = input<string>('');

  /** Toggles between amount and percentage modes (unless disabled). */
  toggleMode(): void {
    if (this.disabled()) return;
    this.isPercentage.update(v => !v);
  }

  /** Parses the user input and updates the bound `value`. */
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value.set(parseFloat(input.value) || 0);
  }
}
