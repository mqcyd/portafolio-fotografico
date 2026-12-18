export type Categoria = 'Sesiones y celebraciones' | 'Retrato' | 'Fiestas y cultura' | 'Viajes y naturaleza' | 'Deportes';

export const CATEGORIAS: Categoria[] = ['Sesiones y celebraciones', 'Retrato', 'Fiestas y cultura', 'Viajes y naturaleza', 'Deportes'];

export interface Foto {
  /** Nombre base en public/fotos/; cada foto existe en 800 y 1600 px de ancho. */
  archivo: string;
  /** Medidas del original, para reservar espacio y evitar saltos al cargar. */
  ancho: number;
  alto: number;
}

/** Una sesión o serie. La primera foto es la portada del álbum. */
export interface Album {
  id: string;
  titulo: string;
  categoria: Categoria;
  fotos: Foto[];
}

export const PERFIL = {
  nombre: 'Mariana Quintero Castañeda',
  ciudad: 'Medellín',
  correo: 'marianaquinteroc7@gmail.com',
  /** Solo dígitos, con indicativo de país, como lo pide wa.me. */
  whatsapp: '573012310046',
  whatsappVisible: '+57 301 231 0046',
};

export const ALBUMES: Album[] = [
  {
    id: 'quinceanera-lila',
    titulo: 'Quinceañera de vestido lila',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'quinceanera-lila-1', ancho: 1080, alto: 1620 },
      { archivo: 'quinceanera-lila-2', ancho: 1080, alto: 1620 },
    ],
  },
  {
    id: 'quinceanera-azul',
    titulo: 'Quinceañera de vestido azul',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'quinceanera-azul-1', ancho: 1080, alto: 1620 },
      { archivo: 'quinceanera-azul-2', ancho: 1620, alto: 1080 },
      { archivo: 'quinceanera-azul-3', ancho: 970, alto: 1523 },
    ],
  },
  {
    id: 'matrimonio',
    titulo: 'Matrimonio',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'matrimonio-1', ancho: 1080, alto: 1620 },
      { archivo: 'matrimonio-2', ancho: 1620, alto: 1080 },
      { archivo: 'matrimonio-3', ancho: 1080, alto: 1620 },
      { archivo: 'matrimonio-4', ancho: 957, alto: 1411 },
      { archivo: 'matrimonio-5', ancho: 1080, alto: 1620 },
      { archivo: 'matrimonio-6', ancho: 1620, alto: 1080 },
      { archivo: 'matrimonio-7', ancho: 1080, alto: 1620 },
      { archivo: 'matrimonio-8', ancho: 1080, alto: 1620 },
    ],
  },
  {
    id: 'comunion-mariposas',
    titulo: 'Primera comunión con vestido de mariposas',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'comunion-mariposas-5', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-mariposas-1', ancho: 3502, alto: 5377 },
      { archivo: 'comunion-mariposas-2', ancho: 3593, alto: 6000 },
      { archivo: 'comunion-mariposas-3', ancho: 6000, alto: 4000 },
      { archivo: 'comunion-mariposas-4', ancho: 3591, alto: 5386 },
      { archivo: 'comunion-mariposas-6', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-mariposas-7', ancho: 4000, alto: 6000 },
    ],
  },
  {
    id: 'comunion-salome',
    titulo: 'Primera comunión de Salomé',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'comunion-salome-1', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-salome-2', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-salome-3', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-salome-4', ancho: 4000, alto: 6000 },
      { archivo: 'comunion-salome-5', ancho: 4000, alto: 6000 },
    ],
  },
  {
    id: 'comunion-arcos',
    titulo: 'Primera comunión entre arcos',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'comunion-arcos-1', ancho: 2711, alto: 4063 },
      { archivo: 'comunion-arcos-2', ancho: 3000, alto: 4496 },
      { archivo: 'comunion-arcos-3', ancho: 3000, alto: 4496 },
    ],
  },
  {
    id: 'bodas-de-oro',
    titulo: 'Bodas de oro',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'bodas-de-oro-1', ancho: 1080, alto: 1620 },
      { archivo: 'bodas-de-oro-2', ancho: 1420, alto: 947 },
      { archivo: 'bodas-de-oro-3', ancho: 1444, alto: 962 },
      { archivo: 'bodas-de-oro-4', ancho: 1533, alto: 1022 },
    ],
  },
  {
    id: 'bebe',
    titulo: 'Sesión de bebé',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'bebe-1', ancho: 1080, alto: 1620 },
      { archivo: 'bebe-2', ancho: 980, alto: 1314 },
      { archivo: 'bebe-3', ancho: 1080, alto: 1535 },
    ],
  },
  {
    id: 'maternidad',
    titulo: 'Maternidad',
    categoria: 'Sesiones y celebraciones',
    fotos: [
      { archivo: 'maternidad-1', ancho: 1080, alto: 1354 },
      { archivo: 'maternidad-2', ancho: 878, alto: 1354 },
      { archivo: 'maternidad-3', ancho: 1080, alto: 1497 },
    ],
  },
  {
    id: 'nino-policia',
    titulo: 'Niño policía',
    categoria: 'Retrato',
    fotos: [
      { archivo: 'nino-policia-1', ancho: 1080, alto: 1620 },
      { archivo: 'nino-policia-2', ancho: 1080, alto: 1620 },
      { archivo: 'nino-policia-3', ancho: 1080, alto: 1524 },
      { archivo: 'nino-policia-4', ancho: 1020, alto: 1300 },
    ],
  },
  {
    id: 'estudio-blanco-negro',
    titulo: 'Estudio en blanco y negro',
    categoria: 'Retrato',
    fotos: [
      { archivo: 'estudio-blanco-negro-1', ancho: 962, alto: 1352 },
      { archivo: 'estudio-blanco-negro-2', ancho: 1036, alto: 1523 },
      { archivo: 'estudio-blanco-negro-3', ancho: 1033, alto: 1550 },
      { archivo: 'estudio-blanco-negro-4', ancho: 1080, alto: 1529 },
    ],
  },
  {
    id: 'retratos',
    titulo: 'Retratos',
    categoria: 'Retrato',
    fotos: [
      { archivo: 'retratos-1', ancho: 1080, alto: 841 },
      { archivo: 'retratos-2', ancho: 1572, alto: 1048 },
      { archivo: 'retratos-3', ancho: 1620, alto: 1080 },
      { archivo: 'retratos-4', ancho: 1080, alto: 1471 },
      { archivo: 'retratos-5', ancho: 1620, alto: 1080 },
      { archivo: 'retratos-6', ancho: 1620, alto: 1080 },
    ],
  },
  {
    id: 'feria-de-las-flores',
    titulo: 'Feria de las Flores',
    categoria: 'Fiestas y cultura',
    fotos: [
      { archivo: 'feria-de-las-flores-1', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-2', ancho: 930, alto: 1415 },
      { archivo: 'feria-de-las-flores-3', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-4', ancho: 1526, alto: 1018 },
      { archivo: 'feria-de-las-flores-5', ancho: 1080, alto: 1620 },
      { archivo: 'feria-de-las-flores-6', ancho: 1080, alto: 1620 },
      { archivo: 'feria-de-las-flores-7', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-8', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-9', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-10', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-11', ancho: 1008, alto: 1535 },
      { archivo: 'feria-de-las-flores-12', ancho: 1080, alto: 1620 },
      { archivo: 'feria-de-las-flores-13', ancho: 1620, alto: 1080 },
      { archivo: 'feria-de-las-flores-14', ancho: 1620, alto: 1080 },
    ],
  },
  {
    id: 'conciertos',
    titulo: 'Conciertos',
    categoria: 'Fiestas y cultura',
    fotos: [
      { archivo: 'conciertos-1', ancho: 1080, alto: 1620 },
      { archivo: 'conciertos-2', ancho: 868, alto: 1302 },
      { archivo: 'conciertos-3', ancho: 1581, alto: 1054 },
      { archivo: 'conciertos-4', ancho: 1423, alto: 948 },
    ],
  },
  {
    id: 'mar',
    titulo: 'Mar y playa',
    categoria: 'Viajes y naturaleza',
    fotos: [
      { archivo: 'mar-1', ancho: 6000, alto: 4000 },
      { archivo: 'mar-2', ancho: 1620, alto: 1080 },
      { archivo: 'mar-3', ancho: 6000, alto: 4000 },
      { archivo: 'mar-4', ancho: 6000, alto: 4000 },
    ],
  },
  {
    id: 'naturaleza',
    titulo: 'Naturaleza',
    categoria: 'Viajes y naturaleza',
    fotos: [
      { archivo: 'naturaleza-1', ancho: 960, alto: 1280 },
      { archivo: 'naturaleza-2', ancho: 1080, alto: 1513 },
      { archivo: 'naturaleza-3', ancho: 4608, alto: 3456 },
      { archivo: 'naturaleza-4', ancho: 4608, alto: 3456 },
      { archivo: 'naturaleza-5', ancho: 1620, alto: 1080 },
      { archivo: 'naturaleza-6', ancho: 4608, alto: 3456 },
      { archivo: 'naturaleza-7', ancho: 1620, alto: 1080 },
    ],
  },
  {
    id: 'medellin',
    titulo: 'Medellín',
    categoria: 'Viajes y naturaleza',
    fotos: [
      { archivo: 'medellin-1', ancho: 1539, alto: 987 },
      { archivo: 'medellin-2', ancho: 909, alto: 1410 },
      { archivo: 'medellin-3', ancho: 1581, alto: 1054 },
      { archivo: 'medellin-4', ancho: 3000, alto: 4000 },
      { archivo: 'medellin-5', ancho: 1052, alto: 1579 },
      { archivo: 'medellin-6', ancho: 1620, alto: 1080 },
      { archivo: 'medellin-7', ancho: 1620, alto: 1080 },
      { archivo: 'medellin-8', ancho: 1620, alto: 1080 },
      { archivo: 'medellin-9', ancho: 1620, alto: 1080 },
      { archivo: 'medellin-10', ancho: 1620, alto: 1080 },
    ],
  },
  {
    id: 'deportes',
    titulo: 'Fútbol de salón y voleibol',
    categoria: 'Deportes',
    fotos: [
      { archivo: 'deportes-1', ancho: 1080, alto: 1620 },
      { archivo: 'deportes-2', ancho: 1080, alto: 1620 },
      { archivo: 'deportes-3', ancho: 1573, alto: 1080 },
      { archivo: 'deportes-4', ancho: 1246, alto: 830 },
      { archivo: 'deportes-5', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-6', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-7', ancho: 1554, alto: 1036 },
      { archivo: 'deportes-8', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-11', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-12', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-13', ancho: 1455, alto: 892 },
      { archivo: 'deportes-9', ancho: 1620, alto: 1080 },
      { archivo: 'deportes-10', ancho: 1080, alto: 1620 },
      { archivo: 'deportes-14', ancho: 1080, alto: 1620 },
    ],
  },
];

export function urlFoto(foto: Foto, anchoPx: 800 | 1600): string {
  return `fotos/${foto.archivo}-${anchoPx}.jpg`;
}

export const SERVICIOS = [
  {
    nombre: 'Celebraciones',
    detalle: 'Primera comunión, quinceañeros, matrimonios, baby showers, fiestas infantiles, cumpleaños, reuniones familiares y más.',
  },
  {
    nombre: 'Retrato',
    detalle: 'Retratos personales o para tu negocio.',
  },
  {
    nombre: 'Entrega e impresión',
    detalle: 'Recibes todo el material en digital. Si lo quieres impreso, hay photobooks, álbumes, cuadros en MDF y más opciones.',
  },
];

// Opciones de "¿Qué te interesa?" en el contacto; la elegida va en el mensaje de WhatsApp.
export const TIPOS_SESION = [
  'Primera comunión',
  'Quinceañero',
  'Matrimonio',
  'Baby shower',
  'Fiesta infantil',
  'Cumpleaños o reunión familiar',
  'Retrato personal',
  'Retrato para negocio',
  'Impresión: photobook, álbum o cuadro',
  'Otro',
];

export function enlaceWhatsApp(tipo?: string, detalle = ''): string {
  const otro = !tipo || tipo === 'Otro';
  const cual = detalle.trim();
  const interes = otro ? 'una sesión de fotos' + (cual ? `: ${cual}` : '') : tipo.toLowerCase();
  const texto = `Hola Mariana, quiero información sobre ${interes}.`;
  return `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(texto)}`;
}
