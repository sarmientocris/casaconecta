import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../core/services/productos';
import { Carrito as CarritoService } from '../../core/services/carrito';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [FormsModule],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css',
})
export class TarjetaProducto {
  @Input() producto!: Producto;
  incluirInstalacion = false;

  constructor(private carritoService: CarritoService) {}

  agregarAlCarrito() {
    this.carritoService.agregar(this.producto, this.incluirInstalacion);
  }
}