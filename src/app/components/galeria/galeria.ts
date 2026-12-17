import { afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { Album, ALBUMES, Categoria, CATEGORIAS, urlFoto } from '../../data/portafolio';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.html',
  host: { '(document:keydown)': 'teclado($event)' },
})
export class Galeria {
  private readonly injector = inject(Injector);
  private readonly visor = viewChild<ElementRef<HTMLElement>>('visor');
  private enfocadoAntes: HTMLElement | null = null;

  protected readonly categorias: (Categoria | 'Todo')[] = ['Todo', ...CATEGORIAS];
  protected readonly filtro = signal<Categoria | 'Todo'>('Todo');
  protected readonly albumes = computed(() =>
    this.filtro() === 'Todo' ? ALBUMES : ALBUMES.filter((a) => a.categoria === this.filtro()),
  );
  protected readonly fallidas = signal<ReadonlySet<string>>(new Set());
  protected readonly albumAbierto = signal<Album | null>(null);
  /** null mientras se ve el carrete del álbum; un número cuando hay una foto ampliada. */
  protected readonly indiceAbierto = signal<number | null>(null);
  protected readonly fotoAbierta = computed(() => {
    const i = this.indiceAbierto();
    return i === null ? null : (this.albumAbierto()?.fotos[i] ?? null);
  });
  protected readonly url = urlFoto;

  protected abrir(album: Album): void {
    this.enfocadoAntes = document.activeElement as HTMLElement | null;
    this.albumAbierto.set(album);
    this.indiceAbierto.set(null);
    document.body.style.overflow = 'hidden';
    this.enfocarDespues(() => this.botonesVisor()[0]);
  }

  protected verFoto(indice: number): void {
    this.indiceAbierto.set(indice);
    this.enfocarDespues(() => this.botonesVisor()[0]);
  }

  protected volverAlCarrete(): void {
    const i = this.indiceAbierto();
    this.indiceAbierto.set(null);
    this.enfocarDespues(() => this.visor()?.nativeElement.querySelectorAll<HTMLButtonElement>('.carrete button')[i ?? 0]);
  }

  protected cerrar(): void {
    this.albumAbierto.set(null);
    document.body.style.overflow = '';
    this.enfocadoAntes?.focus();
  }

  protected mover(paso: number): void {
    const i = this.indiceAbierto();
    const total = this.albumAbierto()?.fotos.length ?? 0;
    if (i === null || total < 2) return;
    this.indiceAbierto.set((i + paso + total) % total);
  }

  protected marcarFallida(archivo: string): void {
    this.fallidas.update((s) => new Set(s).add(archivo));
  }

  protected teclado(evento: KeyboardEvent): void {
    if (!this.albumAbierto()) return;
    if (evento.key === 'Escape') {
      if (this.indiceAbierto() === null) this.cerrar();
      else this.volverAlCarrete();
    }
    if (evento.key === 'ArrowRight') this.mover(1);
    if (evento.key === 'ArrowLeft') this.mover(-1);
    if (evento.key === 'Tab') this.atraparFoco(evento);
  }

  private enfocarDespues(elegir: () => HTMLElement | undefined): void {
    afterNextRender(() => elegir()?.focus(), { injector: this.injector });
  }

  private botonesVisor(): HTMLButtonElement[] {
    return Array.from(this.visor()?.nativeElement.querySelectorAll('button') ?? []);
  }

  private atraparFoco(evento: KeyboardEvent): void {
    const botones = this.botonesVisor();
    if (!botones.length) return;
    const actual = botones.indexOf(document.activeElement as HTMLButtonElement);
    const siguiente = (actual + (evento.shiftKey ? -1 : 1) + botones.length) % botones.length;
    evento.preventDefault();
    botones[siguiente].focus();
  }
}
