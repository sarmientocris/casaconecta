import { Injectable, signal, computed } from '@angular/core';
import { Producto } from './productos';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
  requiereInstalacion: boolean;
}

const PRECIO_INSTALACION = 15;

@Injectable({
  providedIn: 'root',
})
export class Carrito {
  private readonly STORAGE_KEY = 'casaconecta_carrito';

  items = signal<ItemCarrito[]>(this.leerGuardado());

  cantidadTotal = computed(() =>
    this.items().reduce((acc, i) => acc + i.cantidad, 0)
  );

  subtotal = computed(() =>
    this.items().reduce((acc, i) => acc + i.cantidad * i.producto.precio, 0)
  );

  totalInstalacion = computed(() =>
    this.items().filter((i) => i.requiereInstalacion).length * PRECIO_INSTALACION
  );

  total = computed(() => this.subtotal() + this.totalInstalacion());

  agregar(producto: Producto, requiereInstalacion: boolean = false) {
    const actuales = this.items();
    const existente = actuales.find((i) => i.producto.id_producto === producto.id_producto);

    if (existente) {
      const nuevos = actuales.map((i) =>
        i.producto.id_producto === producto.id_producto
          ? { ...i, cantidad: i.cantidad + 1 }
          : i
      );
      this.items.set(nuevos);
    } else {
      this.items.set([...actuales, { producto, cantidad: 1, requiereInstalacion }]);
    }
    this.guardar();
  }

  quitar(id_producto: number) {
    this.items.set(this.items().filter((i) => i.producto.id_producto !== id_producto));
    this.guardar();
  }

  cambiarCantidad(id_producto: number, cantidad: number) {
    if (cantidad < 1) {
      this.quitar(id_producto);
      return;
    }
    this.items.set(
      this.items().map((i) =>
        i.producto.id_producto === id_producto ? { ...i, cantidad } : i
      )
    );
    this.guardar();
  }

  vaciar() {
    this.items.set([]);
    this.guardar();
  }

  private guardar() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items()));
  }

  private leerGuardado(): ItemCarrito[] {
    const guardado = localStorage.getItem(this.STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : [];
  }
}