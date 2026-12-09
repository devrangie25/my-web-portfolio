<script setup lang="ts">
import { experiences } from '~/data/experiences'
import ExperienceCard from '~/components/shared/ExperienceCard.vue'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'
</script>

<template>
  <section id="experience" class="section-padding">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Experience"
        title="Career timeline"
        description="Sample roles illustrating how you might present your professional journey."
      />

      <div class="relative">
        <div
          class="absolute bottom-0 left-4 top-0 hidden w-px bg-border md:left-6 lg:block"
          aria-hidden="true"
        />
        <ol class="space-y-6">
          <RevealOnScroll
            v-for="(item, index) in experiences"
            :key="item.id"
            :delay="index * 80"
          >
            <li class="relative md:pl-14">
              <span
                class="absolute left-3 top-8 hidden h-2.5 w-2.5 rounded-full border-2 border-primary bg-background md:block lg:left-5"
                aria-hidden="true"
              />
              <ExperienceCard :experience="item" />
            </li>
          </RevealOnScroll>
        </ol>
      </div>
    </div>
  </section>
</template>