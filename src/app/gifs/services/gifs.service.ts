import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { HttpClient } from '@angular/common/http';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap, } from 'rxjs/operators';
import { Observable } from 'rxjs';

//Clave para almacenar los gifs en el localStorage
const GIF_KEY = 'gifs';

//Función para cargar el historial de gifs desde el localStorage
const loadFromLocalStorage = () => {
  const gifsFromLoalStorage = localStorage.getItem(GIF_KEY) ?? '{}';
  return JSON.parse(gifsFromLoalStorage) as Record<string, Gif[]>;
}





@Injectable({ providedIn: 'root' })
export class GifService {
  //Inyectamos el HttpClient para hacer peticiones http
  private http = inject(HttpClient);
  //Definimos los signals para almacenar los gifs trending y su estado de carga
  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(true);


  //Crearemos el registro de historial de busquedas (un objeto donde la key es el termino buscado y el value es un array de gifs)
  searchHistory = signal<Record<string, Gif[]>>({ ...loadFromLocalStorage() });
  //Creamos un computed para obtener las keys del historial de busquedas (los terminos buscados)
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));


//Creamos un effect para guardar el historial de busquedas en el localStorage cada vez que cambie
  saveGifsToLocalStorage = effect(() => {
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem('gifs', historyString);
  })

//Creamos un effect para eliminar un registro al pulsar el boton de eliminar
  removeFromLocalStorage(term: string): void {
  this.searchHistory.update((history) => {
    const newHistory = { ...history };
    delete newHistory[term.toLowerCase()];
    return newHistory;
  });
}


  //Al instanciar el servicio, cargamos los gifs trending
  constructor() {
    this.loadTrendingGifs();
  }


  //Esta petición http get trae los gifs trending de giphy
  loadTrendingGifs() {
    this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: '25',
      }
    }).subscribe((resp) => {
      const gifs = GifMapper.mapGiphyItemsToGifsArray(resp.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoading.set(false);
      console.log({ gifs });
    });
  }


  searchGifs(query: string) : Observable<Gif[]> {
    return this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
        params: {
          api_key: environment.giphyApiKey,
          q: query,
          limit: '25',
        },
      })
      //Mapear la respuesta para devolver un array de Gif
      //Los pipes son operadores que transforman los datos de un observable
      .pipe(
        map(({ data }) => data),
        map((items) => GifMapper.mapGiphyItemsToGifsArray(items)),

        //TODO: Historial de busquedas
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLowerCase()]: items,
          }));
        })
      );



  }



  getHistoryGifs (query: string) : Gif[] {
    return this.searchHistory()[query] ?? [];
  }



}
