import { Component, input } from '@angular/core';
import { GifListItem } from './gif-list-item/gif-list-item';

@Component({
  imports: [GifListItem],
  selector: 'app-gif-list',
  styles: ``,
  templateUrl: './gif-list.html',
})
export class GifList {

  // Hijo: recibe el array del padre
  imageGifs = input<string[]>([]);

}
