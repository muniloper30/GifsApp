
import { GiphyItem } from "../interfaces/giphy.interfaces";
import { Gif } from "../interfaces/gif.interface";

export class GifMapper {
  //Método estático para mapear la respuesta de Giphy a la interfaz Gif
  static mapGiphyItemToGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url
    };
  }

//Este método lo que hace es mapear un array de GiphyItem a un array de Gif para poder utilizarlo en la aplicación
  static mapGiphyItemsToGifsArray(items: GiphyItem[]): Gif[] {

    return items.map(this.mapGiphyItemToGif);

  }
}
