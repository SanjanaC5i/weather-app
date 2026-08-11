import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';

/**
 * The "app shell" that wraps every protected page: navbar + sidebar + footer,
 * with the routed page rendered inside <router-outlet>.
 * See app.routes.ts — this component is the parent of the protected routes.
 */
@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidebar, Footer],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {}
