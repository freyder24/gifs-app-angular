import { Gif } from "../interfaces/gif.interfaces";
import { GiphyItem } from "../interfaces/giphy.interfaces";

export class GifMapper {

    // Mapear un elemento de Giphy a nuestra interfaz Gif
    static mapGiphyItemToGif(item: GiphyItem): Gif {
        return {
            id: item.id,
            title: item.title,
            // item.url es la página del GIF en Giphy; el <img> necesita la URL de la imagen.
            url: item.images.fixed_height.url,
            slug: item.slug,
            username: item.username,
            // Nuevos campos mapeados para mostrar más información en la card.
            giphyUrl: item.url,
            width: item.images.fixed_height.width,
            height: item.images.fixed_height.height,
            rating: item.rating,
            altText: item.alt_text
        };
    }

    // Mapear un array de elementos
    static mapGiphyItemToGifArray(items: GiphyItem[]): Gif[] {
        return items.map(item => this.mapGiphyItemToGif(item));
    }
}