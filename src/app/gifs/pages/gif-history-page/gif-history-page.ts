import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifsService } from '../../services/gifs.service';
import { GifList } from '../../components/gif-list/gif-list';

@Component({
  imports: [GifList],
  selector: 'app-gif-history-page',
  templateUrl: './gif-history-page.html',
})
export class GifHistoryPage {

  gifsService = inject(GifsService)

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map((param) => param['query'])
    )
  );


  gifsByKey = computed(() => this.gifsService.getHistoryGifs(this.query()))



}
