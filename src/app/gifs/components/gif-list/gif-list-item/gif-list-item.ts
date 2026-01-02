import { Component, input } from '@angular/core';


@Component({
  selector: 'gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.html',
})
export class GifListItem {
//Es una input signal porque su valor lo recibe desde el componente padre
    imageUrl = input.required<string>();
}
