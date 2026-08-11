import { Component, Input } from '@angular/core';
import { Weather } from '../../models/weather';

@Component({
  selector: 'app-weather-highlights',
  standalone: true,
  templateUrl: './weather-highlights.html',
  styleUrl: './weather-highlights.css',
})
export class WeatherHighlights {
  @Input({ required: true }) weather!: Weather;
}
