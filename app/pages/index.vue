<script setup lang="ts">
import ContactMe from '../../components/contactMe.vue'
import portrait from '~/assets/matina-portrait.jpg'
import { experience, profile, projects, skills } from '~/data/portfolio'

const projectRow = useTemplateRef<HTMLElement>('projectRow')
const canGoBack = ref(false)
const canGoForward = ref(false)
let rowObserver: ResizeObserver | undefined

function updateProjectControls() {
  const row = projectRow.value
  if (!row) return
  canGoBack.value = row.scrollLeft > 2
  canGoForward.value = row.scrollLeft + row.clientWidth < row.scrollWidth - 2
}

function scrollProjects(direction: -1 | 1) {
  const row = projectRow.value
  if (!row || !(direction === -1 ? canGoBack.value : canGoForward.value)) return
  const first = row.children[0] as HTMLElement
  const second = row.children[1] as HTMLElement
  row.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
}

onMounted(() => {
  if (!projectRow.value) return
  rowObserver = new ResizeObserver(updateProjectControls)
  rowObserver.observe(projectRow.value)
  updateProjectControls()
})
onBeforeUnmount(() => rowObserver?.disconnect())

const coreStack = [
  { label: 'Vue.js', icon: 'mdi-vuejs' },
  { label: 'React', icon: 'mdi-react' },
  { label: 'TypeScript', icon: 'mdi-language-typescript' },
  { label: 'Nuxt', icon: 'mdi-nuxt' },
  { label: 'WebSockets', icon: 'mdi-swap-horizontal' },
]
</script>

<template>
  <div class="portfolio-home">
    <section class="portfolio-hero" aria-labelledby="hero-title">
      <HeroBackground />
      <div class="site-shell hero-layout">
        <div class="hero-copy">
          <p class="portfolio-label hero-role">{{ profile.role }}</p>
          <h1 id="hero-title">Matina <span>Safaei</span></h1>
          <p class="hero-intro">I lead a development team and build dashboards and real-time trading tools with React, Vue, and TypeScript.</p>
          <div class="portfolio-actions">
            <NuxtLink class="portfolio-button portfolio-button-primary" to="/#work">
              Explore my work <i class="mdi mdi-arrow-down" aria-hidden="true" />
            </NuxtLink>
            <a class="portfolio-button" :href="profile.resume" download>
              Download résumé <i class="mdi mdi-download-outline" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure class="portrait-panel">
          <div class="portrait-frame">
            <img :src="portrait" alt="Portrait of Matina Safaei" width="1170" height="2532" fetchpriority="high" />
          </div>
          <figcaption class="portrait-caption">
            <span class="portfolio-label">Currently at</span>
            <strong>Saba Holding</strong>
          </figcaption>
        </figure>
      </div>
    </section>

    <div class="stack-band">
      <div class="site-shell stack-inner">
        <p class="portfolio-label">Core stack</p>
        <ul>
          <li v-for="tool in coreStack" :key="tool.label">
            <i :class="['mdi', tool.icon]" aria-hidden="true" /> {{ tool.label }}
          </li>
        </ul>
      </div>
    </div>

    <section id="work" class="site-shell portfolio-section" aria-labelledby="work-title">
      <div class="work-heading">
        <div class="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>Production projects and a hands-on demo of how I handle streaming market data.</p>
        </div>
        <div class="project-controls">
          <button type="button" class="theme-button" aria-label="Previous projects" aria-controls="project-row"
            :aria-disabled="!canGoBack" @click="scrollProjects(-1)">
            <i class="mdi mdi-arrow-left" aria-hidden="true" />
          </button>
          <button type="button" class="theme-button" aria-label="Next projects" aria-controls="project-row"
            :aria-disabled="!canGoForward" @click="scrollProjects(1)">
            <i class="mdi mdi-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="project-row" ref="projectRow" class="project-row" role="region" aria-label="Project gallery"
        tabindex="0" @scroll.passive="updateProjectControls"
        @keydown.left.self.prevent="scrollProjects(-1)" @keydown.right.self.prevent="scrollProjects(1)">
        <article v-for="project in projects" :key="project.title" class="work-card">
          <div class="work-image">
            <img :src="project.image" :alt="project.alt" width="1200" height="600" loading="lazy" decoding="async" />
          </div>
          <div class="work-content">
            <p class="portfolio-label">{{ project.category }}</p>
            <h3>{{ project.title }}</h3>
            <p class="work-description">{{ project.description }}</p>
            <ul class="tech-list" aria-label="Technologies">
              <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
            </ul>
            <NuxtLink v-if="project.to" :to="project.to" class="work-link">
              Open trading demo <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
            </NuxtLink>
            <a v-else-if="project.href" :href="project.href" class="work-link">
              Visit Majara.io <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>

    <section id="experience" class="career-band" aria-labelledby="experience-title">
      <div class="site-shell portfolio-section career-layout">
        <div class="section-heading">
          <h2 id="experience-title">Experience</h2>
          <p>Frontend development across fintech, healthcare, education, and e-commerce.</p>
          <NuxtLink class="work-link" to="/about">
            View full résumé <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
          </NuxtLink>
        </div>
        <ol class="career-list">
          <li v-for="job in experience" :key="job.company">
            <div class="career-title">
              <h3>{{ job.company }}</h3>
              <span class="portfolio-label">{{ job.dates }}</span>
            </div>
            <p class="resume-role">{{ job.role }}</p>
            <p>{{ job.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="site-shell portfolio-section" aria-labelledby="skills-title">
      <div class="section-heading"><h2 id="skills-title">Technical toolkit</h2></div>
      <div class="toolkit-grid">
        <article v-for="group in skills" :key="group.title" class="toolkit-card">
          <h3>{{ group.title }}</h3>
          <ul class="tech-list">
            <li v-for="skill in group.items" :key="skill">{{ skill }}</li>
          </ul>
        </article>
      </div>
    </section>

    <ContactMe id="contact" />
  </div>
</template>
