# IsoHipsa

Web de IsoHipsa y sus carreras. HTML, CSS y JavaScript sin dependencias: se publica tal cual con GitHub Pages.

- `index.html`: portada de la organización.
- `el-altet/`: El Altet Backyard Ultra. La portada no la enlaza: se entra con su enlace directo.
- `css/`, `js/`, `img/`: compartidos por todas las páginas.
- `video/`: fondo de la portada, uno para ordenador y otro recortado para móvil. Si los cambias, cambia también las imágenes fijas `img/video-ancho.jpg` e `img/video-movil.jpg`.

## Publicar

Settings > Pages > Deploy from a branch > `main` y carpeta `/ (root)`.

## Qué cambiar y dónde

- **Formulario, WhatsApp, precio y enlace de cobro:** constantes `FORM_GOOGLE`, `TELEFONO`, `PRECIO` y `ENLACE_COBRO` en `js/web.js`.
- **Precio en los textos:** busca `8 €` en `el-altet/inscripcion.html` y `el-altet/dudas.html`.
- **Fecha:** busca `Fecha por confirmar` en `el-altet/index.html`.
- **Menú de la carrera:** está repetido en cada página de `el-altet/`.
- **Colores:** primera línea de `css/web.css`.

## Añadir otra carrera

Crea una carpeta con sus páginas (puedes copiar `el-altet/`) y, si quieres anunciarla en la portada, añade una sección `band prox` con su `<article>` (los estilos siguen en `css/web.css`; hay un ejemplo en la primera versión de `index.html` en el historial). El recorrido, los datos del formulario y el cobro de `js/web.js` son hoy los de El Altet: sepáralos por carrera antes de reutilizarlos.

No subas aquí la dirección de la base, el GPX ni la lista de inscritos: el repositorio es público.
