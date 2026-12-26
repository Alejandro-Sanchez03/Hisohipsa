# IsoDromo

Web de IsoDromo y sus carreras. HTML, CSS y JavaScript sin dependencias: se publica tal cual con GitHub Pages.

- `index.html`: portada con el vídeo.
- `como-funciona.html`, `calculadora.html`, `que-llevar.html`, `dudas.html`: páginas generales.
- `reglamento.html` y `docs/reglamento-el-altet.pdf`: el mismo texto en web y en PDF. Si cambias uno, cambia el otro.
- `carreras.html`: lista de ediciones.
- `el-altet/`: página de la edición e inscripción. El resto de archivos de la carpeta solo redirigen enlaces antiguos; `reglas.html` se usa en el formulario de Google.
- `css/`, `js/`, `img/`: compartidos por todas las páginas.
- `audio/portada.mp3`: música original de la portada, ajustada a los 15,8 s del vídeo. Lleva 1 s de margen a cada lado: no la recortes.
- `video/`: fondo de la portada, uno para ordenador y otro vertical para móvil. Si los cambias, cambia también las imágenes fijas `img/video-ancho.jpg` e `img/video-movil.jpg`.

## Publicar

Settings > Pages > Deploy from a branch > `main` y carpeta `/ (root)`.

## Qué cambiar y dónde

- **Formulario, WhatsApp, precio y enlace de cobro:** constantes `FORM_GOOGLE`, `TELEFONO`, `PRECIO` y `ENLACE_COBRO` en `js/web.js`.
- **Precio:** busca `8 €` en `carreras.html`, `dudas.html` y en `el-altet/` (`index.html` e `inscripcion.html`).
- **Fecha:** busca `Por confirmar` en `carreras.html` y `el-altet/index.html`.
- **Menú:** está repetido en cada página.
- **Colores:** primera línea de `css/web.css`.

## Añadir otra carrera

1. Copia `el-altet/index.html` e `inscripcion.html` a una carpeta nueva y cambia los datos y el cartel.
2. En `carreras.html`, duplica el bloque `<a class="ed">`.
3. El perfil del recorrido, el formulario y el cobro de `js/web.js` son los de El Altet: sepáralos por carrera antes de reutilizarlos. El botón «Inscribirse» del menú también lleva a El Altet.

No subas aquí la dirección de la base, el GPX ni la lista de inscritos: el repositorio es público.
