<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Project } from '@/data/projects'
import { vReveal } from '@/directives/reveal'

/*
 * Galería de proyectos. Funciona con cualquier cantidad: todo se calcula a partir de la
 * lista recibida. Un único estado, `activeIndex`, decide a la vez qué captura está en el
 * centro, qué ficha se muestra y el aviso para lectores de pantalla.
 *
 * Formas de cambiar de proyecto: pulsar una captura lateral, los botones anterior y
 * siguiente, las flechas del teclado (solo con el foco dentro de la galería) o deslizar
 * en el móvil (desplazamiento nativo con scroll-snap: al detenerse, la captura centrada pasa
 * a ser la activa). Sin reproducción automática ni vuelta infinita.
 *
 * Recursos: una sola animación de desplazamiento a la vez (`scrollAnimation`), un único
 * temporizador de asentamiento y un ResizeObserver; todos se cancelan al desmontar.
 */

const props = defineProps<{ projects: Project[] }>()

const projectCount = computed(() => props.projects.length)
const hasSeveralProjects = computed(() => projectCount.value > 1)

/** Al cargar se activa el proyecto central, para que haya vecinos a ambos lados. */
const activeIndex = ref(Math.max(0, Math.floor((props.projects.length - 1) / 2)))
/** Sentido del último cambio: la ficha nueva entra desde ese lado. */
const direction = ref<'forward' | 'backward'>('forward')
/** Aviso para lectores de pantalla; vacío hasta el primer cambio. No se muestra. */
const announcement = ref('')

const galleryElement = ref<HTMLElement | null>(null)
const trackElement = ref<HTMLElement | null>(null)
const slideElements: (HTMLElement | null)[] = []
const detailHeadings: (HTMLElement | null)[] = []

const isFirstActive = computed(() => activeIndex.value === 0)
const isLastActive = computed(() => activeIndex.value === projectCount.value - 1)

function srcsetFor(project: Project): string {
  return project.image.sources.map((source) => `${source.src} ${source.width}w`).join(', ')
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

let scrollAnimation = 0

/** Detiene la animación de desplazamiento en curso y devuelve el encaje a la pista. */
function stopScrollAnimation() {
  if (!scrollAnimation) return
  cancelAnimationFrame(scrollAnimation)
  scrollAnimation = 0
  if (trackElement.value) trackElement.value.style.scrollSnapType = ''
}

/**
 * Desplaza la pista para dejar la captura indicada en el centro del contenedor.
 *
 * El movimiento suave es una animación propia (450 ms, salida suave) y no
 * `scrollTo({ behavior: 'smooth' })`: Chrome cancela ese desplazamiento nativo cuando
 * cambia el estilo de la ficha o del nombre mientras la galería está en pantalla.
 * Durante la animación el encaje queda en pausa para que no compita con ella.
 */
function centerSlide(index: number, behavior: ScrollBehavior) {
  const track = trackElement.value
  const slide = slideElements[index]
  if (!track || !slide) return
  const maxLeft = track.scrollWidth - track.clientWidth
  const target = Math.min(
    Math.max(slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, 0),
    maxLeft,
  )

  stopScrollAnimation()
  const start = track.scrollLeft
  const distance = target - start
  if (behavior !== 'smooth' || Math.abs(distance) < 1) {
    track.scrollLeft = target
    return
  }

  track.style.scrollSnapType = 'none'
  const startTime = performance.now()
  const duration = 450
  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 4)
    track.scrollLeft = start + distance * eased
    if (progress < 1) {
      scrollAnimation = requestAnimationFrame(step)
    } else {
      scrollAnimation = 0
      track.style.scrollSnapType = ''
    }
  }
  scrollAnimation = requestAnimationFrame(step)
}

// Si el foco estaba dentro de la galería y su elemento desaparece (la captura pulsada
// deja de ser un botón, o el enlace de la ficha anterior se desactiva), pasa al nombre
// del nuevo proyecto.
let galleryHadFocus = false

/** Cambia el proyecto activo y actualiza con él el aviso y, si hace falta, el foco. */
function setActiveProject(index: number) {
  if (index === activeIndex.value) return
  direction.value = index > activeIndex.value ? 'forward' : 'backward'
  activeIndex.value = index
  const project = props.projects[index]
  if (project) {
    announcement.value = `${project.name}, proyecto ${index + 1} de ${projectCount.value}`
  }

  nextTick(() => {
    const focused = document.activeElement
    const focusWasLost =
      !focused ||
      focused === document.body ||
      !galleryElement.value?.contains(focused) ||
      Boolean(focused.closest('[inert]'))
    if (focusWasLost && galleryHadFocus) detailHeadings[index]?.focus({ preventScroll: true })
  })
}

function selectProject(index: number) {
  const targetIndex = Math.min(Math.max(index, 0), projectCount.value - 1)
  galleryHadFocus = Boolean(galleryElement.value?.contains(document.activeElement))
  setActiveProject(targetIndex)
  centerSlide(targetIndex, prefersReducedMotion() ? 'auto' : 'smooth')
}

// Al deslizar, el proyecto activo se decide cuando la pista se detiene: así una
// transición programada que pasa por otras capturas no cambia la selección a medio camino.
let scrollSettleTimer: number | undefined

function findCenteredSlide(): number {
  const track = trackElement.value
  if (!track) return activeIndex.value
  const trackCenter = track.scrollLeft + track.clientWidth / 2
  let closestIndex = activeIndex.value
  let closestDistance = Infinity
  slideElements.forEach((slide, index) => {
    if (!slide) return
    const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - trackCenter)
    if (distance < closestDistance) {
      closestDistance = distance
      closestIndex = index
    }
  })
  return closestIndex
}

function handleTrackScroll() {
  window.clearTimeout(scrollSettleTimer)
  scrollSettleTimer = window.setTimeout(() => {
    // Durante una animación propia el proyecto ya está decidido: si el navegador va lento y
    // entre dos fotogramas pasan más de 120 ms, no se elige una captura intermedia.
    if (scrollAnimation) return
    galleryHadFocus = Boolean(galleryElement.value?.contains(document.activeElement))
    setActiveProject(findCenteredSlide())
  }, 120)
}

// La rueda solo interrumpe el movimiento si desplaza en horizontal: recorrer la página en
// vertical con el puntero sobre la galería no debe cortar la transición.
function handleTrackWheel(event: WheelEvent) {
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stopScrollAnimation()
}

// Las flechas solo actúan con el foco dentro de la galería (el evento nace aquí).
function handleKeydown(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || !hasSeveralProjects.value) return
  const keyTargets: Record<string, number> = {
    ArrowLeft: activeIndex.value - 1,
    ArrowRight: activeIndex.value + 1,
    Home: 0,
    End: projectCount.value - 1,
  }
  const targetIndex = keyTargets[event.key]
  if (targetIndex === undefined) return
  event.preventDefault()
  selectProject(targetIndex)
}

// Centra el proyecto inicial antes de pintar y lo mantiene centrado si cambia el ancho.
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  centerSlide(activeIndex.value, 'auto')
  resizeObserver = new ResizeObserver(() => centerSlide(activeIndex.value, 'auto'))
  if (trackElement.value) resizeObserver.observe(trackElement.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.clearTimeout(scrollSettleTimer)
  stopScrollAnimation()
})
</script>

<template>
  <section
    v-if="projects.length"
    id="proyectos"
    class="projects page-container"
    aria-labelledby="projects-title"
  >
    <h2 id="projects-title" v-reveal class="projects__title section-heading">Proyectos</h2>

    <div
      ref="galleryElement"
      class="gallery"
      :class="{ 'gallery--single': !hasSeveralProjects }"
      role="region"
      aria-roledescription="galería"
      aria-label="Galería de proyectos"
      @keydown="handleKeydown"
    >
      <!-- Capturas: la activa en el centro; las laterales son botones que la seleccionan. -->
      <div
        ref="trackElement"
        class="gallery__track"
        @scroll.passive="handleTrackScroll"
        @touchstart.passive="stopScrollAnimation"
        @wheel.passive="handleTrackWheel"
      >
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          :ref="(element) => (slideElements[index] = element as HTMLElement | null)"
          class="gallery__slide"
          :class="{
            'is-active': index === activeIndex,
            'is-before': index < activeIndex,
            'is-after': index > activeIndex,
          }"
          role="group"
          aria-roledescription="proyecto"
          :aria-label="project.name"
        >
          <!-- El marco interior es el que se reduce: la caja de la captura (punto de anclaje
               del scroll-snap) no cambia nunca, así el centrado no se desvía al animar. -->
          <div class="gallery__frame">
            <img
              class="gallery__screenshot"
              :src="project.image.sources[0]?.src"
              :srcset="srcsetFor(project)"
              sizes="(min-width: 64rem) 28rem, (min-width: 40rem) 56vw, 92vw"
              :width="project.image.width"
              :height="project.image.height"
              :alt="project.image.alt"
              loading="lazy"
              decoding="async"
            />
            <!-- Siempre presente (la activa lo desactiva con `inert`): insertar un botón
                 dentro de la pista anula en Chrome el desplazamiento suave en curso. -->
            <button
              type="button"
              class="gallery__select"
              :inert="index === activeIndex"
              @click="selectProject(index)"
            >
              <span class="visually-hidden">Mostrar {{ project.name }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Navegación compacta: anterior · nombre · siguiente. Los nombres están apilados en
           la misma celda, así el hueco mide lo que el más largo y las flechas no saltan. -->
      <div class="gallery__nav">
        <button
          v-if="hasSeveralProjects"
          type="button"
          class="gallery__arrow"
          aria-label="Proyecto anterior"
          :aria-disabled="isFirstActive"
          @click="!isFirstActive && selectProject(activeIndex - 1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M14.5 6 8.5 12l6 6" />
          </svg>
        </button>

        <div class="gallery__names" :data-direction="direction">
          <h3
            v-for="(project, index) in projects"
            :id="`project-${project.id}`"
            :key="project.id"
            :ref="(element) => (detailHeadings[index] = element as HTMLElement | null)"
            class="gallery__name"
            :class="{ 'is-active': index === activeIndex }"
            :aria-hidden="index !== activeIndex"
            tabindex="-1"
          >
            {{ project.name }}
          </h3>
        </div>

        <button
          v-if="hasSeveralProjects"
          type="button"
          class="gallery__arrow gallery__arrow--next"
          aria-label="Proyecto siguiente"
          :aria-disabled="isLastActive"
          @click="!isLastActive && selectProject(activeIndex + 1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m9.5 6 6 6-6 6" />
          </svg>
        </button>
      </div>

      <!-- Fichas apiladas en la misma celda: la altura es la de la más larga y no salta
           al cambiar. Las inactivas son `inert`: ni se ven, ni se leen, ni reciben foco. -->
      <div class="gallery__details" :data-direction="direction">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="gallery__detail"
          :class="{ 'is-active': index === activeIndex }"
          :inert="index !== activeIndex"
          :aria-labelledby="`project-${project.id}`"
        >
          <p class="gallery__description">{{ project.description }}</p>
          <p v-if="project.notice" class="gallery__notice">
            {{ project.notice
            }}<template v-if="project.noticeDetail">. {{ project.noticeDetail }}</template>
          </p>
          <p class="gallery__meta">
            <span class="gallery__technologies">
              <span class="visually-hidden">Tecnologías: </span
              >{{ project.technologies.join(' · ') }}
            </span>
            <a class="gallery__link text-link" :href="project.url" target="_blank" rel="noopener">
              Visitar web <span class="link-arrow" aria-hidden="true">↗</span>
              <span class="visually-hidden"
                >de {{ project.name }} (se abre en una pestaña nueva)</span
              >
            </a>
          </p>
        </article>
      </div>

      <p class="visually-hidden" aria-live="polite">{{ announcement }}</p>
    </div>
  </section>
</template>

<style scoped lang="scss">
.projects {
  padding-bottom: var(--space-section);
}

.projects__title {
  margin-bottom: var(--space-3);
}

// La galería es un contenedor centrado de ancho máximo. Todas sus medidas se calculan
// sobre su propio ancho (cqw), nunca sobre la cantidad de proyectos: la captura activa
// coincide siempre con el centro y se ven los vecinos que caben.
.gallery {
  container-type: inline-size;
  max-width: 60rem;
  margin-inline: auto;

  // Móvil: una captura a todo el ancho del contenedor; las vecinas se ven al deslizar.
  --slide-width: 100cqw;
  --side-scale: 1;
  --slide-gap: var(--space-4);

  // Tableta: la activa ocupa el 56 % y asoma la mitad de cada vecina.
  @media (min-width: 40rem) {
    --slide-width: 56cqw;
    --side-scale: 0.72;
  }

  // Escritorio: la activa al 42 % y una vecina entera a cada lado, al 64 %. El borde
  // exterior de cada vecina queda en 21 % + gap + 26,9 % < 50 % del contenedor; las
  // siguientes quedan fuera y aparecen al avanzar.
  @media (min-width: 64rem) {
    --slide-width: 42cqw;
    --side-scale: 0.64;
  }
}

// La pista solo se desplaza dentro de la galería: no hay tira de imágenes fuera de la página.
.gallery__track {
  // Referencia de `offsetLeft` de las capturas: el centrado se calcula sobre la pista.
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--slide-gap);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  // El relleno permite centrar también la primera y la última captura.
  padding: var(--space-3) calc((100cqw - var(--slide-width)) / 2) var(--space-5);
  // Sin barra visible: hay botones, capturas pulsables, teclado y gesto para moverse.
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.gallery__slide {
  flex: none;
  width: var(--slide-width);
  scroll-snap-align: center;
  scroll-snap-stop: always;
}

.gallery__frame {
  position: relative;
  // Todas las capturas a opacidad completa y con sus colores: la activa se distingue
  // solo por escala y posición (centrada, con sombra).
  transform: scale(var(--side-scale));
  transition:
    transform var(--duration-long) var(--ease-out),
    transform-origin var(--duration-long) var(--ease-out);

  // Las laterales se reducen hacia la activa, para que el hueco entre capturas no crezca.
  .is-before > & {
    transform-origin: right center;
  }

  .is-after > & {
    transform-origin: left center;
  }

  // Al pasar por una lateral se acerca un poco: indica que se puede elegir.
  .gallery__slide:hover:not(.is-active) > & {
    transform: scale(calc(var(--side-scale) + 0.03));
  }

  .is-active > & {
    transform: none;
  }
}

// Las capturas mantienen su proporción real (16:10), sin recortes ni marcos.
.gallery__screenshot {
  width: 100%;
  border-radius: var(--radius-medium);
  // Borde neutro muy sutil: separa del fondo las capturas blancas (WeLoveFonts).
  outline: 1px solid rgb(32 32 32 / 0.14);
  outline-offset: -1px;
  transition: box-shadow var(--duration-long) var(--ease-out);

  .is-active & {
    box-shadow: 0 0.75rem 2rem -1rem rgb(32 32 32 / 0.3);
  }
}

// Botón que cubre la captura lateral entera.
.gallery__select {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-medium);
  background: none;
  cursor: pointer;

  .is-active & {
    cursor: default;
  }
}

// Anterior · nombre · siguiente, juntos y centrados. Las flechas miden 44 px.
.gallery__nav {
  --arrow-size: 2.75rem;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-4);

  @media (min-width: 40rem) {
    gap: var(--space-5);
  }
}

// Todos los nombres en la misma celda: el ancho es el del más largo, así las flechas no
// cambian de sitio. En pantallas estrechas un nombre largo pasa a dos líneas.
.gallery__names {
  display: grid;
  min-width: 0;
  text-align: center;
}

.gallery__name {
  grid-area: 1 / 1;
  align-self: center;
  visibility: hidden;
  opacity: 0;
  font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem);
  letter-spacing: -0.025em;
  transition:
    opacity var(--duration-short) ease,
    visibility 0s linear var(--duration-short);

  &.is-active {
    visibility: visible;
    opacity: 1;
    transition: visibility 0s;

    @media (prefers-reduced-motion: no-preference) {
      animation: detail-in var(--duration-medium) var(--ease-out) var(--duration-short) both;
    }
  }

  [data-direction='backward'] > & {
    --enter-shift: -0.75rem;
  }

  &:focus-visible {
    outline-offset: 4px;
  }
}

.gallery__arrow {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--arrow-size);
  height: var(--arrow-size);
  padding: 0;
  border: 1px solid var(--color-line-strong);
  border-radius: 50%;
  background: var(--color-background);
  cursor: pointer;
  transition:
    background-color var(--duration-short) ease,
    border-color var(--duration-short) ease,
    opacity var(--duration-short) ease,
    transform var(--duration-short) var(--ease-out);

  svg {
    width: 1.125rem;
    height: 1.125rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform var(--duration-short) var(--ease-out);
  }

  &:hover:not([aria-disabled='true']) {
    border-color: var(--color-text);
    background: var(--color-surface);
  }

  &:active:not([aria-disabled='true']) {
    transform: scale(0.96);
  }

  // La flecha se adelanta hacia donde lleva, como la de los enlaces externos.
  &:hover:not([aria-disabled='true']) svg {
    transform: translateX(-2px);
  }

  &--next:hover:not([aria-disabled='true']) svg {
    transform: translateX(2px);
  }

  &[aria-disabled='true'] {
    opacity: 0.3;
    cursor: default;
  }
}

.gallery__details {
  display: grid;
  max-width: 36rem;
  margin-inline: auto;
  text-align: center;
}

// Todas las fichas ocupan la misma celda; solo la activa es visible. La saliente se funde
// y la nueva entra desde el lado hacia el que se avanza, cuando la anterior ya ha salido.
.gallery__detail {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  visibility: hidden;
  opacity: 0;
  transition:
    opacity var(--duration-short) ease,
    visibility 0s linear var(--duration-short);

  [data-direction='backward'] > & {
    --enter-shift: -0.75rem;
  }

  &.is-active {
    visibility: visible;
    opacity: 1;
    transition: visibility 0s;

    // Solo con movimiento permitido: con movimiento reducido la ficha cambia al instante.
    @media (prefers-reduced-motion: no-preference) {
      animation: detail-in var(--duration-medium) var(--ease-out) var(--duration-short) both;
    }
  }

  // Móvil: solo existe la ficha activa, así no queda reservado el alto de la más larga
  // (las capturas y las flechas no se mueven: están encima).
  @media (max-width: 39.99rem) {
    &:not(.is-active) {
      display: none;
    }

    &.is-active {
      animation-delay: 0ms;
    }
  }
}

@keyframes detail-in {
  from {
    opacity: 0;
    transform: translateX(var(--enter-shift, 0.75rem));
  }
}

.gallery__description {
  margin-top: var(--space-2);
  color: var(--color-text-secondary);
}

.gallery__notice {
  margin-top: var(--space-2);
  font-size: var(--text-small);
  font-weight: 500;
}

.gallery__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: var(--space-1) var(--space-5);
  margin-top: var(--space-3);
  font-size: var(--text-small);
}

.gallery__technologies {
  color: var(--color-text-secondary);
}

.gallery__link {
  padding-block: var(--space-2);
  font-size: var(--text-label);
  font-weight: 600;
}
</style>
