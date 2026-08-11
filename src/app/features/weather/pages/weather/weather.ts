import { Component, computed, inject, signal } from '@angular/core';
import { SearchBar } from '../../components/search-bar/search-bar';
import { WeatherCard } from '../../components/weather-card/weather-card';
import { ForecastCard } from '../../components/forecast-card/forecast-card';
import { WeatherHighlights } from '../../components/weather-highlights/weather-highlights';
import { FavoriteCities } from '../../components/favorite-cities/favorite-cities';
import { LoadingSpinner } from '../../../../shared/components/loading-spinner/loading-spinner';
import { WeatherService } from '../../services/weather';
import { FavoritesService } from '../../../../core/services/favorites';
import { Weather as WeatherModel } from '../../models/weather';
import { ForecastDay } from '../../models/forecast';
import { CityLocation } from '../../../../core/models/city-location';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    SearchBar,
    WeatherCard,
    ForecastCard,
    WeatherHighlights,
    FavoriteCities,
    LoadingSpinner,
  ],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {
  private weatherService = inject(WeatherService);
  favoritesService = inject(FavoritesService);

  currentWeather = signal<WeatherModel | null>(null);
  forecast = signal<ForecastDay[]>([]);
  currentLocation = signal<CityLocation | null>(null);
  loading = signal(false);
  error = signal('');

  isFavorite = computed(() => {
    const loc = this.currentLocation();
    return loc ? this.favoritesService.isFavorite(loc) : false;
  });

  onSearch(city: string): void {
    this.loading.set(true);
    this.error.set('');

    this.weatherService.searchCity(city).subscribe({
      next: (results) => {
        if (!results.length) {
          this.error.set(`No results for "${city}".`);
          this.loading.set(false);
          return;
        }
        this.loadWeather(results[0]);
      },
      error: () => {
        this.error.set('Could not search for that city.');
        this.loading.set(false);
      },
    });
  }

  loadWeather(location: CityLocation): void {
    this.loading.set(true);
    this.error.set('');
    this.currentLocation.set(location);

    this.weatherService.getWeather(location).subscribe({
      next: ({ current, forecast }) => {
        this.currentWeather.set(current);
        this.forecast.set(forecast);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load weather for that city.');
        this.loading.set(false);
      },
    });
  }

  toggleFavorite(): void {
    const loc = this.currentLocation();
    if (!loc) return;
    if (this.isFavorite()) {
      this.favoritesService.remove(loc);
    } else {
      this.favoritesService.add(loc);
    }
  }

  removeFavorite(city: CityLocation): void {
    this.favoritesService.remove(city);
  }
}
