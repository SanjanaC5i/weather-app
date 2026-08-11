import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CityLocation } from '../../../../core/models/city-location';

@Component({
  selector: 'app-favorite-cities',
  standalone: true,
  templateUrl: './favorite-cities.html',
  styleUrl: './favorite-cities.css',
})
export class FavoriteCities {
  @Input() cities: CityLocation[] = [];

  @Output() select = new EventEmitter<CityLocation>();
  @Output() remove = new EventEmitter<CityLocation>();
}
