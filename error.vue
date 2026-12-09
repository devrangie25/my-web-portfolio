<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
    <p class="text-sm font-medium uppercase tracking-widest text-primary">
      {{ error.statusCode || 404 }}
    </p>
    <h1 class="mt-4 font-display text-3xl font-semibold text-foreground">
      Page not found
    </h1>
    <p class="mt-3 max-w-md text-muted-foreground">
      The page you are looking for does not exist or has been moved.
    </p>
    <Button as="a" href="/" class="mt-8">
      Back to home
    </Button>
  </div>
</template>