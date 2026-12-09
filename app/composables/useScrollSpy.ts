import { useThrottleFn } from '@vueuse/core'

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'testimonials',
  'contact',
] as const

export type SectionId = (typeof SECTION_IDS)[number]

export function useScrollSpy() {
  const activeSection = ref<SectionId>('home')

  const updateActiveSection = useThrottleFn(() => {
    if (import.meta.server) return

    const offset = 120
    let current: SectionId = 'home'

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (!el) continue
      const top = el.getBoundingClientRect().top
      if (top - offset <= 0) {
        current = id
      }
    }

    activeSection.value = current
  }, 100)

  onMounted(() => {
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateActiveSection)
  })

  return { activeSection, sectionIds: SECTION_IDS }
}