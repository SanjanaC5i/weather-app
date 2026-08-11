import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ForecastDay } from '../../models/forecast';
import { weatherCodeToIcon } from '../../models/weather-code.util';

@Component({
  selector: 'app-forecast-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './forecast-card.html',
  styleUrl: './forecast-card.css',
})
export class ForecastCard {
  @Input() days: ForecastDay[] = [];

  icon(code: number): string {
    return weatherCodeToIcon(code);
  }
}
