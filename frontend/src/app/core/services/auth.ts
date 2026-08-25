import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface Usuario {
  id_usuario: number;
  nombre: string;
  correo: string;
  direccion?: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly API_URL = 'http://localhost:3000/api/usuarios';
  private readonly STORAGE_KEY = 'casaconecta_usuario';

  usuarioActual = signal<Usuario | null>(this.leerUsuarioGuardado());

  constructor(private http: HttpClient) {}

  private leerUsuarioGuardado(): Usuario | null {
    const guardado = localStorage.getItem(this.STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : null;
  }

  registrar(datos: { nombre: string; correo: string; contrasena: string; direccion?: string; telefono?: string }) {
    return this.http.post<{ id_usuario: number; nombre: string; correo: string }>(`${this.API_URL}/registro`, datos);
  }

  login(datos: { correo: string; contrasena: string }): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.API_URL}/login`, datos).pipe(
      tap((usuario) => {
        this.usuarioActual.set(usuario);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(usuario));
      })
    );
  }

  logout() {
    this.usuarioActual.set(null);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  estaLogueado(): boolean {
    return this.usuarioActual() !== null;
  }
}