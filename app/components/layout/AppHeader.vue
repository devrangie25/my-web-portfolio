<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { navigationLinks } from '~/data/navigation'
import { profile } from '~/data/profile'
import { cn } from '~/lib/utils'

const { activeSection } = useScrollSpy()
const mobileOpen = ref(false)

function isActive(href: string) {
  return activeSection.value === href.replace('#', '')
}

function closeMobile() {
  mobileOpen.value = false
}

watch(mobileOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
    <div class="container-narrow flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a
        href="#home"
        class="group flex items-center gap-2 font-semibold tracking-tight text-foreground"
        @click="closeMobile"
      >
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
        >
          {{ profile.firstName.charAt(0) }}
        </span>
        <span class="hidden sm:inline">{{ profile.name }}</span>
      </a>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <a
          v-for="link in navigationLinks"
          :key="link.href"
          :href="link.href"
          :class="
            cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive(link.href)
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )
          "
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-1 sm:gap-2">
        <SharedThemeToggle />
        <Button
          as="a"
          href="#contact"
          size="sm"
          class="hidden sm:inline-flex"
        >
          Let's Talk
        </Button>
        <Button
          variant="ghost"
          size="icon"
          class="lg:hidden"
          aria-label="Open menu"
          @click="mobileOpen = true"
        >
          <Menu class="size-5" />
        </Button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm lg:hidden"
        @click="closeMobile"
      />
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      leave-active-class="transition-transform duration-200 ease-in"
      enter-from-class="translate-x-full"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="mobileOpen"
        class="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-background p-6 shadow-xl lg:hidden"
      >
        <div class="mb-8 flex items-center justify-between">
          <span class="font-semibold">{{ profile.name }}</span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            @click="closeMobile"
          >
            <X class="size-5" />
          </Button>
        </div>
        <nav class="flex flex-col gap-1" aria-label="Mobile primary">
          <a
            v-for="link in navigationLinks"
            :key="link.href"
            :href="link.href"
            class="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent"
            @click="closeMobile"
          >
            {{ link.label }}
          </a>
        </nav>
        <div class="mt-auto space-y-4 pt-8">
          <div class="flex items-center justify-between rounded-lg border border-border px-3 py-2">
            <span class="text-sm text-muted-foreground">Appearance</span>
            <SharedThemeToggle />
          </div>
          <Button as="a" href="#contact" class="w-full" @click="closeMobile">
            Let's Talk
          </Button>
        </div>
      </div>
    </Transition>
  </header>
</template>