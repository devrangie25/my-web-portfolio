<script setup lang="ts">
import { clients } from '~/data/clients'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'

const marqueeClients = [...clients, ...clients]
</script>

<template>
  <section class="section-padding border-y border-border/60 bg-card/15">
    <div class="container-narrow mb-10">
      <SectionHeading
        eyebrow="Collaboration"
        title="Sample organizations"
        description="Placeholder wordmarks for layout only — not real client relationships."
        align="center"
      />
    </div>

    <RevealOnScroll>
      <div class="relative overflow-hidden">
        <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
        <div class="flex w-max animate-marquee gap-4 px-4">
          <div
            v-for="(client, index) in marqueeClients"
            :key="`${client.id}-${index}`"
            class="flex min-w-[180px] items-center justify-center rounded-xl border border-border bg-card/60 px-6 py-5 text-center transition-colors hover:border-primary/30 hover:bg-card"
          >
            <span class="text-sm font-semibold tracking-wide text-muted-foreground">
              {{ client.name }}
            </span>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </section>
</template>