<script setup lang="ts">
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'

defineProps<{
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <RevealOnScroll>
    <div
      :class="[
        'mb-12 max-w-2xl space-y-4 md:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      ]"
    >
    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
      {{ eyebrow }}
    </p>
    <h2 class="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
      {{ title }}
    </h2>
    <p
      v-if="description"
      class="text-base leading-relaxed text-muted-foreground sm:text-lg"
    >
      {{ description }}
    </p>
    </div>
  </RevealOnScroll>
</template>