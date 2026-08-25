import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirmar-pedido',
  imports: [RouterLink],
  templateUrl: './confirmar-pedido.html',
  styleUrl: './confirmar-pedido.css',
})
export class ConfirmarPedido {
  idPedido = signal<string | null>(null);

  constructor(private route: ActivatedRoute) {
    this.idPedido.set(this.route.snapshot.queryParamMap.get('id'));
  }
}