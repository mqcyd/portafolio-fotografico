import { TestBed } from '@angular/core/testing';
import { ALBUMES } from '../../data/portafolio';
import { Galeria } from './galeria';

describe('Galeria', () => {
  function crear() {
    const fixture = TestBed.createComponent(Galeria);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function botonFiltro(el: HTMLElement, texto: string): HTMLButtonElement {
    return Array.from(el.querySelectorAll<HTMLButtonElement>('.filtros button')).find(
      (b) => b.textContent?.trim() === texto,
    )!;
  }

  it('muestra una tarjeta por álbum y filtra por categoría', async () => {
    const { fixture, el } = crear();
    expect(el.querySelectorAll('.tarjeta').length).toBe(ALBUMES.length);

    botonFiltro(el, 'Deportes').click();
    fixture.detectChanges();
    await fixture.whenStable();
    const deportes = ALBUMES.filter((a) => a.categoria === 'Deportes');
    expect(el.querySelectorAll('.tarjeta').length).toBe(deportes.length);
  });

  it('abre el carrete del álbum, amplía una foto y avanza dentro del álbum', () => {
    const { fixture, el } = crear();
    const album = ALBUMES.find((a) => a.fotos.length > 2)!;
    Array.from(el.querySelectorAll<HTMLButtonElement>('.tarjeta'))
      .find((b) => b.getAttribute('aria-label')?.startsWith('Ver ' + album.titulo + ','))!
      .click();
    fixture.detectChanges();

    const carrete = el.querySelectorAll<HTMLButtonElement>('.carrete .tarjeta');
    expect(el.querySelector('#album-titulo')?.textContent).toContain(album.titulo);
    expect(carrete.length).toBe(album.fotos.length);

    carrete[1].click();
    fixture.detectChanges();
    expect(el.querySelector('.visor figcaption')?.textContent).toContain(`2 de ${album.fotos.length}`);

    el.querySelector<HTMLButtonElement>('.visor-nav.siguiente')!.click();
    fixture.detectChanges();
    expect(el.querySelector<HTMLImageElement>('.visor img')!.getAttribute('src')).toBe(
      `fotos/${album.fotos[2].archivo}-1600.jpg`,
    );

    el.querySelector<HTMLButtonElement>('.visor-volver')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.visor')).toBeNull();
    expect(el.querySelectorAll('.carrete .tarjeta').length).toBe(album.fotos.length);
  });

  it('no muestra flechas en un álbum de una sola foto', () => {
    const { fixture, el } = crear();
    const album = ALBUMES.find((a) => a.fotos.length === 1);
    if (!album) return;
    Array.from(el.querySelectorAll<HTMLButtonElement>('.tarjeta'))
      .find((b) => b.getAttribute('aria-label')?.startsWith('Ver ' + album.titulo + ','))!
      .click();
    fixture.detectChanges();
    el.querySelector<HTMLButtonElement>('.carrete .tarjeta')!.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('.visor-nav').length).toBe(0);
  });
});
