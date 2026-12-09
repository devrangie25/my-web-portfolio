<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { showTestimonials, testimonials } from '~/data/testimonials'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'
import { animate } from 'animejs'

const activeIndex = ref(0)
const slideRef = ref<HTMLElement | null>(null)

const active = computed(() => testimonials[activeIndex.value] ?? testimonials[0]!)

function go(delta: number) {
  const next = (activeIndex.value + delta + testimonials.length) % testimonials.length
  activeIndex.value = next
}

watch(activeIndex, () => {
  if (!slideRef.value || import.meta.server) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return
  animate(slideRef.value, {
    opacity: [0.4, 1],
    translateX: [12, 0],
    duration: 450,
    ease: 'out(3)',
  })
})

</script>

<template>
  <section
    v-if="showTestimonials"
    id="testimonials"
    class="section-padding bg-card/20"
  >
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Testimonials"
        title="Sample feedback"
        description="Clearly labeled placeholder testimonials for layout demonstration."
        align="center"
      />

      <RevealOnScroll>
        <div class="mx-auto max-w-3xl">
          <Card class="overflow-hidden border-border/80 bg-card/80">
            <CardContent class="p-8 sm:p-10">
              <p class="text-xs font-medium uppercase tracking-widest text-primary">
                Sample testimonial
              </p>
              <blockquote
                ref="slideRef"
                class="mt-6 font-display text-2xl leading-relaxed text-foreground sm:text-3xl"
              >
                “{{ active.quote }}”
              </blockquote>
              <div class="mt-8 flex items-center gap-4">
                <img
                  :src="active.avatar"
                  :alt="`Avatar placeholder for ${active.author}`"
                  class="h-12 w-12 rounded-full border border-border object-cover"
                  loading="lazy"
                >
                <div>
                  <p class="font-semibold text-foreground">
                    {{ active.author }}
                  </p>
                  <p class="text-sm text-muted-foreground">
                    {{ active.role }} · {{ active.company }}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div class="mt-6 flex items-center justify-center gap-3">
            <Button variant="secondary" size="icon" aria-label="Previous testimonial" @click="go(-1)">
              <ChevronLeft class="size-4" />
            </Button>
            <div class="flex gap-2">
              <button
                v-for="(_, index) in testimonials"
                :key="index"
                type="button"
                class="h-2 rounded-full transition-all"
                :class="index === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-muted'"
                :aria-label="`Go to testimonial ${index + 1}`"
                @click="activeIndex = index"
              />
            </div>
            <Button variant="secondary" size="icon" aria-label="Next testimonial" @click="go(1)">
              <ChevronRight class="size-4" />
            </Button>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>