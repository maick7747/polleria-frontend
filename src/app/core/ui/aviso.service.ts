import { Injectable, signal } from '@angular/core';

/**
 * Aviso global de la aplicación. Se usa para explicar por qué el guard de
 * roles devolvió al usuario a su pantalla de inicio (antes la redirección era
 * silenciosa, hallazgo A5-H02 de la auditoría 2026-11-23).
 */
@Injectable({ providedIn: 'root' })
export class AvisoService {
  readonly mensaje = signal<string | null>(null);
  private temporizador: ReturnType<typeof setTimeout> | null = null;

  mostrar(texto: string): void {
    if (!texto) {
      return;
    }
    this.mensaje.set(texto);
    if (this.temporizador !== null) {
      clearTimeout(this.temporizador);
    }
    this.temporizador = setTimeout(() => {
      this.mensaje.set(null);
      this.temporizador = null;
    }, 7000);
  }

  cerrar(): void {
    if (this.temporizador !== null) {
      clearTimeout(this.temporizador);
      this.temporizador = null;
    }
    this.mensaje.set(null);
  }
}
