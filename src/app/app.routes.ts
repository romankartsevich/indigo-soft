import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'users',
        loadComponent: () =>
            import('./features/users/users-page/users-page').then((m) => m.UsersPage),
    },
    {
        path: '**',
        redirectTo: 'users',
    },
];
