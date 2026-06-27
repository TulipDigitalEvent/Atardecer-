# David & Evelin — Invitación Digital de Boda

Invitación digital premium, de una sola página, con estética **vintage
elegante**: terracota + beige cálido + dorado, tipografía editorial,
animaciones discretas y un monograma propio "D & E" como hilo conductor.

Toda la información incluida (nombres, lugares, fecha) es de ejemplo y
debe personalizarse antes de publicar.

> **Nota sobre esta versión:** todos los archivos están en una sola
> carpeta, sin subcarpetas. Esto es intencional: al subir archivos a
> GitHub desde el navegador (botón "Add file → Upload files"), es muy
> fácil que las subcarpetas se "aplanen" por error y la página deje de
> funcionar. Con todo en una sola carpeta, eso ya no puede pasar.

---

## 1. Qué hay en esta carpeta

```
index.html          → toda la maquetación y el contenido de la invitación
style.css           → colores, tipografías, layout y animaciones
script.js           → carga, cuenta regresiva, RSVP, música, animaciones
favicon.svg          → ícono de pestaña del navegador (monograma D&E)
attire.svg, calendar.svg, check.svg, chevron-down.svg, close.svg,
gift.svg, location.svg, olive.svg, sound-off.svg, sound-on.svg,
whatsapp.svg, arrow-up.svg
                     → íconos sueltos de referencia (los íconos que en
                       realidad se ven en la página ya están incrustados
                       dentro de index.html, así que estos archivos son
                       solo una copia editable de respaldo)
README.md            → este archivo
```

Las fotografías (cuando las agregues) y, opcionalmente, un archivo de
audio propio, también van sueltos en esta misma carpeta, junto a
`index.html` (ver sección 3).

El código está comentado con marcas **`✏️ EDITAR ...`** en cada punto que
normalmente se personaliza para una nueva pareja.

---

## 2. Cómo subir esto a GitHub Pages (paso a paso)

1. En tu repositorio de GitHub, si ya subiste archivos antes y algo salió
   mal, lo más simple es borrarlos todos primero (selecciona los archivos
   y elimínalos, o borra el repositorio y crea uno nuevo con el mismo
   nombre).
2. Entra al repositorio → botón **"Add file" → "Upload files"**.
3. Abre la carpeta de esta invitación en el explorador de archivos de tu
   computadora.
4. Selecciona **todos** los archivos (Ctrl+A / Cmd+A) y arrástralos hacia
   la página de GitHub. Como ya no hay subcarpetas, no importa si los
   arrastras o los seleccionas con el botón "choose your files": todos
   quedarán en el mismo nivel, que es justo lo que necesitamos.
5. Antes de confirmar, revisa que la lista mostrada incluya `index.html`,
   `style.css` y `script.js` (sin ninguna carpeta delante del nombre).
6. Haz clic en **"Commit changes"**.
7. Ve a **Settings → Pages** y confirma que "Source" esté apuntando a la
   rama principal (`main`) y carpeta raíz (`/`). Si ya estaba configurado,
   no necesitas tocar nada: se vuelve a publicar solo en 1-2 minutos.
8. Tu invitación quedará en una URL como:
   `https://tu-usuario.github.io/nombre-del-repositorio/`

---

## 3. Qué editar y dónde

| Elemento                          | Archivo        | Qué buscar |
|------------------------------------|-----------------|------------|
| Nombres de los novios             | `index.html`    | "David" y "Evelin" en todo el documento |
| Fecha y hora de la ceremonia      | `index.html`, `script.js` | comentario `✏️ EDITAR FECHA` y constante `WEDDING_DATE` |
| Fotografías                       | `index.html`     | comentarios `✏️ EDITAR FOTOGRAFÍA...` (ver sección 4) |
| Música                            | `script.js`      | constante `YT_VIDEO_ID` |
| Colores                           | `style.css`      | sección "1. VARIABLES GLOBALES" |
| Monograma                         | `index.html`     | símbolo `#monogram-de`; también `favicon.svg` |
| Google Maps (ceremonia/recepción) | `index.html`     | atributos `href` de los botones "Ver ubicación" |
| WhatsApp                          | `index.html`     | enlaces `https://wa.me/...` |
| Mesa de regalos                   | `index.html`     | sección `#regalos`, comentario `✏️ EDITAR MESA DE REGALOS` |
| Confirmación de asistencia (RSVP) | `script.js`      | objeto `RSVP_CONFIG.endpointUrl` |

### Cambiar el número de WhatsApp
El número de ejemplo es `6642818607`. Aparece en dos lugares de
`index.html`: el botón flotante y el botón de la sección de RSVP. Cambia
el número dentro de `https://wa.me/52XXXXXXXXXX` (52 es el código de
México; ajusta si el número es de otro país).

### Cambiar la música
1. Copia el identificador del video de YouTube: en una URL como
   `https://youtu.be/XXXXXXXXXXX`, el identificador es la parte después de
   `youtu.be/`.
2. Reemplaza el valor de `YT_VIDEO_ID` en `script.js`.

### Conectar la confirmación de asistencia a una base de datos real
El sistema de RSVP ya está funcional usando el almacenamiento del
navegador (localStorage), lo cual permite que un mismo invitado modifique
su respuesta sin generar registros duplicados. Para conectarlo a un
backend real, hay instrucciones detalladas como comentario dentro de
`script.js`, en la sección **"6. CONFIRMACIÓN DE ASISTENCIA"**. En
resumen:

- **Google Sheets:** publica un Google Apps Script como "Web App" que
  reciba `{ guestId, name, status, updatedAt }` por POST y actualice (o
  cree) la fila que coincida con `guestId`.
- **Firebase / Firestore:** usa `guestId` como ID del documento y guarda
  con `merge: true`.
- Cualquiera que sea el backend, asigna la URL del endpoint a
  `RSVP_CONFIG.endpointUrl` en `script.js`.

---

## 4. Activar fotografías reales

Cada espacio de fotografía tiene un marcador de posición elegante
mientras no exista la imagen real. Para activarla:

1. Coloca el archivo de imagen **en esta misma carpeta** (junto a
   `index.html`), usando alguno de estos nombres sugeridos:

   | Archivo sugerido        | Dónde se usa                     | Proporción recomendada |
   |---------------------------|-----------------------------------|--------------------------|
   | `portada.jpg`              | Portada / Hero principal          | vertical u horizontal, alta resolución |
   | `historia-1.jpg`           | Historia de amor (foto 1)         | 4:5 (retrato) |
   | `historia-2.jpg`           | Historia de amor (foto 2)         | 4:5 (retrato) |
   | `galeria-1.jpg`            | Galería (foto destacada, ancha)   | 4:3 |
   | `galeria-2.jpg`            | Galería                            | 1:1 |
   | `galeria-3.jpg`            | Galería                            | 1:1 |
   | `despedida.jpg`            | Sección de despedida (cierre)      | vertical u horizontal |
   | `qr-transferencia.png`     | Mesa de regalos (QR, opcional)     | cuadrado |

2. En `index.html`, busca el comentario `✏️ EDITAR FOTOGRAFÍA` de esa
   sección y descomenta la línea `<img ...>` correspondiente (justo abajo
   del comentario).

Recomendación: exporta las imágenes ya comprimidas (formato `.jpg` o
`.webp`, máximo ~300 KB cada una) para que la página cargue rápido.

### Música como archivo propio (opcional)
Por defecto la música se reproduce desde YouTube (oculto, sin mostrar su
interfaz). Si prefieres usar un archivo de audio propio en lugar de
YouTube:
1. Coloca el archivo en esta misma carpeta, por ejemplo `tema.mp3`.
2. Sustituye el bloque del reproductor de YouTube en `script.js` por un
   elemento `<audio>` estándar apuntando a `tema.mp3`.
Recuerda usar únicamente música con los derechos o licencias necesarios.

### Tipografías propias (opcional)
Las tipografías (Cormorant Garamond, Parisienne y Jost) se cargan desde
Google Fonts en el `<head>` de `index.html`. Si prefieres alojarlas de
forma local: descarga los `.woff2`, colócalos en esta misma carpeta,
agrega las reglas `@font-face` al inicio de `style.css` y elimina los
enlaces a Google Fonts en `index.html`.

---

## 5. Notas técnicas

- **Rendimiento:** las fotografías reales deben cargarse con `loading="lazy"`
  (ya incluido en los comentarios `<img>`) y conviene comprimirlas antes de
  subirlas.
- **Accesibilidad:** los botones e íconos tienen `aria-label`, hay foco de
  teclado visible y se respeta `prefers-reduced-motion` (desactiva las
  animaciones si el usuario lo prefiere).
- **Compatibilidad de música:** los navegadores no permiten reproducir
  audio automáticamente sin interacción. Por eso la música inicia justo
  cuando el invitado presiona "Abrir invitación", que cuenta como una
  interacción válida.
- **Reutilización:** la paleta de colores, tipografías y textos viven en
  un solo lugar (variables CSS y constantes de JS), pensado para que este
  mismo proyecto sirva como plantilla base para futuras invitaciones.

---

Hecho con cariño para celebrar un gran día. 🤍
