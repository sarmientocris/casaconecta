import { Routes } from '@angular/router';
import { Inicio } from './features/inicio/inicio';
import { ListaProductos } from './features/catalogo/lista-productos/lista-productos';
import { Carrito } from './features/carrito/carrito/carrito';
import { AgendarInstalacion } from './features/instalaciones/agendar-instalacion/agendar-instalacion';
import { Login } from './features/auth/login/login';
import { Registro } from './features/auth/registro/registro';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'catalogo', component: ListaProductos },
  { path: 'carrito', component: Carrito },
  { path: 'instalaciones', component: AgendarInstalacion },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
];