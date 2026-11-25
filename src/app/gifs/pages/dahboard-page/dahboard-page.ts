import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GifsSideMenu } from '../../components/side-menu/gifs-side-menu/side-menu';


@Component({
  imports: [RouterOutlet, GifsSideMenu],
  selector: 'app-dahboard-page',
  styles: ``,
  templateUrl: './dahboard-page.html',
})
export class DahboardPage { }
