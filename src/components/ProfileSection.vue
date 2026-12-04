<script setup lang="ts">
import { profile } from '@/data/profile'
import { aiUsage, focusSkills, moreTools, skillGroups } from '@/data/skills'
import { vReveal } from '@/directives/reveal'

const languagesLine = profile.spokenLanguages
  .map((language) => `${language.name} ${language.level.toLowerCase()}`)
  .join(' · ')
</script>

<template>
  <section id="perfil" class="profile page-container rail-layout" aria-labelledby="profile-title">
    <h2 id="profile-title" v-reveal class="section-heading">Perfil</h2>

    <div class="profile__body">
      <div v-reveal class="profile__intro">
        <p class="profile__about">{{ profile.about }}</p>
        <p class="profile__note">{{ aiUsage }}</p>
        <p class="profile__note">
          <span class="visually-hidden">Idiomas: </span>{{ languagesLine }}
        </p>
      </div>

      <!-- Conocimientos: el enfoque principal en grande a un lado y, al otro, el índice
           de grupos. En móvil, uno debajo del otro. -->
      <div v-reveal class="profile__skills">
        <h3 class="visually-hidden">Conocimientos</h3>
        <ul class="profile__focus" aria-label="Enfoque principal">
          <li v-for="skill in focusSkills" :key="skill">{{ skill }}</li>
        </ul>

        <div class="profile__index">
          <dl class="profile__groups">
            <div v-for="group in skillGroups" :key="group.category" class="profile__group">
              <dt>{{ group.category }}</dt>
              <dd>{{ group.items.join(', ') }}</dd>
            </div>
          </dl>

          <!-- Desplegable nativo: accesible con teclado y lector de pantalla sin JS. -->
          <details class="profile__more">
            <summary>
              Más herramientas
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m6 9.5 6 6 6-6" />
              </svg>
            </summary>
            <p>{{ moreTools.join(', ') }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.profile {
  // Algo menos de aire que entre las demás secciones: el bloque termina en un enlace pequeño
  // («Más herramientas») y el hueco hasta «Proyectos» se percibía mayor.
  padding-bottom: clamp(2.75rem, 2rem + 3vw, 5rem);
}

.profile__body {
  display: grid;
  gap: var(--space-5);

  @media (min-width: 48rem) {
    gap: var(--space-6);
  }
}

.profile__intro {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  max-width: 40rem;
}

.profile__about {
  margin-bottom: var(--space-2);
}

.profile__note {
  color: var(--color-text-secondary);
  font-size: var(--text-label);
}

// Composición propia: el enfoque, apilado y grande, frente al índice de grupos.
.profile__skills {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 64rem) {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    column-gap: clamp(2.5rem, 1rem + 4vw, 5rem);
  }
}

// Vue 3, TypeScript y JavaScript: la escala más alta del bloque, sin explicaciones.
// En móvil, siempre en una sola fila de tres (rejilla sin salto de línea; tamaño y separación
// fluidos para que quepan desde 320 px). Desde 64rem, apilados junto a los grupos.
.profile__focus {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  column-gap: clamp(0.75rem, 4vw, 1.5rem);
  // Nunca por encima del nombre del proyecto activo (clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)).
  font-size: min(clamp(1.25rem, 1.05rem + 1vw, 1.75rem), clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem));
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  white-space: nowrap;

  @media (min-width: 64rem) {
    grid-template-columns: auto;
    row-gap: var(--space-2);
  }
}

// Cuatro grupos en dos columnas, también en móvil: la categoría encima, en pequeño.
.profile__groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3) var(--space-5);
}

.profile__group {
  dt {
    color: var(--color-text-secondary);
    font-size: var(--text-small);
  }

  dd {
    font-weight: 500;
    line-height: 1.45;
  }
}

.profile__more {
  margin-top: var(--space-2);

  summary {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 2.75rem;
    font-size: var(--text-label);
    font-weight: 500;
    cursor: pointer;
    list-style: none;
    text-decoration-line: underline;
    text-decoration-color: var(--color-line-strong);
    text-decoration-thickness: 1px;
    text-underline-offset: 0.25em;
    transition:
      text-decoration-color var(--duration-short) ease,
      text-underline-offset var(--duration-short) var(--ease-out);

    &::-webkit-details-marker {
      display: none;
    }

    // Mismo gesto que el resto de enlaces de texto.
    &:hover,
    &:focus-visible {
      text-decoration-color: var(--color-text);
      text-underline-offset: 0.35em;
    }
  }

  svg {
    width: 1rem;
    height: 1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform var(--duration-medium) var(--ease-out);
  }

  &[open] svg {
    transform: rotate(180deg);
  }

  p {
    color: var(--color-text-secondary);
    font-size: var(--text-label);
  }
}

// El contenido del desplegable aparece con un fundido corto.
@media (prefers-reduced-motion: no-preference) {
  .profile__more[open] p {
    animation: tools-in var(--duration-medium) var(--ease-out);
  }
}

@keyframes tools-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}
</style>
