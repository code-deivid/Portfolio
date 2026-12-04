<script setup lang="ts">
import { profile } from '@/data/profile'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer page-container">
    <p>© {{ currentYear }} {{ profile.name }} · {{ profile.brand }}</p>
    <a class="text-link" href="#inicio">Volver arriba</a>
  </footer>
</template>

<style scoped lang="scss">
.site-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-5);
  padding-block: var(--space-5);
  border-top: 1px solid var(--color-line);
  color: var(--color-text-secondary);
  font-size: var(--text-small);
}
</style>
