import { Routes } from '@angular/router';
import { Inicio } from './features/inicio/inicio';
import { ListaProductos } from './features/catalogo/lista-productos/lista-productos';
import { Carrito } from './features/carrito/carrito/carrito';
import { AgendarInstalacion } from './features/instalaciones/agendar-instalacion/agendar-instalacion';
import { Login } from './features/auth/login/login';
import { Registro } from './features/auth/registro/registro';
import { ConfirmarPedido } from './features/pedidos/confirmar-pedido/confirmar-pedido';
import { Ubicacion } from './features/ubicacion/ubicacion';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'catalogo', component: ListaProductos },
  { path: 'carrito', component: Carrito, canActivate: [authGuard] },
  { path: 'instalaciones', component: AgendarInstalacion },
  { path: 'ubicacion', component: Ubicacion },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'confirmacion', component: ConfirmarPedido, canActivate: [authGuard] },
];