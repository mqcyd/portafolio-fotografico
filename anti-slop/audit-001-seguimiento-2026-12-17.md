# Seguimiento de la auditoría 001 · 2026-12-17

Números aprobados: 1 a 15. Los números 16 a 22 no se tocaron.

## Corregido

| # | Qué cambió | Comprobado |
|---|---|---|
| 1 | Nombre, ciudad, WhatsApp, precios, detalles de servicios y biografía son marcadores visibles (`[TU NOMBRE]`, `[PRECIO]`...). Cifras eliminadas. El retrato es un bloque `[TU RETRATO]`. El correo es `tu-correo@ejemplo.com`. Todo sale de `PERFIL` y `SERVICIOS` en `src/app/data/portafolio.ts`. | Captura a 1440 y 390 px. |
| 2 | Al enviar, el formulario abre el programa de correo del visitante con asunto, mensaje, nombre y correo ya escritos (`mailto:` codificado). La confirmación dice la verdad: hay que enviarlo desde el correo. Incluye un enlace por si no se abrió. | 2 pruebas nuevas en `contacto.spec.ts` (validación y codificación). En el navegador: formulario vacío, 3 errores. |
| 3 | Enlaces Instagram y Behance eliminados del pie. | 0 enlaces con `href="#"` o vacío. Las 7 anclas llevan a una sección que existe. |
| 4 | Rayas eliminadas junto con los rótulos (#12). | `—` no aparece en el texto de la página. |
| 5 | El visor enfoca "Cerrar" al abrirse, Tab y Mayús+Tab giran dentro de sus 3 botones, Esc lo cierra y el foco vuelve a la foto que lo abrió. | Recorrido por teclado en el navegador. |
| 6 | Botón Menú, filtros, enlaces del menú móvil, enlace "Reservar sesión", nombre de la cabecera, enlace de correo y campos: todos de 44 px o más. | A 375 px, ningún control mide menos de 44 px de alto. |
| 7 | Nuevo `.htaccess`: `Options -Indexes` y todo se reescribe hacia `dist/portafolio-fotografico/browser/`. La página se abre en `http://localhost/portafolio-fotografico/`. | Con Apache: `/` responde 200 con la página. `src/main.ts`, `package.json`, `node_modules/`, `dist/` y `anti-slop/` responden 404. `.htaccess` responde 403. |
| 8 | `console.log` con los datos del visitante eliminado. | Revisión del código. |
| 9 | Titular "Retrato, paisaje y eventos": 1 línea a 1440 y 768 px, 2 a 390 px, un solo estilo. La frase de apoyo dice quién y dónde. | Inspector. |
| 10 | La galería pasó de columnas CSS a filas justificadas (cada foto crece según su proporción). El orden visual, el de Tab y el del visor coinciden. Sin huecos al final. | Posiciones medidas de izquierda a derecha. Captura. |
| 11 | Cada tarjeta muestra "Cargando…" hasta que llega la foto. Si la foto falla, la tarjeta dice "No se pudo cargar «título»." | Revisión del código. |
| 12 | Rótulos en mayúsculas, numeración 01 a 04 y texto de 12 px eliminados. Cada sección tiene un título que la nombra. | Inspector: 0 eyebrow, 0 numbering, 0 micro-label, 0 small-text. |
| 13 | Nuevo `--borde-control: #7a7368` en campos, filtros, Menú y botones del visor: 4.0:1, 3.7:1 y 3.4:1 sobre los tres fondos. | Fórmula WCAG. |
| 14 | El menú móvil se cierra con Esc y devuelve el foco al botón Menú. | Navegador a 375 px. |
| 15 | `cursor: pointer` en la capa base (incluye `select`) y `not-allowed` en deshabilitados. Estados `:active` en botones, filtros, tarjetas y enlaces. Con `prefers-reduced-motion`, las transiciones y el scroll suave se apagan. Errores ligados con `aria-describedby`. | Revisión del código. |

`ng build`: sin errores. `ng test`: 3/3 pasan.

## Lo que el inspector aún marca

- `hairline` y lint `outlined-box`: líneas finas y cajas con borde (#17, no aprobado).
- `still-page`: página sin entradas animadas (#16, no aprobado).
- `blank-gap` a 1440 px: dos tramos de ~420 px alrededor del bloque `[TU RETRATO]`. El inspector no cuenta un marcador como contenido. Desaparece al poner tu retrato real.
- Lint `gradient`: los dos velos sobre foto (portada y pie de tarjeta). Es la excepción permitida.
- Lint `shadow`: es el anillo de foco de los campos, no una sombra en reposo.
- `font-count` (Arial): son los glifos × ← → del visor y el menú nativo del `select`, que el sistema dibuja con su propia fuente.
