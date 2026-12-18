import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

describe('Contacto', () => {
  it('abre WhatsApp con el mensaje del tipo elegido', () => {
    const fixture = TestBed.createComponent(Contacto);
    const el = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    const boton = () => el.querySelector<HTMLAnchorElement>('.boton-whatsapp')!.getAttribute('href')!;

    expect(boton()).toBe(
      'https://wa.me/573012310046?text=Hola%20Mariana%2C%20quiero%20informaci%C3%B3n%20sobre%20primera%20comuni%C3%B3n.',
    );

    const select = el.querySelector('select')!;
    select.value = 'Otro';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(decodeURIComponent(boton())).toContain('quiero información sobre una sesión de fotos.');

    const campo = el.querySelector('input')!;
    campo.value = 'grado';
    campo.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(decodeURIComponent(boton())).toContain('quiero información sobre una sesión de fotos: grado.');
  });

  it('solo muestra el campo de texto con la opción Otro', () => {
    const fixture = TestBed.createComponent(Contacto);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('input')).toBeNull();
  });

  it('ofrece el correo como alternativa', () => {
    const fixture = TestBed.createComponent(Contacto);
    fixture.detectChanges();
    const correo = (fixture.nativeElement as HTMLElement).querySelector('.contacto-alterna a')!.getAttribute('href');
    expect(correo).toContain('mailto:marianaquinteroc7@gmail.com?subject=');
  });
});
