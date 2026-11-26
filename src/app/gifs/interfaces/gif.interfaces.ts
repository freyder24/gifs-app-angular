export interface Gif {
    id: string;
    title: string;
    // URL de la imagen lista para usar en <img>, no la página del GIF en Giphy.
    url: string;
    slug: string;
    username?: string;
    // Datos extra que puede mostrar la card.
    giphyUrl?: string;
    width?: string;
    height?: string;
    rating?: string;
    altText?: string;
}