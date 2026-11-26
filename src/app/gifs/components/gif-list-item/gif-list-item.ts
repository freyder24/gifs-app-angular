import { Component, input } from '@angular/core';
import { Gif } from '../../interfaces/gif.interfaces';

@Component({
  imports: [],
  selector: 'app-gif-list-item',
  styles: ``,
  templateUrl: './gif-list-item.html',
})
export class GifListItem {

  // Hijo: recibe una url obligatoria
  // imageUrl = input.required<string>();
  // imageUrl = input.required<Gif>();
  // Pasamos el objeto completo para mostrar más campos en la card.
  gif = input.required<Gif>();

}