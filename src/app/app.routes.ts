import { Routes } from '@angular/router';
import { Index } from './post/index';


export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: Index },
];
