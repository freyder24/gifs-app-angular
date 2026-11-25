import { Component } from '@angular/core';
import { GifsSideMenuHeader } from '../gifs-side-menu-header/gifs-side-menu-header';
import { GifsSideMenuOptions } from '../../gifs-side-menu-options/gifs-side-menu-options';



@Component({
  imports: [GifsSideMenuHeader, GifsSideMenuOptions],
  selector: 'app-side-menu',
  styles: ``,
  templateUrl: './side-menu.html',
})
export class GifsSideMenu { }
