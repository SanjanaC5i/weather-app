# Weather App — completed

You'd only uploaded the `src/` folder (no `package.json`/`angular.json`), so this
zip is just an updated `src/` — drop it into your existing Angular project,
overwriting the current `src/`, then run `ng serve` as usual.

## What was empty before

Every `.ts` file except `login.html`/`login.css` was an unmodified Angular CLI
stub (`<p>weather works!</p>`, empty interfaces, an invalid `@Service()`
decorator, etc.) — no routing logic, no HTTP calls, no auth. I built all of
that out.

## What's in here now

- **Auth (mock, no backend)** — `core/services/auth.ts` accepts any
  non-empty email + password (≥4 chars) and stores a fake session in
  `localStorage`. `core/guards/auth-guard.ts` protects the app; login
  redirects to `/dashboard`.
- **Weather data** — `features/weather/services/weather.ts` calls
  [Open-Meteo](https://open-meteo.com), a free API that needs **no API key**:
  one call for city search (geocoding), one for current weather + 5-day
  forecast.
- **Weather page** — search bar → weather card → highlights (feels-like,
  humidity, wind) → forecast → add/remove favorite.
- **Favorites page** — lists your saved cities, each with live weather,
  pulled from `core/services/favorites.ts` (also `localStorage`-backed).
- **Dashboard / Profile** — simple pages reading the signed-in user off
  `AuthService`.
- **Layout shell** — `layout/shell` wraps the protected pages with a
  navbar, sidebar, and footer.
- **Shared examples** — a `CapitalizePipe`, an `appHighlight` hover
  directive, and a `LoadingSpinner` component, used in a couple of places
  so you can see how pipes/directives/shared components plug in.

## Angular concepts this touches, for your learning

- Standalone components, `signal()`/`computed()` for state
- Reactive Forms (`login.ts`) vs template-driven `ngModel` (`search-bar.ts`) — both, so you can compare
- `HttpClient`, `inject()`, RxJS `map`
- Functional route guards & interceptors
- `@if`/`@for` control-flow syntax, `@Input`/`@Output`, pipes, directives
- Parent → child data flow (weather page composing 5 child components)

## Try extending it

- Add a geolocation button ("use my current location") via `navigator.geolocation`
- Add unit-switching (°C/°F) as a small settings service
- Replace the mock `AuthService` with a real backend call
