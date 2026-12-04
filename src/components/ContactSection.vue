<script setup lang="ts">
import { computed } from 'vue'
import { cvDownloadName, cvUrl, profile } from '@/data/profile'
import { vReveal } from '@/directives/reveal'

// Perfiles externos: solo se muestran los que tienen una URL verificada.
const externalProfiles = computed(() =>
  [
    { label: 'GitHub', url: profile.githubUrl },
    { label: 'LinkedIn', url: profile.linkedinUrl },
  ].filter((externalProfile): externalProfile is { label: string; url: string } =>
    Boolean(externalProfile.url),
  ),
)
</script>

<template>
  <section id="contacto" v-reveal class="contact page-container rail-layout" aria-labelledby="contact-title">
    <h2 id="contact-title" class="section-heading">¿Hablamos?</h2>

    <ul class="contact__links">
      <li v-if="profile.email">
        <a class="contact__email text-link" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      </li>
      <li v-for="externalProfile in externalProfiles" :key="externalProfile.label">
        <a class="text-link" :href="externalProfile.url" target="_blank" rel="noopener">
          {{ externalProfile.label }} <span class="link-arrow" aria-hidden="true">↗</span>
          <span class="visually-hidden">(se abre en una pestaña nueva)</span>
        </a>
      </li>
      <li v-if="cvUrl">
        <a class="text-link" :href="cvUrl" :download="cvDownloadName">
          Descargar CV <span class="visually-hidden">(PDF)</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
// Un cierre sencillo: la pregunta y, en la misma línea en escritorio, los canales.
// Un cierre sencillo: la pregunta en el carril y los canales en la línea del contenido.
.contact {
  padding-bottom: var(--space-section);
}

.contact__links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-5);
  font-weight: 500;

  a {
    display: inline-block;
    padding-block: var(--space-2);
  }
}

.contact__email {
  font-size: var(--text-lead);
  // Las direcciones largas pueden partirse en pantallas muy estrechas.
  overflow-wrap: anywhere;
}
</style>
