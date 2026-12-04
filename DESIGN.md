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
  field: "#ffffff"
  error: "#a3261d"
typography:
  display:
    fontFamily: "Libron, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.6rem + 4.2vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.8vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  project-name:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  focus:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "min(clamp(1.25rem, 1.05rem + 1vw, 1.75rem), clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem))"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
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
  rail: "clamp(10rem, 5rem + 9vw, 14.5rem)"
  rail-gap: "clamp(1.5rem, 0.5rem + 3vw, 3.5rem)"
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
  text-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.medium}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  field-label:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  field-error:
    textColor: "{colors.error}"
    typography: "{typography.small}"
  gallery-arrow:
    backgroundColor: "{colors.paper}"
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

Una sola página neutra, compacta y contemporánea: blanco roto, tinta casi negra y un gris medio, sin color de acento. No hay cabecera, ni paneles, ni tarjetas, ni separadores entre secciones: el orden lo dan el tamaño, el peso, la alineación y el aire vertical. Desde tableta, un carril izquierdo común ordena la presentación y el perfil: en la presentación lo ocupa la foto 4:5 y en Perfil el título de sección, de modo que el contenido arranca en la misma vertical. La página empieza en el nombre, la única voz de autor (Libron Regular); su centro de gravedad es una galería centrada de capturas donde el proyecto activo ocupa el medio exacto y las laterales se reducen hacia él.

Todo lo demás habla en Hanken Grotesk. La jerarquía se construye con tamaño y peso (600 en titulares, 500 en controles y rótulos de dato), nunca con mayúsculas, color ni rótulos encima de los titulares. El orden es Presentación → Perfil y conocimientos → Proyectos → Contacto. La densidad es calmada pero corta: una presentación compacta, un perfil breve con el enfoque en grande, una galería con una sola fila de navegación y una ficha de dos líneas, y un cierre con las alternativas de contacto a un lado y un formulario breve al otro.

La página se siente viva por movimiento discreto y opcional: entrada escalonada de la presentación, cambio de proyecto con desplazamiento animado de la pista, escala de capturas y ficha que entra desde el sentido del avance, aparición suave del perfil y del contacto, giro del chevron de «Más herramientas». Todo parte de un estado visible: sin JavaScript o con `prefers-reduced-motion: reduce`, el contenido está ahí desde el primer pintado y los cambios son instantáneos.

**Key Characteristics:**
- Paleta neutra de blanco roto y tinta; sin acento: foco, subrayados activos y selección en tinta. El único tono no neutro es el rojo de error del formulario.
- Libron Regular solo en el nombre; Hanken Grotesk en todo lo demás.
- Carril izquierdo compartido desde 48rem en presentación (foto) y perfil (título); el cierre usa su propia rejilla 2fr/3fr.
- Sin cabecera, paneles ni tarjetas; un único filete de 1px, en el pie.
- Galería centrada de 60rem como pieza distintiva: activa en el centro exacto, todas las capturas a color y opacidad completos.
- Radios cortos (4/8px) compartidos por botones y campos; flechas circulares con chevrones SVG propios.
- Movimiento en 180 / 300 / 450ms con una sola curva de salida, siempre desde un estado visible.

## Colors

Paleta neutra casi monocroma de papel blanco roto y tinta; no existe color de acento y el único tono fuera de la escala neutra señala errores.

### Primary
- **Tinta** (`ink`): texto principal, titulares, fondo del botón primario, anillo de foco, borde de un campo enfocado, subrayado activo de enlaces, borde al pasar de controles secundarios y fondo de la selección de texto. 15.6:1 sobre el papel.
- **Tinta suavizada** (`ink-hover`): estado hover del botón primario (fondo y borde).

### Neutral
- **Blanco roto** (`paper`): fondo de toda la página y relleno en reposo de las flechas de la galería; también `theme-color`.
- **Blanco de campo** (`field`): solo el fondo de los campos del formulario, para que se lean como zona de escritura sobre el papel.
- **Superficie** (`surface`): solo fondo de carga del marco de la foto y relleno de hover del botón secundario y de las flechas de la galería. Nunca forma paneles.
- **Gris de texto** (`ink-secondary`): texto secundario (frase de la presentación, ubicación, descripción y tecnologías de la ficha, notas del perfil, rótulos de grupo, lista de herramientas, línea de estado del formulario, pie) y borde de un campo al pasar. 5.9:1 sobre el papel.
- **Filete** (`line`): exclusivamente el filete superior del pie. Decorativo, no transmite información.
- **Gris de control** (`line-strong`): borde del botón secundario, de las flechas y de los campos en reposo, subrayado en reposo de los enlaces de texto y color de la barra de desplazamiento. 3.3:1, legible como límite.
- **Tinta invertida** (`on-ink`): texto sobre tinta (botón primario, selección).

### Semantic
- **Rojo de error** (`error`): borde de un campo inválido, su mensaje de error y el aviso de envío fallido. 7.05:1 sobre el papel.

### Named Rules
**The Ink-Only Rule.** No hay color de acento. Foco, subrayado activo, selección y cualquier estado interactivo se marcan en tinta; si algo necesita destacar, lo hace por tamaño, peso o posición, nunca por un tono nuevo.

**The Error-Only Colour Rule.** `error` es el único color no neutro y solo significa «esto ha fallado»: borde de campo inválido, texto de error y aviso de envío fallido. Nunca decora, nunca marca éxito ni estado activo; el envío correcto se confirma en gris de texto.

**The Two-Grey Rule.** Todo texto secundario usa `ink-secondary`; `line-strong` solo dibuja límites y subrayados. No se introducen grises más claros para texto.

## Typography

**Display Font:** Libron (con Georgia, serif), un único archivo Regular precargado en `index.html`
**Body Font:** Hanken Grotesk Variable (con system-ui, sans-serif)

**Character:** Una display de autor, usada una sola vez y en Regular, contra una grotesca variable limpia que lleva toda la página; dentro de Hanken el contraste es de tamaño y peso.

### Hierarchy
- **Display** (Libron 400, clamp(2.75rem, 1.6rem + 4.2vw, 5.75rem), 1, -0.025em): solo el nombre de la presentación, con `font-synthesis: none`.
- **Headline** (Hanken 600, clamp(1.5rem, 1.3rem + 0.8vw, 2rem), 1.1, -0.02em): títulos de sección («Perfil», «Proyectos», «¿Hablamos?»), con `text-wrap: balance`.
- **Project name** (Hanken 600, clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem), 1.1, -0.025em): nombre del proyecto activo, entre las flechas de la galería.
- **Focus** (Hanken 600, min(clamp(1.25rem, 1.05rem + 1vw, 1.75rem), clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)), 1.15, -0.025em, sin salto de línea): las tres tecnologías principales del perfil. El `min()` la mantiene siempre igual o por debajo de Project name (The Projects Lead Rule).
- **Lead** (Hanken 400–600, clamp(1.0625rem, 1rem + 0.3vw, 1.25rem), 1.6): rol (600, -0.01em) y frase de la presentación (400, gris, máx. 32rem).
- **Body** (Hanken 400, 1.0625rem, 1.6): texto corrido («Sobre mí», descripción de proyecto) y texto escrito en los campos (interlineado 1.5); `text-wrap: pretty`. Elementos de los grupos de conocimientos y enlaces de contacto en 500 (grupos con interlineado 1.45).
- **Label** (Hanken 500, 0.9375rem, 1.2): botones, «Más herramientas», etiquetas de los campos y aviso de envío fallido (en rojo de error); en 600, «Visitar web»; en 400 y gris, notas del perfil (línea de IA, idiomas), lista de herramientas y línea de estado del formulario.
- **Small** (Hanken 400, 0.875rem): ubicación, tecnologías, rótulos de grupo, pie; en 500, el aviso opcional de proyecto y los mensajes de error bajo cada campo (en rojo de error).

### Named Rules
**The One Name Rule.** Libron aparece solo en el nombre de la presentación, en su único peso Regular y sin síntesis. Ningún titular, cifra, cita ni marca usa la fuente de autor.

**The Projects Lead Rule.** Por debajo del nombre y de los títulos de sección, nada supera al nombre del proyecto activo (clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem) / 600). El trío de enfoque del perfil comparte su techo y no debe rebasarlo; los grupos de conocimientos quedan en Body.

**The No-Caps Rule.** Los rótulos se distinguen por peso (500–600) y color, en minúscula y con tracking 0; no hay versalitas, mayúsculas espaciadas ni rótulos encima de un titular.

## Layout

Una columna contenida y centrada: `--page-max-width` de 68rem con margen lateral fluido (`page-gutter`). Espaciado en escala de 4px (`space-1` a `space-7`) y ritmo de sección fluido (`section`), aplicado como relleno inferior de cada sección; ninguna sección tiene fondo propio. Orden: Presentación → Perfil y conocimientos → Proyectos → Contacto.

**El carril.** Desde 48rem, la presentación y el perfil comparten una rejilla de dos columnas: un carril izquierdo (`rail`) y el contenido a su derecha, separados por `rail-gap`. Perfil coloca el título en el carril, alineado a la base con el contenido; en la presentación el carril lo ocupa la foto. En móvil todo es una sola columna.

- **Presentación:** en móvil, la foto 4:5 centrada (clamp(7rem, 4.5rem + 12vw, 9rem)) y debajo, centrados, el nombre, el rol con la ubicación en Small gris, la frase y las acciones. Desde 48rem, la foto ocupa todo el ancho del carril y un único bloque de texto (nombre, rol y ubicación, frase, acciones) queda a su derecha, alineado a la izquierda; foto y bloque se centran verticalmente entre sí con `align-items: center`, sin márgenes compensatorios. El encuadre de la foto se resuelve solo con CSS dentro del marco.
- **Perfil y conocimientos:** «Perfil» en el carril; a su derecha, el texto (máx. 40rem: «Sobre mí» en Body y dos notas grises en Label) y debajo los conocimientos. En móvil y tableta el trío de enfoque es una fila de tres columnas que nunca salta de línea (separación clamp(0.75rem, 4vw, 1.5rem)) encima de los grupos; desde 64rem se apila en vertical a la izquierda frente a los grupos (columna `auto` + resto, separación clamp(2.5rem, 1rem + 4vw, 5rem)). Los cuatro grupos forman una lista de definición 2×2 también en móvil. Separaciones cortas (`space-5`, `space-6` desde 48rem). El relleno inferior del perfil es algo menor que el de sección (clamp(2.75rem, 2rem + 3vw, 5rem)) porque el bloque termina en un enlace pequeño.
- **Proyectos:** solo el título «Proyectos», al inicio del contenedor y sin frase introductoria; debajo, la galería en un contenedor centrado de máx. 60rem con `container-type: inline-size`, de modo que todas sus medidas (cqw) se refieren a sí mismo. Bajo las capturas, una fila de navegación centrada y la ficha centrada de máx. 36rem.
- **Contacto:** en móvil, apilado: «¿Hablamos?», los enlaces en una fila que salta de línea y el formulario. Desde 48rem, dos columnas `2fr` / `3fr` separadas por `rail-gap` y alineadas arriba: a la izquierda el título con correo, GitHub y «Descargar CV» en lista vertical; a la derecha el formulario. Dentro del formulario, Email y Asunto comparten fila desde 40rem y Mensaje ocupa todo el ancho; separación `space-4` entre campos.

Puntos de corte observados: 40rem (galería de tableta, fila Email + Asunto), 48rem (carril y cierre en dos columnas), 64rem (galería de escritorio y conocimientos en dos columnas).

## Elevation & Depth

Sistema plano. La profundidad de la galería la dan la escala y la posición de las capturas, no las capas ni la opacidad. La única sombra de profundidad es de estado: la captura activa proyecta una sombra corta y difusa que entra y sale en 450ms al cambiar de proyecto. Todas las capturas llevan un contorno interior de 1px neutro (`rgb(32 32 32 / 0.14)`) para que una captura clara no se funda con el papel. El campo enfocado usa una sombra interior de 1px en tinta solo para engrosar su borde; no eleva nada.

### Shadow Vocabulary
- **Captura activa** (`box-shadow: 0 0.75rem 2rem -1rem rgb(32 32 32 / 0.3)`): solo bajo la captura del proyecto activo.
- **Borde de foco del campo** (`box-shadow: inset 0 0 0 1px` en tinta): solo en el campo enfocado, junto al borde de tinta; es trazo, no profundidad.

### Named Rules
**The No-Panel Rule.** Ninguna sección, bloque, ficha ni formulario lleva fondo, borde de caja ni sombra en reposo. La superficie solo aparece como fondo de carga de la foto y como respuesta de controles; el blanco de campo vive solo dentro de cada campo.

**The One Rule Rule.** Hay un único filete en toda la página: el borde superior de 1px del pie, en `line`. Las secciones y los bloques se separan con espacio, nunca con líneas.

## Shapes

Radios cortos con funciones fijas: `rounded.medium` (8px) para botones, campos del formulario, marco de la foto, capturas y el área pulsable de las capturas laterales; `rounded.small` (4px) para el anillo de foco global; `rounded.circle` solo para las flechas de la galería. Bordes siempre de 1px. Los iconos son SVG propios de 24px de caja con trazo 1.5 y extremos redondeados (chevrones de las flechas y de «Más herramientas»).

## Components

### Buttons
Clase compartida, sobria y de peso medio: los enlaces con forma de botón de la presentación (navegan o descargan) y el único `<button>` real, el envío del formulario.
- **Shape:** esquinas de 8px, alto mínimo 2.75rem, borde de 1px.
- **Primary:** fondo de tinta, texto invertido, tipografía Label. «Ver proyectos» y «Enviar mensaje».
- **Secondary:** transparente con borde gris de control; al pasar, borde de tinta y fondo de superficie. «Descargar CV».
- **Hover / Focus / Active:** color de fondo, texto y borde en 180ms; al pulsar baja 1px; foco con el anillo de tinta global.
- **Ocupado:** mientras se envía, el botón dice «Enviando…», lleva `aria-disabled="true"` (sigue enfocable), opacidad 0.7 y cursor de progreso.

### Text Links
- **Style:** subrayado de 1px separado 0.25em, en gris de control en reposo.
- **Hover / Focus:** el subrayado pasa a tinta y se separa a 0.35em en 180ms. Así funcionan el correo, GitHub, «Descargar CV» en contacto, el correo alternativo del aviso de error, «Visitar web», «Volver arriba» y «Más herramientas».

### Inputs / Fields
Campos claros de borde fino que comparten forma con los botones.
- **Style:** fondo `field`, borde de 1px en gris de control, radio de 8px, alto mínimo 2.75rem, relleno `space-2` × `space-3`, texto en Body con interlineado 1.5. Etiqueta visible encima en Label 500 (separación `space-1`); sin placeholders como etiqueta.
- **Mensaje:** `<textarea>` con alto mínimo 7rem (8.5rem desde 48rem), máximo 24rem, ampliable solo en vertical.
- **Hover:** el borde pasa a gris de texto.
- **Focus:** borde de tinta más sombra interior de 1px en tinta (borde de 2px en la práctica) y, con teclado, el anillo de tinta de 2px separado 2px. Transición de borde y sombra en 180ms.
- **Error:** `aria-invalid` pinta el borde en `error`; el mensaje va debajo en Small 500 rojo, enlazado con `aria-describedby`. Al enviar con errores, el foco va al primer campo inválido y cada error se revisa mientras se corrige.
- **Estado del envío:** junto al botón, una línea `role="status"` en Label gris («Enviando mensaje…», «Mensaje enviado. Gracias por escribir.»); si falla, un párrafo `role="alert"` en Label 500 rojo que ofrece el correo como alternativa. Lo escrito se conserva hasta que el servicio confirma el envío. Una casilla trampa oculta filtra bots.

### Gallery Navigation
- **Layout:** una sola fila centrada: flecha anterior · nombre del proyecto · flecha siguiente, agrupados (separación `space-3`, `space-5` desde 40rem).
- **Nombre:** todos los nombres se apilan en la misma celda de rejilla, así el hueco mide lo que el más largo y las flechas no se mueven al cambiar; solo el activo es visible. Un nombre largo pasa a dos líneas en pantallas estrechas.
- **Arrows:** círculo de 44×44 (2.75rem) con fondo de papel, borde gris de control y chevron SVG de 1.125rem. Al pasar, borde de tinta y fondo de superficie y el chevron se adelanta 2px en su dirección; al pulsar, escala 0.96.
- **Disabled:** `aria-disabled` en el primer o último proyecto, opacidad 0.3. Con un solo proyecto las flechas no existen.
- **Lector de pantalla:** un aviso `aria-live` oculto anuncia «Nombre, proyecto n de N» tras cada cambio; la posición del proyecto solo existe para lectores de pantalla.

### Project Gallery (componente distintivo)
Recibe la lista de proyectos como propiedad y funciona con cualquier cantidad: empieza en el proyecto central y, con uno solo, oculta las flechas. Pista horizontal propia con `scroll-snap` obligatorio centrado (`scroll-snap-stop: always`), sin barra visible y con relleno lateral que centra también la primera y la última. Anchos por contenedor: móvil 100cqw (una sola captura); desde 40rem la activa a 56cqw con laterales a escala 0.72; desde 64rem la activa a 42cqw con laterales a 0.64, las tres enteras.

Todas las capturas se muestran a opacidad completa y con su color original, sin filtros: la activa se distingue solo por su escala, su posición central y su sombra. Las laterales se escalan hacia la activa (`transform-origin` del lado de la activa) para que el hueco no crezca y, al pasar, se acercan 0.03 de escala. Cada captura lleva siempre montado un botón que la cubre y la activa; en la activa ese botón es `inert`. La escala se aplica a un marco interior, nunca a la caja que hace de destino del snap; cambia en 450ms con la curva de salida.

El cambio suave es una animación propia con `requestAnimationFrame` (450ms, salida cuártica) con el `scroll-snap` en pausa mientras dura; un toque o una rueda horizontal la cancelan y devuelven el encaje a la pista, mientras que la rueda vertical (recorrer la página con el puntero encima) no la interrumpe. Con movimiento reducido el salto es instantáneo. Al deslizar, el proyecto activo se decide cuando la pista se detiene (120ms sin desplazamiento); mientras corre la animación propia ese asentamiento se ignora, porque el proyecto ya está decidido.

La ficha bajo la navegación es compacta y centrada: una descripción en gris, aviso opcional en Small 500 y una fila con tecnologías («Vue 3 · TypeScript») y «Visitar web». Las fichas se apilan en la misma celda; solo la activa es visible y las inactivas son `inert`. La saliente (y el nombre saliente) se funden en 180ms; la entrante entra tras ella en 300ms con fundido y un desplazamiento horizontal de 0.75rem desde el sentido del avance, solo con movimiento permitido. Por debajo de 40rem solo existe la ficha activa, que entra sin retraso.

### Hero
Sin panel: nombre en Display, rol en Lead 600 con la ubicación en Small gris en la misma línea, frase en Lead gris y dos botones, todo en un solo bloque. Entrada escalonada de 450ms (subida de 8px y opacidad) con retrasos de 0 a 160ms; la foto no se desplaza, aparece con un leve acercamiento desde 0.97.

### Profile
«Perfil» en el carril. «Sobre mí» en Body y dos notas en Label gris (IA aplicada, idiomas). Trío de enfoque en Focus (fila de tres sin salto en móvil y tableta, columna desde 64rem), grupos 2×2 (rótulo Small gris, elementos en 500) y un `<details>` nativo «Más herramientas» con chevron SVG que gira 180° en 300ms; su contenido entra con un fundido corto.

### Contact
Cierre en dos partes. Intro: «¿Hablamos?» en Headline y las alternativas como enlaces de texto en 500 (correo, que puede partirse en pantallas muy estrechas, GitHub y «Descargar CV»), en fila en móvil y en lista vertical desde 48rem. Formulario: Email, Asunto y Mensaje (ver Inputs / Fields) y el botón primario «Enviar mensaje» con su línea de estado al lado. Sin panel ni filete; intro y formulario aparecen con la entrada suave común.

### Reveal
Aparición al entrar en pantalla (títulos y bloques del perfil, título de proyectos, intro y formulario de contacto): opacidad y subida de 0.5rem en 450ms. La clase que oculta solo la añade JavaScript si hay IntersectionObserver, el movimiento no está reducido y el elemento está por debajo de la ventana al cargar; lo que queda por encima se muestra al instante y antes de imprimir se muestra todo.

### Named Rules
**The Shared Control Rule.** Campos y botones son la misma familia: radio de 8px, borde de 1px, alto mínimo 2.75rem y foco en tinta. Un control nuevo hereda esas cuatro medidas antes de inventar otras.

**The Still Snap Target Rule.** La caja que actúa como destino de `scroll-snap` nunca se transforma; toda escala de la galería vive en un marco interior, para que el centrado nativo no se desplace.

**The Stable Slot Rule.** Lo que cambia con el proyecto activo (nombre y ficha) se apila en una sola celda de rejilla: el espacio mide lo que el elemento más largo y nada a su alrededor salta al cambiar.

**The Visible First Rule.** Ninguna aparición oculta lo que ya se ve al cargar: el estado oculto solo se aplica desde JavaScript, solo bajo la ventana y nunca con movimiento reducido o al imprimir.

## Do's and Don'ts

### Do:
- **Do** tomar todo color, espacio y tamaño de texto de las variables de `tokens.scss`; los tamaños de nombre de proyecto y del trío de enfoque son los únicos pasos documentados fuera de variable.
- **Do** alinear la presentación y el perfil con el carril desde 48rem: foto o título en `rail`, contenido a su derecha; el cierre usa su rejilla 2fr/3fr con la misma separación `rail-gap`.
- **Do** marcar foco (2px en tinta; separación 3px y radio 4px en el anillo global, 2px en los campos), subrayados activos y selección en tinta.
- **Do** dar a cada campo una etiqueta visible, su error debajo enlazado con `aria-describedby` y el borde en `error` solo mientras es inválido.
- **Do** separar secciones y bloques con espacio; el único filete es el del pie.
- **Do** presentar las capturas a su proporción real, a opacidad y color completos, con radio de 8px y contorno neutro al 14 %, sin marcos, filtros ni recortes.
- **Do** escalar un marco interior de la captura y dejar intacta la caja que hace de destino de `scroll-snap`.
- **Do** dibujar los iconos como SVG propios con trazo 1.5 y extremos redondeados.
- **Do** usar 180ms para respuestas de controles, 300ms para contenido que entra y 450ms para entradas y cambios de la galería, con `cubic-bezier(0.16, 1, 0.3, 1)` en lo que se mueve.
- **Do** animar solo desde un estado visible: el contenido debe verse sin JavaScript, con `prefers-reduced-motion: reduce` y si ya está en pantalla al cargar.

### Don't:
- **Don't** usar Libron fuera del nombre de la presentación ni declarar o sintetizar otros pesos.
- **Don't** introducir un color de acento, ni para foco ni para estados; ni usar `error` para nada que no sea un fallo.
- **Don't** dejar que ningún texto bajo los títulos de sección supere al nombre del proyecto activo.
- **Don't** distinguir la captura activa con opacidad, filtros o desaturación; solo escala, posición y su sombra.
- **Don't** poner secciones, fichas, bloques o el formulario sobre paneles de superficie, con borde de caja o con sombra.
- **Don't** añadir filetes entre secciones o bloques; el pie es el único.
- **Don't** añadir `box-shadow` fuera de la captura activa de la galería y del borde interior de 1px del campo enfocado.
- **Don't** añadir cabecera fija ni menú; la página empieza en la presentación.
- **Don't** introducir librerías de animación, scroll secuestrado ni parallax; la galería usa el desplazamiento nativo con `scroll-snap` y su única animación propia es el centrado de 450ms, cancelable por el usuario.
