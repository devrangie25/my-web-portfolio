import { animate } from 'animejs'

export function usePrefersReducedMotion() {
  const prefersReducedMotion = ref(false)

  onMounted(() => {
    prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  return prefersReducedMotion
}

export function useScrollReveal() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const observers = ref<IntersectionObserver[]>([])

  function revealElement(el: HTMLElement | null, delay = 0) {
    if (!el || import.meta.server) return

    if (prefersReducedMotion.value) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }

    el.style.opacity = '0'
    el.style.transform = 'translateY(24px)'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          animate(el, {
            opacity: [0, 1],
            translateY: [24, 0],
            duration: 700,
            delay,
            ease: 'out(3)',
          })
          observer.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    observers.value.push(observer)
  }

  onBeforeUnmount(() => {
    observers.value.forEach((o) => o.disconnect())
    observers.value = []
  })

  return { revealElement, prefersReducedMotion }
}