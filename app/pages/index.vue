<script setup lang="ts">
import { profile } from '~/data/profile'

const title = `${profile.name} · ${profile.role}`
const description = profile.bio

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <p class="sr-only">
    Sample developer portfolio for {{ profile.name }}.
  </p>
  <SectionsHeroSection />
  <SectionsAboutSection />
  <SectionsSkillsSection />
  <SectionsProjectsSection />
  <SectionsExperienceSection />
  <SectionsClientsSection />
  <SectionsTestimonialsSection />
  <SectionsContactSection />
</template>