import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/main-screen/main-screen').then((m) => m.MainScreen),
    }
];
