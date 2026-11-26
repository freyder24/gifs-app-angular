import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./gifs/pages/dahboard-page/dahboard-page').then((c) => c.DahboardPage),
        // Ruta padre cargada de forma diferida
        // Rutas hijas
        children: [
            {
                path: 'trending',
                loadComponent: () => import('./gifs/pages/trending-page/trending-page').then((c) => c.TrendingPage)
            },
            {
                path: 'search',
                loadComponent: () => import('./gifs/pages/search-page/search-page').then((c) => c.SearchPage)
            },
            {
                path: 'history/:query',
                loadComponent: () => import('./gifs/pages/gif-history-page/gif-history-page').then((c) => c.GifHistoryPage)
            },
            // Ruta por defecto: trending
            {
                path: '**',
                redirectTo: 'trending'
            }
        ]
    },

    // Ruta comodin: dashboard
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
