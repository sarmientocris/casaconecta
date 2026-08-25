import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ProductoPedido {
  id_producto: number;
  cantidad: number;
  precio_unitario: number;
  requiere_instalacion: boolean;
  instalacion?: {
    fecha_solicitada: string;
    hora_solicitada?: string;
    direccion: string;
    notas?: string;
  };
}

interface RespuestaPedido {
  id_pedido: number;
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class Pedidos {
  private readonly API_URL = 'http://localhost:3000/api/pedidos';

  constructor(private http: HttpClient) {}

  crearPedido(id_usuario: number, productos: ProductoPedido[]): Observable<RespuestaPedido> {
    return this.http.post<RespuestaPedido>(this.API_URL, { id_usuario, productos });
  }
}