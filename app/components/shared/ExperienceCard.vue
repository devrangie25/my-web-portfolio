<script setup lang="ts">
import type { Experience } from '~/types/portfolio'

defineProps<{
  experience: Experience
}>()
</script>

<template>
  <article
    class="relative rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-primary/25 hover:bg-card"
  >
    <div
      v-if="experience.current"
      class="mb-4 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-success" />
      Current role
    </div>
    <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 class="text-lg font-semibold text-foreground">
        {{ experience.role }}
      </h3>
      <p class="text-sm text-muted-foreground">
        {{ experience.period }}
      </p>
    </div>
    <p class="mt-1 text-sm font-medium text-primary/90">
      {{ experience.company }}
    </p>
    <p class="mt-4 text-sm leading-relaxed text-muted-foreground">
      {{ experience.description }}
    </p>
    <div class="mt-4 flex flex-wrap gap-2">
      <Badge
        v-for="tech in experience.technologies"
        :key="tech"
        variant="outline"
      >
        {{ tech }}
      </Badge>
    </div>
  </article>
</template>