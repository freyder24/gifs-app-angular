import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { GifListItem } from '../../components/gif-list-item/gif-list-item';
import { Gif } from '../../interfaces/gif.interfaces';
import { GifsService } from '../../services/gifs.service';

@Component({
  imports: [FormsModule, GifListItem],
  selector: 'app-search-page',
  styles: ``,
  templateUrl: './search-page.html',
})
export class SearchPage {

  gifsService = inject(GifsService);

  // Estado de la busqueda
  searchValue = signal('');
  gifsResult = signal<Gif[]>([]);
  searchLoading = signal(false);
  hasSearched = signal(false);

  onSearch() {
    const query = this.searchValue().trim();

    // Evitar busquedas vacias
    if (!query) return;

    this.hasSearched.set(true);
    this.searchLoading.set(true);
    this.gifsResult.set([]);

    this.gifsService.searchgGifs(query)
      .pipe(finalize(() => this.searchLoading.set(false)))
      .subscribe({
        next: (resp) => {
          this.gifsResult.set(resp);
        },
        error: (error) => {
          console.error('Error al buscar GIFs:', error);

          this.gifsService.searchError.set(
            'Error del servidor. Intenta nuevamente.'
          );
        }
      });
  }
}