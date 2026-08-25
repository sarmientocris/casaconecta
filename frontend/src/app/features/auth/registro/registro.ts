import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-registro',
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  nombre = '';
  correo = '';
  contrasena = '';
  direccion = '';
  telefono = '';
  error = signal('');
  cargando = signal(false);

  constructor(private authService: Auth, private router: Router) {}

  onSubmit() {
    this.error.set('');
    this.cargando.set(true);

    this.authService.registrar({
      nombre: this.nombre,
      correo: this.correo,
      contrasena: this.contrasena,
      direccion: this.direccion,
      telefono: this.telefono,
    }).subscribe({
      next: () => {
        this.authService.login({ correo: this.correo, contrasena: this.contrasena }).subscribe({
          next: () => {
            this.cargando.set(false);
            this.router.navigate(['/catalogo']);
          },
          error: () => {
            this.cargando.set(false);
            this.router.navigate(['/login']);
          },
        });
      },
      error: (err) => {
        this.cargando.set(false);
        this.error.set(err.error?.error || 'Error al registrar la cuenta');
      },
    });
  }
}