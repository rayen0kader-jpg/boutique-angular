// Configuration de l'Atelier 6 (Routage plat).
// La configuration active app.routes.ts évolue ensuite vers le routage imbriqué du TP7.
import { Routes } from '@angular/router';
import { Home } from './site/home/home';
import { About } from './site/about/about';
import { Contact } from './site/contact/contact';
import { NotFound } from './site/not-found/not-found';

export const routesTp6Flat: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: NotFound }
];
