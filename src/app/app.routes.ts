import { Routes } from '@angular/router';
import { Temperature } from './features/temperature/pages/temperature/temperature';
import { Login } from './features/login/pages/login/login';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { Weather } from './features/weather/pages/weather/weather';
import { Favorites } from './features/favorites/pages/favorites/favorites';
import { Profile } from './features/profile/pages/profile/profile';
import { Shell } from './layout/shell/shell';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    component: Login,
  },

  // Everything below is "protected": the guard redirects to /login if you're
  // not signed in, and Shell renders the navbar/sidebar/footer around the page.
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'weather', component: Weather },
      { path: 'favorites', component: Favorites },
      { path: 'profile', component: Profile },
      { path: 'temperature', component: Temperature },
    ],
  },

  {
    path: '**',
    redirectTo: 'login',
  },
];
