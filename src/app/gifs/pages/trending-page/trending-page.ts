import { Component, inject, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { GifsService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interfaces';

// const imageUrls: string[] = [
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg",
//   "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg"
// ];

@Component({
  imports: [GifList],
  selector: 'app-trending-page',
  styles: ``,
  templateUrl: './trending-page.html',
})
export class TrendingPage {

  gifsService = inject(GifsService);

  // Arreglo propio de la pagina de trending.
  trendingGifs = signal<Gif[]>([]);
  TrendingGifsLoading = signal(true);

  // Referencia: el template sigue usando gifs().
  gifs = this.trendingGifs;

  constructor() {
    this.gifsService.loadTrendingGifs(gifs => {
      this.trendingGifs.set(gifs);
      this.TrendingGifsLoading.set(false);
    });
  }

  // Padre: guarda las urls en un signal
  // images = signal<string[]>(imageUrls);

}

// TrendingPage: padre, guarda las urls
// GifList: hijo, recibe el array por input
// GifItem: hijo, recibe una url por input