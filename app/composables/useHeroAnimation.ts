import { animate, stagger } from 'animejs'
import { usePrefersReducedMotion } from '~/composables/useScrollReveal'

export function useHeroAnimation(containerRef: Ref<HTMLElement | null>) {
  const prefersReducedMotion = usePrefersReducedMotion()

  onMounted(() => {
    const root = containerRef.value
    if (!root) return

    const targets = root.querySelectorAll('[data-hero-animate]')
    const accent = root.querySelector('[data-hero-accent]')

    if (prefersReducedMotion.value) {
      targets.forEach((el) => {
        ;(el as HTMLElement).style.opacity = '1'
        ;(el as HTMLElement).style.transform = 'none'
      })
      if (accent) {
        ;(accent as HTMLElement).style.opacity = '1'
        ;(accent as HTMLElement).style.transform = 'none'
      }
      return
    }

    if (!targets.length) return

    animate(targets, {
      opacity: [0, 1],
      translateY: [32, 0],
      duration: 900,
      delay: stagger(80, { start: 150 }),
      ease: 'out(4)',
    })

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