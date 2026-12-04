<script setup lang="ts">
import { computed } from 'vue'
import { cvDownloadName, cvUrl, profile } from '@/data/profile'

const photoSrcset = computed(() =>
  profile.photo.sources.map((source) => `${source.src} ${source.width}w`).join(', '),
)
</script>

<template>
  <section id="inicio" class="hero page-container" aria-labelledby="hero-title">
    <h1 id="hero-title" class="hero__name hero__enter">{{ profile.name }}</h1>

    <!-- Foto principal: sin carga diferida y con prioridad alta, es lo primero que se ve. -->
    <div class="hero__photo-frame hero__enter hero__enter--photo">
      <img
        class="hero__photo"
        :src="profile.photo.src"
        :srcset="photoSrcset"
        sizes="(min-width: 48rem) 22rem, 11rem"
        :width="profile.photo.width"
        :height="profile.photo.height"
        :alt="profile.photo.alt"
        fetchpriority="high"
        decoding="async"
      />
    </div>

    <div class="hero__body">
      <p class="hero__role hero__enter" style="--enter-delay: 80ms">
        {{ profile.role }}
        <span class="hero__location">{{ profile.location }}</span>
      </p>
      <p class="hero__summary hero__enter" style="--enter-delay: 120ms">{{ profile.summary }}</p>

      <div class="hero__actions hero__enter" style="--enter-delay: 160ms">
        <a class="action-link action-link--primary" href="#proyectos">Ver proyectos</a>
        <a
          v-if="cvUrl"
          class="action-link action-link--secondary"
          :href="cvUrl"
          :download="cvDownloadName"
        >
          Descargar CV <span class="visually-hidden">(PDF)</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
// Foto y nombre comparten la línea inferior: el nombre «se apoya» en la foto.
// Debajo, el texto arranca en la misma vertical que el nombre; desde tableta esa vertical
// es la del contenido de todas las secciones (la foto ocupa el carril).
.hero {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'photo name'
    'body body';
  align-items: end;
  gap: var(--space-5) var(--space-4);
  padding-block: clamp(2.5rem, 1.5rem + 4vw, 5.5rem) var(--space-section);

  @media (min-width: 48rem) {
    grid-template-columns: var(--rail) minmax(0, 1fr);
    grid-template-areas:
      'photo name'
      '. body';
    column-gap: var(--rail-gap);
    row-gap: var(--space-5);
  }
}

// Libron solo aquí: el nombre es el único texto con la fuente de autor.
.hero__name {
  grid-area: name;
  // La línea de base queda casi a ras del borde inferior de la foto.
  margin-bottom: -0.12em;
  font-family: var(--font-display);
  font-size: var(--text-name);
  font-weight: 400;
  font-synthesis: none;
  line-height: 0.95;
  letter-spacing: -0.025em;
}

.hero__body {
  grid-area: body;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero__role {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-3);
  font-size: var(--text-lead);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.hero__location {
  color: var(--color-text-secondary);
  font-size: var(--text-small);
  font-weight: 400;
  letter-spacing: 0;
}

.hero__summary {
  max-width: 32rem;
  margin-top: var(--space-1);
  color: var(--color-text-secondary);
  font-size: var(--text-lead);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-5);
}

// Encuadre solo con CSS: la foto original no se edita ni se deforma; se amplía de
// forma proporcional dentro de un marco 4:5 y se desplaza para centrar la cara,
// sin techo ni teclado.
.hero__photo-frame {
  grid-area: photo;
  position: relative;
  overflow: hidden;
  width: clamp(5.5rem, 3.5rem + 9vw, 7.5rem);
  aspect-ratio: 4 / 5;
  border-radius: var(--radius-medium);
  background: var(--color-surface);

  @media (min-width: 48rem) {
    width: 100%;
  }
}

.hero__photo {
  position: absolute;
  top: -40%;
  left: -41%;
  width: 152%;
  max-width: none;
  height: auto;
}

// Entrada breve y escalonada. El contenido es visible por defecto: la animación
// solo existe si el usuario no ha pedido reducir el movimiento y no depende de JS.
@media (prefers-reduced-motion: no-preference) {
  .hero__enter {
    animation: hero-rise var(--duration-long) var(--ease-out) var(--enter-delay, 0ms) both;
  }

  // La foto aparece con un leve acercamiento en lugar de desplazarse.
  .hero__enter--photo {
    animation-name: hero-photo;
    animation-delay: 40ms;
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@keyframes hero-photo {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
}
</style>
