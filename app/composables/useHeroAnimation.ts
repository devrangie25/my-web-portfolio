import { animate, stagger } from 'animejs'
import { usePrefersReducedMotion } from '~/composables/useScrollReveal'

export function useHeroAnimation(containerRef: Ref<HTMLElement | null>) {
  const prefersReducedMotion = usePrefersReducedMotion()

  onMounted(() => {
    const root = containerRef.value
    if (!root || prefersReducedMotion.value) return

    const targets = root.querySelectorAll('[data-hero-animate]')
    if (!targets.length) return

    animate(targets, {
      opacity: [0, 1],
      translateY: [32, 0],
      duration: 900,
      delay: stagger(80, { start: 150 }),
      ease: 'out(4)',
    })

    const accent = root.querySelector('[data-hero-accent]')
    if (accent) {
      animate(accent, {
        scale: [0.92, 1],
        opacity: [0, 1],
        duration: 1200,
        ease: 'out(3)',
      })
    }
  })
}