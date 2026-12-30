import { Routes } from '@angular/router';


export const routes: Routes = [
	{path: '', loadComponent: () => import('../conferences/conferencelist/conferencelist').then((m) => m.Conferencelist)},
	{path: ':id', loadComponent: () => import('../conferences/conf-details/conf-details').then((m) => m.ConfDetails)},

];
