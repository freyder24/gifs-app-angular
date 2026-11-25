import { Component } from '@angular/core';
import { environment } from '@environments/environment';


@Component({
  imports: [],
  selector: 'app-gifs-side-menu-header',
  styles: ``,
  templateUrl: './gifs-side-menu-header.html',
})
export class GifsSideMenuHeader {

  // Datos del environment
  envs = environment;
}
