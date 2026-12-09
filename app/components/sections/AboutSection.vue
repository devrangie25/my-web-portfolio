<script setup lang="ts">
import { Download, Mail } from '@lucide/vue'
import { profile } from '~/data/profile'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'

</script>

<template>
  <section id="about" class="section-padding border-t border-border/60 bg-card/20">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="About"
        title="Building products with clarity and care"
        description="A quick introduction to how I work, what I value, and the kind of problems I like solving."
      />

      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:items-start">
        <RevealOnScroll>
          <div class="relative mx-auto w-full max-w-md lg:mx-0">
            <div
              class="aspect-square w-full overflow-hidden rounded-3xl border-4 border-background bg-muted shadow-card ring-2 ring-primary/30 sm:max-w-md lg:max-w-none"
            >
              <img
                :src="profile.aboutImage"
                :alt="`Portrait of ${profile.name}`"
                width="520"
                height="520"
                class="size-full object-cover object-center"
                loading="lazy"
              >
            </div>
            <div class="absolute -bottom-5 right-4 max-w-[220px] rounded-xl border border-border bg-background p-4 text-sm shadow-card">
              <p class="font-medium text-foreground">
                Focus
              </p>
              <p class="mt-1 text-muted-foreground">
                Maintainable code, accessible interfaces, measurable performance.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <div class="space-y-6">
          <RevealOnScroll :delay="80">
            <p class="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {{ profile.longBio }}
            </p>
          </RevealOnScroll>
          <RevealOnScroll :delay="120">
            <blockquote class="border-l-2 border-primary pl-5 text-foreground">
              "{{ profile.philosophy }}"
            </blockquote>
          </RevealOnScroll>
          <RevealOnScroll :delay="160">
            <ul class="grid gap-3 sm:grid-cols-2">
              <li
                v-for="item in profile.strengths"
                :key="item"
                class="rounded-lg border border-border bg-card/50 px-4 py-3 text-sm text-muted-foreground"
              >
                {{ item }}
              </li>
            </ul>
          </RevealOnScroll>
          <RevealOnScroll :delay="200">
            <div class="flex flex-wrap gap-3 pt-2">
              <Button
                as="a"
                :href="profile.cvPath"
                variant="secondary"
                :download="`${profile.name.replace(/\s+/g, '-')}-Sample-CV.pdf`"
              >
                <Download class="size-4" />
                Download CV
              </Button>
              <Button as="a" :href="`mailto:${profile.email}`">
                <Mail class="size-4" />
                Contact Me
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  </section>
</template>