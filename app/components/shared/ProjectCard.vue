<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { ArrowUpRight } from '@lucide/vue'

defineProps<{
  project: Project
}>()
</script>

<template>
  <Card
    class="group overflow-hidden border-border/80 bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
  >
    <div
      class="relative aspect-[16/10] overflow-hidden border-b border-border"
      :class="['bg-gradient-to-br', project.accent]"
    >
      <img
        :src="project.image"
        :alt="`${project.title} preview`"
        class="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      >
      <Badge
        v-if="project.featured"
        class="absolute left-4 top-4 border-primary/30 bg-background/80 text-primary backdrop-blur-sm"
      >
        Featured
      </Badge>
    </div>
    <CardContent class="space-y-4 p-6">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {{ project.category }}
          </p>
          <h3 class="mt-1 text-xl font-semibold text-foreground">
            {{ project.title }}
          </h3>
        </div>
      </div>
      <p class="text-sm leading-relaxed text-muted-foreground">
        {{ project.description }}
      </p>
      <div class="flex flex-wrap gap-2">
        <Badge
          v-for="tech in project.technologies"
          :key="tech"
          variant="secondary"
        >
          {{ tech }}
        </Badge>
      </div>
      <div class="flex flex-wrap gap-3 pt-2">
        <Button :as="'a'" :href="project.liveUrl" variant="default" size="sm">
          View Project
          <ArrowUpRight class="size-4" />
        </Button>
        <Button :as="'a'" :href="project.sourceUrl" variant="secondary" size="sm">
          <Icon name="simple-icons:github" class="size-4" />
          Source
        </Button>
      </div>
    </CardContent>
  </Card>
</template>