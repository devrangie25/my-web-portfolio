<script setup lang="ts">
import { skillCategories } from '~/data/skills'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'
</script>

<template>
  <section id="skills" class="section-padding">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies I work with"
        description="A snapshot of the tools and platforms I use to build reliable, user-centered applications."
      />

      <div class="grid gap-6 md:grid-cols-2">
        <RevealOnScroll
          v-for="(category, index) in skillCategories"
          :key="category.id"
          :delay="index * 60"
        >
          <div class="h-full rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/25 hover:bg-card">
            <h3 class="text-lg font-semibold text-foreground">
              {{ category.title }}
            </h3>
            <ul class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <li
                v-for="skill in category.skills"
                :key="skill.name"
                class="group flex items-center gap-2 rounded-lg border border-border/70 bg-background/40 px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
              >
                <Icon
                  v-if="skill.icon"
                  :name="skill.icon"
                  class="size-4 shrink-0 opacity-80 transition-transform group-hover:scale-110"
                />
                <span>{{ skill.name }}</span>
              </li>
            </ul>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>