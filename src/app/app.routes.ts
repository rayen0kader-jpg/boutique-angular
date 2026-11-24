import { Routes } from '@angular/router';
import { Home } from './site/home/home';
import { About } from './site/about/about';
import { Contact } from './site/contact/contact';
import { NotFound } from './site/not-found/not-found';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: NotFound }
];