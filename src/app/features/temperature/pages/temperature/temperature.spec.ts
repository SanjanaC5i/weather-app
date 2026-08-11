import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should convert 0°C to 32°F', () => {
    component.celsius.set(0);
    expect(component.fahrenheit()).toBe(32);
  });

  it('should convert 100°C to 212°F', () => {
    component.celsius.set(100);
    expect(component.fahrenheit()).toBe(212);
  });

  it('should return null when celsius is null', () => {
    component.celsius.set(null);
    expect(component.fahrenheit()).toBeNull();
  });
});