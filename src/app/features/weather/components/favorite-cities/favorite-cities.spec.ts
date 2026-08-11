import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteCities } from './favorite-cities';

describe('FavoriteCities', () => {
  let component: FavoriteCities;
  let fixture: ComponentFixture<FavoriteCities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoriteCities],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoriteCities);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
