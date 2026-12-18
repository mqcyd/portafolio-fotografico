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
  protected readonly detalle = signal('');
  protected readonly esOtro = computed(() => this.tipo() === 'Otro');
  protected readonly whatsapp = computed(() => enlaceWhatsApp(this.tipo(), this.esOtro() ? this.detalle() : ''));
  protected readonly correo = computed(() => {
    const asunto = this.esOtro() && this.detalle().trim() ? this.detalle().trim() : this.tipo();
    return `mailto:${PERFIL.correo}?subject=${encodeURIComponent(`Información: ${asunto}`)}`;
  });
}
