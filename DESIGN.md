---
name: code-deivid
description: Portfolio de David Mejías, desarrollador frontend: una web personal compacta y neutra donde los proyectos mandan.
colors:
  ink: "#202020"
  ink-hover: "#3a3a38"
  paper: "#fafaf9"
  surface: "#f1f0ee"
  ink-secondary: "#5f5f5b"
  line: "#e4e4e0"
  line-strong: "#8a8a85"
  on-ink: "#fafaf9"
typography:
  display:
    fontFamily: "Libron, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.9rem + 3.4vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.8vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  project-name:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  focus:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.2
  small:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  small: "4px"
  medium: "8px"
  circle: "50%"
spacing:
  space-1: "0.25rem"
  space-2: "0.5rem"
  space-3: "0.75rem"
  space-4: "1rem"
  space-5: "1.5rem"
  space-6: "2rem"
  space-7: "3rem"
  section: "clamp(3.5rem, 2.5rem + 3vw, 5.5rem)"
  page-gutter: "clamp(1.25rem, 0.5rem + 3vw, 2.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.medium}"
    padding: "0.5rem 1.5rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.on-ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.medium}"
    padding: "0.5rem 1.5rem"
    height: "2.75rem"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  gallery-arrow:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "2.75rem"
  gallery-arrow-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  section-heading:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  project-name:
    textColor: "{colors.ink}"
    typography: "{typography.project-name}"
  photo-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.medium}"
---

# Design System: code-deivid

## Overview

**Creative North Star: "La galería en blanco roto"**

Una sola página neutra, compacta y contemporánea: blanco roto, tinta casi negra y un gris medio, sin color de acento. No hay cabecera, ni paneles, ni tarjetas, ni separadores entre secciones: el orden lo dan el tamaño, el peso, la alineación y el aire vertical. La página arranca en el nombre, la única voz de autor (Libron Regular), junto a una foto 4:5 moderada; su centro de gravedad es una galería centrada de capturas donde el proyecto activo ocupa el medio exacto y las laterales se reducen hacia él.

Todo lo demás habla en Hanken Grotesk. La jerarquía se construye con tamaño y peso (600 en titulares, 500 en controles y rótulos de dato), nunca con mayúsculas, color ni rótulos encima de los titulares. La densidad es calmada pero corta: una presentación compacta, una ficha de proyecto de tres líneas, un perfil en dos columnas y un cierre de una sola fila en escritorio.

La página se siente viva por movimiento discreto y opcional: entrada escalonada de la presentación, cambio de proyecto con escala de capturas y fundido de ficha, aparición suave del perfil y del contacto, giro del chevron de «Más herramientas». Todo parte de un estado visible: sin JavaScript o con `prefers-reduced-motion: reduce`, el contenido está ahí desde el primer pintado.

**Key Characteristics:**
- Paleta neutra de blanco roto y tinta; sin acento: foco, subrayados activos y selección en tinta.
- Libron Regular solo en el nombre; Hanken Grotesk en todo lo demás.
- Sin cabecera, paneles ni tarjetas; un único filete de 1px, en el pie.
- Galería centrada de 60rem como pieza distintiva, con la activa en el centro exacto.
- Radios cortos (4/8px) y flechas circulares con chevrones SVG propios.
- Movimiento en 180 / 300 / 450ms con una sola curva de salida, siempre desde un estado visible.

## Colors

Paleta neutra casi monocroma de papel blanco roto y tinta; no existe color de acento.

### Primary
- **Tinta** (`ink`): texto principal, titulares, fondo del botón primario, anillo de foco (2px, separación 3px), subrayado activo de enlaces, borde al pasar de controles secundarios y fondo de la selección de texto. 15.6:1 sobre el papel.
- **Tinta suavizada** (`ink-hover`): estado hover del botón primario (fondo y borde).

### Neutral
- **Blanco roto** (`paper`): fondo de toda la página; también `theme-color`.
- **Superficie** (`surface`): solo fondo de carga del marco de la foto y relleno de hover del botón secundario y de las flechas de la galería. Nunca forma paneles.
- **Gris de texto** (`ink-secondary`): texto secundario (frase de la presentación, ubicación, introducción de proyectos, descripción y tecnologías de la ficha, contador, notas del perfil, rótulos de grupo, pie). 5.9:1 sobre el papel.
- **Filete** (`line`): exclusivamente el filete superior del pie. Decorativo, no transmite información.
- **Gris de control** (`line-strong`): borde del botón secundario y de las flechas, subrayado en reposo de los enlaces de texto y color de la barra de desplazamiento. 3.3:1, legible como límite.
- **Tinta invertida** (`on-ink`): texto sobre tinta (botón primario, selección).

### Named Rules
**The Ink-Only Rule.** No hay color de acento. Foco, subrayado activo, selección y cualquier estado se marcan en tinta; si algo necesita destacar, lo hace por tamaño, peso o posición, nunca por un tono nuevo.

**The Two-Grey Rule.** Todo texto secundario usa `ink-secondary`; `line-strong` solo dibuja límites y subrayados. No se introducen grises más claros para texto.

## Typography

**Display Font:** Libron (con Georgia, serif), un único archivo Regular precargado en `index.html`
**Body Font:** Hanken Grotesk Variable (con system-ui, sans-serif)

**Character:** Una display de autor, usada una sola vez y en Regular, contra una grotesca variable limpia que lleva toda la página; dentro de Hanken el contraste es de tamaño y peso.

### Hierarchy
- **Display** (Libron 400, clamp(2.75rem, 1.9rem + 3.4vw, 4.75rem), 1, -0.02em): solo el nombre de la presentación, con `font-synthesis: none`.
- **Headline** (Hanken 600, clamp(1.5rem, 1.3rem + 0.8vw, 2rem), 1.1, -0.02em): títulos de sección («Proyectos», «Perfil», «¿Hablamos?»), con `text-wrap: balance`.
- **Project name** (Hanken 600, 1.5rem, 1.1, -0.02em): nombre del proyecto activo en la ficha de la galería.
- **Focus** (Hanken 600, clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem), 1.2, -0.02em): las tres tecnologías principales del perfil, en una fila.
- **Lead** (Hanken 400–500, clamp(1.0625rem, 1rem + 0.3vw, 1.25rem), 1.6): rol (500), frase de la presentación (400, gris, máx. 30rem) y correo de contacto.
- **Body** (Hanken 400, 1.0625rem, 1.6): texto corrido («Sobre mí», descripción de proyecto, introducción de proyectos); `text-wrap: pretty`.
- **Label** (Hanken 500, 0.9375rem, 1.2): botones, «Más herramientas»; en 600, «Visitar web»; en 400 y gris, notas del perfil (línea de IA, idiomas) y lista de herramientas.
- **Small** (Hanken 400, 0.875rem): ubicación, tecnologías, contador «02 / 03» (cifras tabulares), rótulos de grupo, pie; en 500, el aviso opcional de proyecto.

### Named Rules
**The One Name Rule.** Libron aparece solo en el nombre de la presentación, en su único peso Regular y sin síntesis. Ningún titular, cifra, cita ni marca usa la fuente de autor.

**The Projects Lead Rule.** Por debajo del nombre y de los títulos de sección, nada supera al nombre del proyecto activo (1.5rem / 600). El trío de enfoque del perfil tiene su techo en ese mismo 1.5rem y nunca lo rebasa; los grupos de conocimientos quedan en Body.

**The No-Caps Rule.** Los rótulos se distinguen por peso (500–600) y color, en minúscula y con tracking 0; no hay versalitas, mayúsculas espaciadas ni rótulos encima de un titular.

## Layout

Una columna contenida y centrada: `--page-max-width` de 68rem con margen lateral fluido (`page-gutter`). Espaciado en escala de 4px (`space-1` a `space-7`) y ritmo de sección fluido (`section`), aplicado como relleno inferior de cada sección; ninguna sección tiene fondo propio.

- **Presentación:** en móvil, el nombre y una foto 4:5 pequeña (clamp(6.5rem, 4rem + 12vw, 9rem)) comparten la primera fila alineados a la base; debajo, rol con la ubicación en Small, frase y acciones. Desde 48rem, el texto a la izquierda, centrado verticalmente frente a una foto 4:5 de clamp(15rem, 10rem + 10vw, 20rem) a la derecha. El encuadre de la foto se resuelve solo con CSS dentro del marco.
- **Proyectos:** encabezado centrado; galería en un contenedor centrado de máx. 60rem con `container-type: inline-size`, de modo que todas sus medidas (cqw) se refieren a sí mismo. Ficha centrada de máx. 34rem bajo los controles.
- **Perfil:** una columna; desde 56rem, dos columnas 5fr / 6fr (texto y conocimientos). Los cuatro grupos de conocimientos forman una lista de definición 2×2 también en móvil.
- **Contacto:** desde 48rem, «¿Hablamos?» y los enlaces en una sola fila alineada a la base.

Puntos de corte observados: 40rem (galería de tableta), 48rem (presentación y contacto en fila), 56rem (perfil en dos columnas), 64rem (galería de escritorio).

## Elevation & Depth

Sistema plano. La profundidad la da la jerarquía de la galería (escala y opacidad de las laterales), no las capas. La única sombra es de estado: la captura activa proyecta una sombra corta y difusa que entra y sale en 450ms al cambiar de proyecto. Todas las capturas llevan un contorno de 1px de tinta al 12 % para que una captura clara no se funda con el papel.

### Shadow Vocabulary
- **Captura activa** (`box-shadow: 0 0.75rem 2rem -1rem rgb(32 32 32 / 0.3)`): solo bajo la captura del proyecto activo.

### Named Rules
**The No-Panel Rule.** Ninguna sección, bloque ni ficha lleva fondo, borde de caja ni sombra en reposo. La superficie solo aparece como fondo de carga de la foto y como respuesta de controles.

**The One Rule Rule.** Hay un único filete en toda la página: el borde superior de 1px del pie, en `line`. Las secciones y los bloques se separan con espacio, nunca con líneas.

## Shapes

Radios cortos con funciones fijas: `rounded.medium` (8px) para botones, marco de la foto, capturas y el área pulsable de las capturas laterales; `rounded.small` (4px) para el anillo de foco; `rounded.circle` solo para las flechas de la galería. Bordes siempre de 1px. Los iconos son SVG propios de 24px de caja con trazo 1.5 y extremos redondeados (chevrones de las flechas y de «Más herramientas»).

## Components

### Buttons
Enlaces con forma de botón (navegan o descargan; no son `<button>`), sobrios y de peso medio. Solo en la presentación.
- **Shape:** esquinas de 8px, alto mínimo 2.75rem, borde de 1px.
- **Primary:** fondo de tinta, texto invertido, tipografía Label. «Ver proyectos».
- **Secondary:** transparente con borde gris de control; al pasar, borde de tinta y fondo de superficie. «Descargar CV».
- **Hover / Focus / Active:** color de fondo, texto y borde en 180ms; al pulsar baja 1px; foco con el anillo de tinta global.

### Text Links
- **Style:** subrayado de 1px separado 0.25em, en gris de control en reposo.
- **Hover / Focus:** el subrayado pasa a tinta y se separa a 0.35em en 180ms. Así funcionan el correo, GitHub, «Descargar CV» en contacto, «Visitar web», «Volver arriba» y (sin cambio de separación) «Más herramientas». Los enlaces externos llevan una marca de flecha que se adelanta 2px en diagonal al pasar o enfocar.

### Gallery Arrows
- **Shape:** círculo de 2.75rem con borde gris de control y chevron SVG de 1.125rem.
- **Layout:** centradas a ambos lados del contador «02 / 03» (Small gris, cifras tabulares, centrado).
- **Hover:** borde de tinta y fondo de superficie; el chevron se adelanta 2px en su dirección.
- **Disabled:** `aria-disabled` en el primer o último proyecto, opacidad 0.35.

### Project Gallery (componente distintivo)
Pista horizontal propia con `scroll-snap` obligatorio centrado (`scroll-snap-stop: always`), sin barra visible y con relleno lateral que centra también la primera y la última. Empieza en el proyecto central. Anchos por contenedor: móvil 100cqw (una sola captura); desde 40rem la activa a 56cqw con laterales a escala 0.72; desde 64rem la activa a 42cqw con laterales a 0.64, las tres enteras. Las laterales quedan a opacidad 0.9 (1 al pasar) y se escalan hacia la activa (`transform-origin` del lado de la activa) para que el hueco no crezca; cada lateral es un botón completo que la activa. La escala se aplica a un marco interior, nunca a la caja que hace de destino del snap. Cambios de captura en 450ms con la curva de salida.

La ficha bajo los controles es compacta y centrada: nombre en Project name, una descripción en gris, aviso opcional en Small 500 y una fila con tecnologías («Vue 3 · TypeScript») y «Visitar web». Las fichas se apilan en la misma celda; solo la activa es visible, la saliente se funde en 180ms y la entrante entra en 300ms tras ella (4px de desplazamiento), sin solaparse; las inactivas son `inert`. Por debajo de 40rem solo existe la ficha activa, que entra con un fundido de 300ms.

### Hero
Sin panel: nombre en Display, rol en Lead 500 con la ubicación en Small gris en la misma línea, frase en Lead gris y dos botones. Entrada escalonada de 450ms (subida de 8px y opacidad) con retrasos de 0 a 160ms; la foto no se desplaza, aparece con un leve acercamiento desde 0.97.

### Profile
Columna izquierda: título, «Sobre mí» en Body y dos notas en Label gris (IA aplicada, idiomas). Columna derecha: trío de enfoque en Focus, grupos 2×2 (rótulo Small gris, elementos en 500) y un `<details>` nativo «Más herramientas» con chevron SVG que gira 180° en 300ms; su contenido entra con un fundido corto.

### Contact
«¿Hablamos?» en Headline y una fila de enlaces de texto en 500: correo a tamaño Lead, GitHub y «Descargar CV». Sin panel ni filete.

### Reveal
Aparición al entrar en pantalla (perfil y contacto): opacidad y subida de 0.5rem en 450ms. La clase que oculta solo la añade JavaScript si hay IntersectionObserver, el movimiento no está reducido y el elemento está por debajo de la ventana al cargar; lo que queda por encima se muestra al instante y antes de imprimir se muestra todo.

### Named Rules
**The Still Snap Target Rule.** La caja que actúa como destino de `scroll-snap` nunca se transforma; toda escala u opacidad de la galería vive en un marco interior, para que el centrado nativo no se desplace.

**The Visible First Rule.** Ninguna aparición oculta lo que ya se ve al cargar: el estado oculto solo se aplica desde JavaScript, solo bajo la ventana y nunca con movimiento reducido o al imprimir.

## Do's and Don'ts

### Do:
- **Do** tomar todo color, espacio y tamaño de texto de las variables de `tokens.scss`; el nombre de proyecto (1.5rem) y el trío de enfoque son los dos pasos documentados fuera de variable.
- **Do** marcar foco (2px, separación 3px, radio 4px), subrayados activos y selección en tinta.
- **Do** separar secciones y bloques con espacio; el único filete es el del pie.
- **Do** presentar las capturas a su proporción real, con radio de 8px y contorno de tinta al 12 %, sin marcos ni recortes.
- **Do** escalar un marco interior de la captura y dejar intacta la caja que hace de destino de `scroll-snap`.
- **Do** dibujar los iconos como SVG propios con trazo 1.5 y extremos redondeados.
- **Do** usar 180ms para respuestas de controles, 300ms para contenido que entra y 450ms para entradas y cambios de la galería, con `cubic-bezier(0.16, 1, 0.3, 1)` en lo que se mueve.
- **Do** animar solo desde un estado visible: el contenido debe verse sin JavaScript, con `prefers-reduced-motion: reduce` y si ya está en pantalla al cargar.

### Don't:
- **Don't** usar Libron fuera del nombre de la presentación ni declarar o sintetizar otros pesos.
- **Don't** introducir un color de acento, ni para foco ni para estados.
- **Don't** dejar que ningún texto bajo los títulos de sección supere al nombre del proyecto activo.
- **Don't** poner secciones, fichas o bloques sobre paneles de superficie, con borde de caja o con sombra.
- **Don't** añadir filetes entre secciones o bloques; el pie es el único.
- **Don't** añadir `box-shadow` fuera de la captura activa de la galería.
- **Don't** añadir cabecera fija ni menú; la página empieza en la presentación.
- **Don't** introducir librerías de animación, scroll secuestrado ni parallax; la galería usa el desplazamiento nativo con `scroll-snap`.
