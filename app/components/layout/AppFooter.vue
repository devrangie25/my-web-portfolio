<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'
import { footerLinks } from '~/data/navigation'
import { profile } from '~/data/profile'
import SocialLinks from '~/components/shared/SocialLinks.vue'

const year = new Date().getFullYear()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-border bg-card/30">
    <div class="container-narrow section-padding !pb-10">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div class="space-y-4 lg:col-span-2">
          <a href="#home" class="inline-flex items-center gap-2 font-semibold text-foreground">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
              {{ profile.firstName.charAt(0) }}
            </span>
            {{ profile.name }}
          </a>
          <p class="max-w-md text-sm leading-relaxed text-muted-foreground">
            {{ profile.bio }}
          </p>
          <SocialLinks />
        </div>

        <div>
          <p class="mb-4 text-sm font-semibold text-foreground">
            Navigate
          </p>
          <ul class="space-y-2">
            <li v-for="link in footerLinks" :key="link.href">
              <a
                :href="link.href"
                class="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p class="mb-4 text-sm font-semibold text-foreground">
            Contact
          </p>
          <p class="text-sm text-muted-foreground">
            <a :href="`mailto:${profile.email}`" class="hover:text-foreground">
              {{ profile.email }}
            </a>
          </p>
          <p class="mt-2 text-sm text-muted-foreground">
            {{ profile.location }}
          </p>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
        <p class="text-sm text-muted-foreground">
          © {{ year }} {{ profile.name }}. Sample portfolio content.
        </p>
        <Button variant="secondary" size="sm" @click="scrollToTop">
          Back to top
          <ArrowUp class="size-4" />
        </Button>
      </div>
    </div>
  </footer>
</template>