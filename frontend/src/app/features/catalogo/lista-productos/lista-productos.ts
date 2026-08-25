import { Component, OnInit, signal } from '@angular/core';
import { TarjetaProducto } from '../../../shared/tarjeta-producto/tarjeta-producto';
import { Productos, Producto } from '../../../core/services/productos';

@Component({
  selector: 'app-lista-productos',
  imports: [TarjetaProducto],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css',
})
export class ListaProductos implements OnInit {
  productos = signal<Producto[]>([]);
  cargando = signal(true);
  huboError = signal(false);

  constructor(private productosService: Productos) {}

  ngOnInit() {
    this.cargando.set(true);
    this.huboError.set(false);

    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.cargando.set(false);
        this.huboError.set(true);
      },
    });
  }
}