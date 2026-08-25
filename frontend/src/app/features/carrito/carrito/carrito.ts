import { Component } from '@angular/core';
import { Carrito as CarritoService } from '../../../core/services/carrito';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  constructor(public carritoService: CarritoService) {}

  quitar(id_producto: number) {
    this.carritoService.quitar(id_producto);
  }

  aumentar(id_producto: number, cantidadActual: number) {
    this.carritoService.cambiarCantidad(id_producto, cantidadActual + 1);
  }

  disminuir(id_producto: number, cantidadActual: number) {
    this.carritoService.cambiarCantidad(id_producto, cantidadActual - 1);
  }
}