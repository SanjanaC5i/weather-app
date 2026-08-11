import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';
import { CapitalizePipe } from '../../../../shared/pipes/capitalize';
import { HighlightDirective } from '../../../../shared/directives/highlight';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CapitalizePipe, HighlightDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  auth = inject(AuthService);
}
