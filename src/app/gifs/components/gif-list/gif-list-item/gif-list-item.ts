import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-gif-list-item',
  styles: ``,
  templateUrl: './gif-list-item.html',
})
export class GifListItem {

  // Hijo: recibe una url obligatoria
  imageUrl = input.required<string>();

}