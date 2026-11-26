import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsService } from '../../services/gifs.service';

export interface MenuOption {
  icon: string;
  label: string;
  route: string;
  subLabel: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-gifs-side-menu-options',
  styles: ``,
  templateUrl: './gifs-side-menu-options.html',
})
export class GifsSideMenuOptions {


  gifsService = inject(GifsService);

  searchHistory = this.gifsService.searchHistory;
  searchHistoryKey = this.gifsService.searchHistoryKey;


  // Enlaces a rutas hijas
  menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-column',
      label: 'Trending GIFs',
      route: '/dashboard/trending',
      subLabel: 'Los GIFs más populares',
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Buscar GIFs',
      route: '/dashboard/search',
      subLabel: 'Encuentra tus GIFs favoritos',
    },
  ];

}