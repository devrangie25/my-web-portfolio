<script setup lang="ts">
import { socialLinks } from '~/data/social'
import { cn } from '~/lib/utils'

defineProps<{
  class?: string
  iconClass?: string
}>()
</script>

<template>
  <div :class="cn('flex items-center gap-3', $props.class)">
    <a
      v-for="link in socialLinks"
      :key="link.label"
      :href="link.href"
      :aria-label="link.label"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-foreground"
    >
      <Icon :name="link.icon" :class="cn('size-4', iconClass)" />
    </a>
  </div>
</template>