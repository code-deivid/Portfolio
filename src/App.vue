<script setup lang="ts">
import ContactSection from '@/components/ContactSection.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProfileSection from '@/components/ProfileSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { projects } from '@/data/projects'
</script>

<template>
  <!-- Sin cabecera: la página empieza en la presentación, que es lo primero que se enfoca. -->
  <main id="contenido">
    <HeroSection />
    <ProfileSection />
    <ProjectsSection :projects="projects" />
    <ContactSection />
  </main>
  <SiteFooter />
</template>
