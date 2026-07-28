import { Component, model, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'shk-price-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './price-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceInputComponent {
  value = model.required<number>();
  isPercentage = model<boolean>(false);
  label = input<string>('');
  inputId = input<string>('');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  min = input<number>(0);
  max = input<number>(Infinity);
  showError = input<boolean>(false);
  errorMessage = input<string>('');

  toggleMode(): void {
    if (this.disabled()) return;
    this.isPercentage.update(v => !v);
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value.set(parseFloat(input.value) || 0);
  }
}
