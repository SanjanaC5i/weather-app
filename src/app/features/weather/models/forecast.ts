export interface ForecastDay {
  date: string; // ISO date string, e.g. "2026-08-08"
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  condition: string;
}
