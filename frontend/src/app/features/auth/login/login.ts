import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  correo = '';
  contrasena = '';
  error = signal('');
  cargando = signal(false);

  constructor(private authService: Auth, private router: Router) {}

  onSubmit() {
    this.error.set('');
    this.cargando.set(true);

    this.authService.login({ correo: this.correo, contrasena: this.contrasena }).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/catalogo']);
      },
      error: (err) => {
        this.cargando.set(false);
        this.error.set(err.error?.error || 'Error al iniciar sesión');
      },
    });
  }
}