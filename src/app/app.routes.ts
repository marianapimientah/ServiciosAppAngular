import { Routes } from '@angular/router';
import { Servicios } from './servicios/servicios';
import { Home } from './home/home';
import { Contacto } from './contacto/contacto';
import { Favorito } from './favorito/favorito';

export const routes: Routes = [
  { path: 'home', component:Home },
  { path: 'servicios', component: Servicios},
  { path: 'contacto', component: Contacto},
  { path: 'favoritos', component: Favorito},
  { path: '', redirectTo: '/home', pathMatch: 'full' } // Ruta por defecto
];
