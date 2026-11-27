<script setup lang="ts">
import { experience, profile, skills } from '~/data/portfolio'

useSeoMeta({
  title: 'Résumé | Matina Safaei',
  description: 'Work experience, technical skills, and education for Matina Safaei, a frontend-focused full-stack developer and team lead.',
})
</script>

<template>
  <div class="site-shell portfolio-section resume-page">
    <header class="section-heading resume-heading">
      <p class="portfolio-label">{{ profile.role }} · Team lead</p>
      <h1>{{ profile.name }}</h1>
      <p>I lead a development team while building dashboards and real-time interfaces with React, Vue, and TypeScript. My work spans healthcare, e-commerce, education, and trading. I work directly with clients and contribute to Python backend development at a junior level.</p>
      <div class="portfolio-actions">
        <a class="portfolio-button portfolio-button-primary" :href="profile.resume" download>
          Download résumé <i class="mdi mdi-download-outline" aria-hidden="true" />
        </a>
        <a class="portfolio-button" :href="profile.linkedin">
          LinkedIn <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
        </a>
      </div>
    </header>

    <section class="resume-section" aria-labelledby="resume-experience">
      <h2 id="resume-experience">Experience</h2>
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
    </section>

    <section class="resume-section" aria-labelledby="resume-skills">
      <h2 id="resume-skills">Technical skills</h2>
      <div class="toolkit-grid">
        <article v-for="group in skills" :key="group.title" class="toolkit-card">
          <h3>{{ group.title }}</h3>
          <ul class="tech-list">
            <li v-for="skill in group.items" :key="skill">{{ skill }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="resume-section" aria-labelledby="resume-education">
      <h2 id="resume-education">Education</h2>
      <div class="toolkit-card">
        <h3>B.Sc. in Computer Engineering</h3>
        <p>Azad University of Karaj · 2023 – Present</p>
        <p>Coursework in web engineering, UI/UX design, and software architecture.</p>
      </div>
    </section>
  </div>
</template>
