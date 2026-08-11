// Shared shape for a "place" returned by the weather geocoding API.
// Lives in core/ (not features/weather/) because both the weather feature
// and the favorites feature need it.
export interface CityLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}
