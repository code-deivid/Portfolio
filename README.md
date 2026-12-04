# code-deivid · Portfolio

Portfolio personal de David Mejías, desarrollador frontend junior. Una sola página hecha con Vue 3
(Composition API con `<script setup>`), TypeScript, Vite y SCSS. Sin backend, sin analítica y sin cookies.

## Puesta en marcha

Requiere Node 20.19 o posterior.

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run typecheck  # comprobación de tipos
npm run build      # tipos + versión de producción en dist/
npm run preview    # sirve dist/ para revisarla
```

## Estructura

La página tiene cuatro bloques, sin cabecera ni menú, en este orden: presentación, perfil y
conocimientos, proyectos y contacto («¿Hablamos?», con formulario).

```
src/
  data/profile.ts       nombre, rol, ubicación, frase, «Sobre mí», idiomas, correo, redes, foto y CV
  data/projects.ts      los proyectos (nombre, frase, aviso, tecnologías, enlace y captura)
  data/skills.ts        enfoque principal, grupos de conocimientos, «Más herramientas» e IA
  components/
    HeroSection.vue     presentación
    ProjectsSection.vue galería de proyectos
    ProfileSection.vue  perfil y conocimientos
    ContactSection.vue  «¿Hablamos?»: alternativas de contacto y formulario
  config/contactForm.ts configuración del formulario (Web3Forms: endpoint, clave pública, límites)
  services/contactForm.ts validación y envío del formulario (fetch, sin dependencias)
    SiteFooter.vue      pie
  directives/reveal.ts  aparición suave de bloques al entrar en pantalla (v-reveal)
  styles/tokens.scss    colores, tipografía, espacios, radios y tiempos de animación
  styles/base.scss      estilos globales y piezas compartidas (botones, enlaces, contenedor)
  assets/cv/            el CV en PDF
public/images/          foto de perfil y capturas de los proyectos
public/fonts/           Libron (se usa solo Libron-Regular.woff2)
index.html              título, descripción y metadatos para redes
```

## Editar contenidos

Todos los textos están en `src/data/`; los componentes solo los colocan.

**Presentación, perfil y contacto.** En `src/data/profile.ts`. Cualquier dato opcional
(`email`, `githubUrl`, `linkedinUrl`) que se deje en `null` desaparece de la página. Para añadir
LinkedIn basta con escribir su URL en `linkedinUrl`.

**Proyectos.** En `src/data/projects.ts`: una sola frase por proyecto (`description`). `notice` y
`noticeDetail` muestran un aviso bajo la frase (Carrefour Alfafar: «Proyecto personal · No oficial.
Sin encargo ni relación comercial con Carrefour.»); con `null` no aparecen.

**Favicon.** `public/favicon.svg`, enlazado como `/favicon.svg?v=2`. Si cambia el icono, sube la
versión (`v=3`…) para que los navegadores no sigan mostrando el anterior desde la caché.

**Galería.** En `src/components/ProjectsSection.vue`, que recibe la lista por la prop `projects`.
Funciona con cualquier cantidad: para añadir un proyecto basta con añadir su objeto en
`src/data/projects.ts` y sus capturas en `public/images/projects/`. Un único estado (`activeIndex`)
decide la captura central, el nombre y la ficha visibles y el aviso para lectores de pantalla. No hay
contador visual: la posición solo se anuncia a lectores de pantalla. Al cargar se activa el proyecto
del medio; con un solo proyecto desaparecen las flechas. Se cambia de proyecto pulsando una captura
lateral, con las flechas junto al nombre, con el teclado (solo con el foco dentro de la galería) o
deslizando en el móvil (scroll-snap nativo). El movimiento al pulsar es una animación propia de 450 ms
con el encaje en pausa, porque Chrome cancela el desplazamiento suave nativo si cambia el estilo de la
ficha a la vez; con movimiento reducido el cambio es instantáneo.

Medidas: la galería es un contenedor centrado de 60rem como máximo y la pista solo se desplaza
dentro de él. La captura activa ocupa `--slide-width` del contenedor y las laterales se reducen a
`--side-scale`, hacia la activa:

- Escritorio: activa al 42 %, laterales al 64 %: las tres caben enteras.
- Tableta: activa al 70 %, laterales al 86 %: las vecinas asoman dentro del contenedor.
- Móvil: una captura a todo el ancho; las vecinas se ven al deslizar.

La reducción se aplica a un marco interior (`.gallery__frame`) y no a la caja que ancla el
scroll-snap: así el centrado no se desvía mientras se anima.

**Conocimientos.** En `src/data/skills.ts`: `focusSkills` (Vue 3, TypeScript y JavaScript),
`skillGroups` (frontend, backend, bases de datos y control de versiones; Python va con el backend y
SQL con las bases de datos), `moreTools` (el desplegable «Más herramientas») y `aiUsage`.

**CV.** Deja un único PDF en `src/assets/cv/`. Si existe, aparece «Descargar CV» en la presentación y
en el contacto; si se borra, los enlaces desaparecen. El archivo se descarga como
`CV-David-Mejias.pdf` (se cambia en `cvDownloadName`, dentro de `profile.ts`).
El PDF actual (2026-12-04) se generó a partir de la imagen del CV (`CV.png`, 2480 × 3508 px, A4 a
300 ppp): una página A4 con la imagen incrustada sin recomprimir, entera y sin recortes. Es un PDF
basado en imagen: el texto no es seleccionable. Incluye teléfono, fecha de nacimiento y ciudad, tal
como aparecen en el CV. Vite le añade un hash al nombre al compilar, así que cada versión nueva tiene
una URL distinta.

## Formulario de contacto

Envía con `fetch` a Web3Forms (`https://api.web3forms.com/submit`) sin salir de la página. La
configuración está en `src/config/contactForm.ts` (la access key es pública por diseño de Web3Forms y
puede estar en el frontend) y la lógica en `src/services/contactForm.ts`.

- Campos: Email, Asunto y Mensaje, obligatorios. Límites: 254, 120 y 5000 caracteres (Web3Forms no
  documenta un máximo por campo). Asunto y mensaje no pueden ser solo espacios.
- Se envían `subject` («Portfolio: …», asunto del correo), `from_name`, `replyto` y `email` (para
  responder directamente al visitante), `asunto`, `message` y el honeypot `botcheck` (casilla oculta).
- Solo se considera enviado si la respuesta es HTTP 2xx con `success: true`. Errores HTTP, 429
  (demasiados envíos), respuestas no JSON, fallos de red y esperas de más de 15 s muestran un aviso y
  conservan lo escrito. El formulario se vacía únicamente tras la confirmación.
- No hay doble envío: mientras hay una petición en curso, el botón queda en «Enviando…».

**Prueba real.** Con la web en marcha (`npm run preview`), escribe tu propio correo, un asunto como
«Prueba del formulario» y un mensaje corto, pulsa «Enviar mensaje» una sola vez y espera «Mensaje
enviado». El correo debe llegar a la bandeja asociada a la access key con el asunto «Portfolio:
Prueba del formulario»; al responderlo, la respuesta va a la dirección que escribiste. Si no aparece,
revisa la carpeta de spam y el panel de Web3Forms.

## Fotos y capturas

**Foto de perfil.** `public/images/foto-perfil.webp` es el original (1086 × 1448). La página usa dos
copias optimizadas generadas a partir de él:

```bash
ffmpeg -i public/images/foto-perfil.webp -vf scale=720:-1 -c:v libwebp -quality 82 public/images/foto-perfil-720.webp
ffmpeg -i public/images/foto-perfil.webp -c:v libwebp -quality 82 public/images/foto-perfil-1086.webp
```

Si cambias la foto, actualiza `width`, `height` y `alt` en `profile.ts`. El encuadre está en
`HeroSection.vue`: un marco 4:5 en el que la foto se amplía (`width: 152%`) y se desplaza
(`left: -41%`, `top: -40%`) para centrar la cara sin techo ni teclado. Con otra foto, ajusta esos
tres valores.

**Capturas de proyectos.** Están en `public/images/projects/` en dos anchos, `-1200.webp` y
`-2400.webp`, tomadas a 1440 × 900 con densidad 2×. Para sustituir una, genera los dos anchos con
el mismo nombre (o cambia el nombre en `projects.ts`) y revisa su texto alternativo.

**Procedencia de las imágenes.** El origen de cada imagen derivada (foto recodificada o captura
real) está anotado en `.impeccable/provenance/images/`, fuera de `public/` para que no se publique.

## Colores y tipografía

Todo vive en `src/styles/tokens.scss`. Paleta neutra: fondo `#FAFAF9`, texto `#202020` (15,6:1),
texto secundario `#5F5F5B` (5,9:1), bordes de controles `#8A8A85` (3,3:1) y superficie `#F1F0EE`
solo para la foto mientras carga y la respuesta de los controles. No hay color de acento: el foco y
los subrayados activos usan el color del texto.

Fuentes, servidas desde el propio sitio:

- **Hanken Grotesk** (Fontsource): toda la página.
- **Libron** (`public/fonts/Libron-Regular.woff2`, declarada en `tokens.scss` con
  `font-display: swap` y precargada en `index.html`): solo el nombre de la presentación. Solo existe
  en Regular, así que lleva `font-synthesis: none`. Los demás archivos de Libron de la carpeta no se
  cargan.

## Movimiento

Todo con CSS y APIs nativas, sin librerías:

- Entrada breve y escalonada de la presentación (450 ms).
- Aparición suave del perfil y el contacto al entrar en pantalla (`v-reveal`, IntersectionObserver).
  La clase que los oculta solo se añade si se puede animar y el bloque aún no se ve: lo visible al
  cargar nunca se oculta, y lo que queda por encima de la pantalla se muestra al momento.
- Galería: la pista se desplaza de forma nativa, las capturas cambian de tamaño y la ficha se funde
  (180 ms de salida, 300 ms de entrada, sin solaparse).
- Enlaces y botones: subrayado que se oscurece y se separa, flecha ↗ que se adelanta y fondo suave.

Con `prefers-reduced-motion: reduce` no hay animaciones ni transiciones y todo es visible.

## Dominio

La URL canónica y las etiquetas Open Graph de `index.html` apuntan a `https://code-deivid.com/`.
