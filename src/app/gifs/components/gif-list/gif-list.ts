import { Component, inject, input } from '@angular/core';
import { GifListItem } from '../gif-list-item/gif-list-item';
import { Gif } from '../../interfaces/gif.interfaces';
import { GifsService } from '../../services/gifs.service';

@Component({
  imports: [GifListItem],
  selector: 'app-gif-list',
  styles: ``,
  templateUrl: './gif-list.html',
})
export class GifList {

  // Hijo: recibe el array del padre
  // imageGifs = input<string[]>([]);

  imageGifs = input<Gif[]>([]);


}
