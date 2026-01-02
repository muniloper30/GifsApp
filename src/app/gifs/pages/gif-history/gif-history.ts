import { Component, computed, inject, Input } from '@angular/core';
import { ActivatedRoute, } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifList } from "../../components/gif-list/gif-list";

@Component({
  selector: 'app-gif-history',
  imports: [GifList],
  templateUrl: './gif-history.html',

})
export default class GifHistory {

  @Input({ required: true }) term!: string;


  gifService = inject(GifService);

 remove(term: string): void {
    this.gifService.removeFromLocalStorage(term);
  }

  query = toSignal(
    //Con esto obtenemos el parámetro 'query' de la ruta activa
    inject(ActivatedRoute).params.pipe(map(params => params['query']))
  );

  gifsByKey = computed(() => this.gifService.getHistoryGifs(this.query()));



}
