import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CityLocation } from '../../../core/models/city-location';
import { Weather } from '../models/weather';
import { ForecastDay } from '../models/forecast';
import { weatherCodeToText } from '../models/weather-code.util';

// Open-Meteo is a free weather API that needs NO API key — great for learning.
// Docs: https://open-meteo.com/en/docs
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

interface GeocodingResult {
  results?: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }[];
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  /** Turn a typed city name into matching locations (name/country/coords). */
  searchCity(name: string): Observable<CityLocation[]> {
    const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=5`;
    return this.http.get<GeocodingResult>(url).pipe(
      map((res) =>
        (res.results ?? []).map((r) => ({
          name: r.name,
          country: r.country,
          latitude: r.latitude,
          longitude: r.longitude,
        }))
      )
    );
  }

  /** Fetch current weather + 5-day forecast for a specific location. */
  getWeather(
    location: CityLocation
  ): Observable<{ current: Weather; forecast: ForecastDay[] }> {
    const url =
      `${FORECAST_URL}?latitude=${location.latitude}&longitude=${location.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;

    return this.http.get<ForecastResponse>(url).pipe(
      map((res) => {
        const current: Weather = {
          cityName: location.name,
          country: location.country,
          temperature: Math.round(res.current.temperature_2m),
          feelsLike: Math.round(res.current.apparent_temperature),
          humidity: res.current.relative_humidity_2m,
          windSpeed: Math.round(res.current.wind_speed_10m),
          weatherCode: res.current.weather_code,
          condition: weatherCodeToText(res.current.weather_code),
        };

        const forecast: ForecastDay[] = res.daily.time.map((date, i) => ({
          date,
          maxTemp: Math.round(res.daily.temperature_2m_max[i]),
          minTemp: Math.round(res.daily.temperature_2m_min[i]),
          weatherCode: res.daily.weather_code[i],
          condition: weatherCodeToText(res.daily.weather_code[i]),
        }));

        return { current, forecast };
      })
    );
  }
}
