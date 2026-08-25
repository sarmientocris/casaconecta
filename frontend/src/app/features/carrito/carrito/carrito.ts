import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Carrito as CarritoService } from '../../../core/services/carrito';
import { Pedidos } from '../../../core/services/pedidos';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink, FormsModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  mostrarFormInstalacion = signal(false);
  direccionInstalacion = '';
  fechaInstalacion = '';
  procesando = signal(false);
  error = signal('');

  hayInstalacion = computed(() =>
    this.carritoService.items().some((i) => i.requiereInstalacion)
  );

  constructor(
    public carritoService: CarritoService,
    private pedidosService: Pedidos,
    private authService: Auth,
    private router: Router
  ) {}

  quitar(id_producto: number) {
    this.carritoService.quitar(id_producto);
  }

  aumentar(id_producto: number, cantidadActual: number) {
    this.carritoService.cambiarCantidad(id_producto, cantidadActual + 1);
  }

  disminuir(id_producto: number, cantidadActual: number) {
    this.carritoService.cambiarCantidad(id_producto, cantidadActual - 1);
  }

  continuarCompra() {
    this.error.set('');

    if (!this.authService.estaLogueado()) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.hayInstalacion() && !this.mostrarFormInstalacion()) {
      this.mostrarFormInstalacion.set(true);
      return;
    }

    if (this.hayInstalacion() && (!this.direccionInstalacion || !this.fechaInstalacion)) {
      this.error.set('Completa la dirección y fecha para la instalación.');
      return;
    }

    const usuario = this.authService.usuarioActual();
    if (!usuario) {
      this.router.navigate(['/login']);
      return;
    }

    const productos = this.carritoService.items().map((item) => ({
      id_producto: item.producto.id_producto,
      cantidad: item.cantidad,
      precio_unitario: item.producto.precio,
      requiere_instalacion: item.requiereInstalacion,
      ...(item.requiereInstalacion
        ? {
            instalacion: {
              fecha_solicitada: this.fechaInstalacion,
              direccion: this.direccionInstalacion,
            },
          }
        : {}),
    }));

    this.procesando.set(true);

    this.pedidosService.crearPedido(usuario.id_usuario, productos).subscribe({
      next: (respuesta) => {
        this.procesando.set(false);
        this.carritoService.vaciar();
        this.router.navigate(['/confirmacion'], { queryParams: { id: respuesta.id_pedido } });
      },
      error: (err) => {
        this.procesando.set(false);
        this.error.set(err.error?.error || 'No se pudo completar el pedido. Intenta de nuevo.');
      },
    });
  }
}