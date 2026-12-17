import { Component, computed, signal } from '@angular/core';
import { enlaceWhatsApp, PERFIL, TIPOS_SESION } from '../../data/portafolio';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.html',
})
export class Contacto {
  protected readonly perfil = PERFIL;
  protected readonly tipos = TIPOS_SESION;
  protected readonly tipo = signal(TIPOS_SESION[0]);
  protected readonly whatsapp = computed(() => enlaceWhatsApp(this.tipo()));
  protected readonly correo = computed(
    () => `mailto:${PERFIL.correo}?subject=${encodeURIComponent(`Información: ${this.tipo()}`)}`,
  );
}
