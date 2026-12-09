<script setup lang="ts">
import { ArrowRight, MapPin } from '@lucide/vue'
import { profile } from '~/data/profile'
import SocialLinks from '~/components/shared/SocialLinks.vue'

const heroRef = ref<HTMLElement | null>(null)
useHeroAnimation(heroRef)
</script>

<template>
  <section
    id="home"
    ref="heroRef"
    class="relative overflow-hidden section-padding pb-16 pt-10 md:pb-24 md:pt-16"
  >
    <div
      data-hero-accent
      class="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"
      aria-hidden="true"
    />

    <div class="container-narrow relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div>
        <p
          data-hero-animate
          class="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary"
        >
          Hello, I'm
        </p>
        <h1
          data-hero-animate
          class="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Hi, I'm {{ profile.firstName }}.
          <span class="block text-gradient-accent">{{ profile.tagline }}</span>
        </h1>
        <p
          data-hero-animate
          class="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {{ profile.bio }}
        </p>

        <div
          data-hero-animate
          class="mt-6 flex flex-wrap gap-2"
        >
          <Badge
            v-for="label in profile.specialties"
            :key="label"
            variant="outline"
            class="border-border/80 bg-background/50"
          >
            {{ label }}
          </Badge>
        </div>

        <div
          data-hero-animate
          class="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button as="a" href="#projects" size="lg">
            Explore My Work
            <ArrowRight class="size-4" />
          </Button>
          <Button as="a" href="#contact" variant="secondary" size="lg">
            Let's Talk
          </Button>
        </div>

        <div
          data-hero-animate
          class="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <SocialLinks />
          <div class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span class="inline-flex items-center gap-1.5">
              <MapPin class="size-4 text-primary" />
              {{ profile.location }}
            </span>
            <span class="inline-flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-success" />
              {{ profile.availability }}
            </span>
          </div>
        </div>
      </div>

      <div data-hero-animate class="relative mx-auto w-full max-w-md lg:max-w-none">
        <div class="relative overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-card">
          <div class="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <img
            :src="profile.image"
            :alt="`Portrait placeholder for ${profile.name}`"
            width="480"
            height="560"
            class="aspect-[4/5] w-full rounded-xl object-cover"
            fetchpriority="high"
          >
        </div>
        <div
          class="absolute -bottom-4 -left-4 hidden rounded-xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground shadow-card md:block"
        >
          <p class="font-medium text-foreground">
            TypeScript · Vue · Nuxt
          </p>
          <p class="mt-1">
            Sample stack highlights
          </p>
        </div>
      </div>
    </div>
  </section>
</template>