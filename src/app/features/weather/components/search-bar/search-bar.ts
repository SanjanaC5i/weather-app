import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  query = '';

  @Output() search = new EventEmitter<string>();

  onSubmit(): void {
    const value = this.query.trim();
    if (!value) return;
    this.search.emit(value);
    this.query = '';
  }
}
