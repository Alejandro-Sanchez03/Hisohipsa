# IsoHipsa

Web de IsoHipsa y sus carreras. HTML, CSS y JavaScript sin dependencias: se publica tal cual con GitHub Pages.

- `index.html`: portada de la organización.
- `el-altet/`: El Altet Backyard Ultra.
- `css/`, `js/`, `img/`: compartidos por todas las páginas.

## Publicar

Settings > Pages > Deploy from a branch > `main` y carpeta `/ (root)`.

## Qué cambiar y dónde

- **Formulario, WhatsApp, precio y enlace de cobro:** constantes `FORM_GOOGLE`, `TELEFONO`, `PRECIO` y `ENLACE_COBRO` en `js/web.js`.
- **Fecha:** busca `Por confirmar` en `index.html` y `Fecha por confirmar` en `el-altet/index.html`.
- **Menú de la carrera:** está repetido en cada página de `el-altet/`.
- **Colores:** primera línea de `css/web.css`.

## Añadir otra carrera

Crea una carpeta con sus páginas (puedes copiar `el-altet/`) y duplica el `<article>` de `index.html`. El recorrido, los datos del formulario y el cobro de `js/web.js` son hoy los de El Altet: sepáralos por carrera antes de reutilizarlos.

No subas aquí la dirección de la base, el GPX ni la lista de inscritos: el repositorio es público.
