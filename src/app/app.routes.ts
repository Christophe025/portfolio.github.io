import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/main',
    },
    {
        path: 'main',
        component: App,
    }
];
