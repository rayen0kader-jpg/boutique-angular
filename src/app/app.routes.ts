import { Routes } from '@angular/router';
import { Home } from './site/home/home';
import { About } from './site/about/about';
import { Contact } from './site/contact/contact';
import { Products } from './site/products/products';
import { NotFound } from './site/not-found/not-found';
import { Admin } from './admin/admin';
import { HomeAdm } from './admin/home-adm/home-adm';
import { Gestprod } from './admin/gestprod/gestprod';

export const routes: Routes = [
  { path: '', component: Home, children: [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'products', component: Products },
    { path: 'about', component: About },
    { path: 'contact', component: Contact }
  ]},
  { path: 'admin', component: Admin, children: [
    { path: '', redirectTo: 'homeadm', pathMatch: 'full' },
    { path: 'homeadm', component: HomeAdm },
    { path: 'gestprod', component: Gestprod }
  ]},
  { path: '**', component: NotFound }
];
