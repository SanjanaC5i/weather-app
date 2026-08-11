import { Component, Input } from '@angular/core';
import { Weather } from '../../models/weather';
import { weatherCodeToIcon } from '../../models/weather-code.util';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.css',
})
export class WeatherCard {
  @Input({ required: true }) weather!: Weather;

  icon(code: number): string {
    return weatherCodeToIcon(code);
  }
}
