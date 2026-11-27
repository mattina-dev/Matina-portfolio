<script setup lang="ts">
import { useTheme } from 'vuetify'
import { profile } from '~/data/portfolio'

const { theme, toggle } = useColorTheme()
const vuetifyTheme = useTheme()
const route = useRoute()

watch(theme, (value) => {
  vuetifyTheme.change(value === 'light' ? 'portfolioLight' : 'portfolioDark')
}, { immediate: true })

const navigation = [
  { label: 'Work', hash: '#work' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
]
</script>

<template>
  <v-app>
    <a class="portfolio-skip" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="site-shell site-header-inner">
        <NuxtLink class="site-brand" to="/">
          <span class="brand-mark" aria-hidden="true">MS<span>.</span></span>
          <span>{{ profile.name }}</span>
        </NuxtLink>
        <nav class="site-nav" aria-label="Main navigation">
          <NuxtLink v-for="item in navigation" :key="item.hash" :to="{ path: '/', hash: item.hash }"
            v-slot="{ href, navigate }" custom>
            <a :href="href" :aria-current="route.path === '/' && route.hash === item.hash ? 'location' : undefined"
              @click="navigate">{{ item.label }}</a>
          </NuxtLink>
        </nav>
        <div class="header-actions">
          <button class="theme-button" type="button" aria-label="Dark mode"
            :aria-pressed="theme === 'dark'" @click="toggle">
            <i :class="['mdi', theme === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night']" aria-hidden="true" />
          </button>
          <NuxtLink class="resume-button" to="/about">
            Résumé <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </header>

    <main id="main" tabindex="-1">
      <NuxtPage />
    </main>

    <footer class="site-footer">
      <div class="site-shell footer-inner">
        <NuxtLink class="site-brand" to="/">
          <span class="brand-mark" aria-hidden="true">MS<span>.</span></span>
          <span>{{ profile.name }}</span>
        </NuxtLink>
        <div class="footer-links">
          <a :href="profile.linkedin">LinkedIn <i class="mdi mdi-arrow-top-right" aria-hidden="true" /></a>
          <a :href="profile.github">GitHub <i class="mdi mdi-arrow-top-right" aria-hidden="true" /></a>
          <a :href="'mailto:' + profile.email">Email <i class="mdi mdi-arrow-top-right" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  </v-app>
</template>
