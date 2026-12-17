import { Component } from '@angular/core';
import { Encabezado } from './components/encabezado/encabezado';
import { Galeria } from './components/galeria/galeria';
import { Contacto } from './components/contacto/contacto';
import { enlaceWhatsApp, PERFIL, SERVICIOS } from './data/portafolio';

@Component({
  imports: [Encabezado, Galeria, Contacto],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly perfil = PERFIL;
  protected readonly whatsapp = enlaceWhatsApp();
  protected readonly servicios = SERVICIOS;
  protected readonly anio = new Date().getFullYear();
}
