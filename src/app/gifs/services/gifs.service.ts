import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interfaces';
import { GifMapper } from '../mappers/gif.mapper';
import { map, Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class GifsService {

    private http = inject(HttpClient);
    // Error de la petición de busqueda.
    searchError = signal<string | null>(null);

    // HISTORIAL BUSQUEDA 
    searchHistory = signal<Record<string, Gif[]>>({});
    searchHistoryKey = computed(() => Object.keys(this.searchHistory()));

    // Guardar informcion en el localstorage 
    private readonly HISTORY_KEY = 'gifs-search-history';

    constructor() {
        this.loadGifLocalStorage();
    }

    // Trending: el servicio hace subscribe y entrega los datos al callback.
    loadTrendingGifs(onData: (gifs: Gif[]) => void) {
        return this.http.get<GiphyResponse>(`${environment.giphyUrl}/stickers/trending`, {
            params: {
                api_key: environment.giphyApiKey,
                limit: 20
            }
        }).subscribe((resp) => {
            // console.log(resp)
            // El mapper deja en Gif
            const gifs = GifMapper.mapGiphyItemToGifArray(resp.data);
            onData(gifs);
            console.log(gifs);
        });
    }

    // Buscar Gifs.
    searchgGifs(query: string): Observable<Gif[]> {

        this.searchError.set(null);

        return this.http.get<GiphyResponse>(`${environment.giphyUrl}/stickers/search`,
            {
                params: {
                    api_key: environment.giphyApiKey,
                    q: query,
                    limit: 20
                }
            }
        )
            .pipe(
                map(({ data }) => data),
                map((items) => GifMapper.mapGiphyItemToGifArray(items)),

                // MANEJAR HISTORIAL
                tap((items) => {
                    this.searchHistory.update((history) => ({
                        ...history,
                        [query.toLowerCase().trim()]: items,
                    }));
                    this.saveGifgLocalstorage();
                })
            )


        // .subscribe({
        //     next: (resp) => {
        //         const gifs = GifMapper.mapGiphyItemToGifArray(resp.data);
        //         return gifs;
        //         console.log(gifs);
        //     },
        //     error: (error) => {
        //         console.error(error);
        //         this.searchError.set('Error del servidor. Intenta de nuevo.');
        //     }
        // });
    }

    // Obtener informacion de busqueda 
    getHistoryGifs(query: string): Gif[] {
        return this.searchHistory()[query] ?? [];
    }


    // Local Stoareg 
    saveGifgLocalstorage() {

        localStorage.setItem(
            this.HISTORY_KEY,
            JSON.stringify(this.searchHistory())
        );
    }
    // Recuperar historial
    loadGifLocalStorage() {
        const history = localStorage.getItem(this.HISTORY_KEY);

        if (history) {
            try {
                this.searchHistory.set(JSON.parse(history));
            } catch {
                localStorage.removeItem(this.HISTORY_KEY);
            }
        }
    }


}
