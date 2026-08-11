import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-temperature',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css',
})
export class Temperature {
  // Holds whatever the user types in the input box (bound via ngModel)
  celsius = signal<number | null>(null);

  // Automatically recalculates whenever `celsius` changes
  fahrenheit = computed(() => {
    const c = this.celsius();
    if (c === null || c === undefined || isNaN(c)) {
      return null;
    }
    return (c * 9) / 5 + 32;
  });

  reset(): void {
    this.celsius.set(null);
  }
}