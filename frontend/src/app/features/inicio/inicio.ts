import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Punto {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements AfterViewInit, OnDestroy {
  @ViewChild('fondoCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private puntos: Punto[] = [];
  private animacionId = 0;
  private readonly CANTIDAD_PUNTOS = 45;
  private readonly DISTANCIA_CONEXION = 130;

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.ajustarTamano();
    this.crearPuntos();
    this.animar();

    window.addEventListener('resize', this.ajustarTamano);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animacionId);
    window.removeEventListener('resize', this.ajustarTamano);
  }

  private ajustarTamano = () => {
    const canvas = this.canvasRef.nativeElement;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  private crearPuntos() {
    const canvas = this.canvasRef.nativeElement;
    this.puntos = Array.from({ length: this.CANTIDAD_PUNTOS }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  }

  private animar = () => {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Mover puntos y rebotar en los bordes
    for (const p of this.puntos) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    }

    // Dibujar líneas entre puntos cercanos
    for (let i = 0; i < this.puntos.length; i++) {
      for (let j = i + 1; j < this.puntos.length; j++) {
        const a = this.puntos[i];
        const b = this.puntos[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < this.DISTANCIA_CONEXION) {
          const opacidad = 1 - dist / this.DISTANCIA_CONEXION;
          this.ctx.strokeStyle = `rgba(14, 74, 69, ${opacidad * 0.3})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(a.x, a.y);
          this.ctx.lineTo(b.x, b.y);
          this.ctx.stroke();
        }
      }
    }

    // Dibujar los puntos
    for (const p of this.puntos) {
      this.ctx.fillStyle = 'rgba(224, 122, 95, 0.6)';
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.animacionId = requestAnimationFrame(this.animar);
  };
}