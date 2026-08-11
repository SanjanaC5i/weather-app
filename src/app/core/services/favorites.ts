import { Injectable, signal } from '@angular/core';
import { CityLocation } from '../models/city-location';

/**
 * Keeps a list of "favorite" cities in localStorage so it survives refreshes.
 * Used both by the Weather page (to add/remove) and the Favorites page (to list).
 */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly STORAGE_KEY = 'weather_app_favorites';

  readonly favorites = signal<CityLocation[]>(this.load());

  isFavorite(city: CityLocation): boolean {
    return this.favorites().some(
      (c) => c.name === city.name && c.country === city.country
    );
  }

  add(city: CityLocation): void {
    if (this.isFavorite(city)) return;
    this.update([...this.favorites(), city]);
  }

  remove(city: CityLocation): void {
    this.update(
      this.favorites().filter(
        (c) => !(c.name === city.name && c.country === city.country)
      )
    );
  }

  private update(list: CityLocation[]): void {
    this.favorites.set(list);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
  }

  private load(): CityLocation[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CityLocation[]) : [];
  }
}
