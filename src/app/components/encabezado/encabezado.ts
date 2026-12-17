import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { PERFIL } from '../../data/portafolio';

@Component({
  selector: 'app-encabezado',
  host: {
    '(window:scroll)': 'alDesplazar()',
    '(document:keydown.escape)': 'cerrarConTeclado()',
  },
  template: `
    <header class="encabezado" [class.solido]="solido()">
      <a class="marca" href="#inicio">{{ nombre }}</a>
      <button
        #botonMenu
        class="menu-boton"
        type="button"
        [attr.aria-expanded]="abierto()"
        aria-controls="menu-principal"
        (click)="abierto.set(!abierto())"
      >
        {{ abierto() ? 'Cerrar' : 'Menú' }}
      </button>
      <nav id="menu-principal" aria-label="Principal" [class.abierto]="abierto()" (click)="abierto.set(false)">
        <a href="#trabajo">Trabajo</a>
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto" class="nav-cta">Reservar sesión</a>
      </nav>
    </header>
  `,
})
export class Encabezado {
  protected readonly nombre = PERFIL.nombre;
  protected readonly solido = signal(false);
  protected readonly abierto = signal(false);
  private readonly botonMenu = viewChild.required<ElementRef<HTMLButtonElement>>('botonMenu');

  protected alDesplazar(): void {
    this.solido.set(window.scrollY > 40);
  }

  protected cerrarConTeclado(): void {
    if (!this.abierto()) return;
    this.abierto.set(false);
    this.botonMenu().nativeElement.focus();
  }
}
