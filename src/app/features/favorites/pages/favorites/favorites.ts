import { Component, OnInit, inject, signal } from '@angular/core';
import { FavoritesService } from '../../../../core/services/favorites';
import { WeatherService } from '../../../weather/services/weather';
import { WeatherCard } from '../../../weather/components/weather-card/weather-card';
import { Weather } from '../../../weather/models/weather';
import { CityLocation } from '../../../../core/models/city-location';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [WeatherCard],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites implements OnInit {
  private weatherService = inject(WeatherService);
  favoritesService = inject(FavoritesService);

  // key "name,country" -> that city's current weather (loaded lazily)
  weatherByCity = signal<Record<string, Weather>>({});

  ngOnInit(): void {
    this.favoritesService.favorites().forEach((city) => this.loadWeatherFor(city));
  }

  key(city: CityLocation): string {
    return `${city.name},${city.country}`;
  }

  removeFavorite(city: CityLocation): void {
    this.favoritesService.remove(city);
  }

  private loadWeatherFor(city: CityLocation): void {
    this.weatherService.getWeather(city).subscribe({
      next: ({ current }) => {
        this.weatherByCity.update((map) => ({ ...map, [this.key(city)]: current }));
      },
    });
  }
}
