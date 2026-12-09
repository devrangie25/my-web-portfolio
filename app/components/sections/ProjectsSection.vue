<script setup lang="ts">
import { projectCategories, projects } from '~/data/projects'
import ProjectCard from '~/components/shared/ProjectCard.vue'
import RevealOnScroll from '~/components/shared/RevealOnScroll.vue'
import SectionHeading from '~/components/shared/SectionHeading.vue'
import { cn } from '~/lib/utils'

const activeCategory = ref<(typeof projectCategories)[number]>('All')
const showAll = ref(false)

const filteredProjects = computed(() => {
  const list =
    activeCategory.value === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory.value)
  return showAll.value ? list : list.slice(0, 4)
})

const canToggleMore = computed(() => {
  const list =
    activeCategory.value === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory.value)
  return list.length > 4
})
</script>

<template>
  <section id="projects" class="section-padding border-t border-border/60 bg-card/20">
    <div class="container-narrow">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work and sample builds"
        description="Dummy project entries you can replace later with real case studies, screenshots, and links."
      />

      <RevealOnScroll>
        <div class="mb-10 flex flex-wrap gap-2">
          <button
            v-for="category in projectCategories"
            :key="category"
            type="button"
            :class="
              cn(
                'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                activeCategory === category
                  ? 'border-primary/40 bg-primary/10 text-foreground'
                  : 'border-border text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground',
              )
            "
            @click="activeCategory = category; showAll = false"
          >
            {{ category }}
          </button>
        </div>
      </RevealOnScroll>

      <div class="grid gap-6 md:grid-cols-2">
        <RevealOnScroll
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          :delay="index * 70"
        >
          <ProjectCard :project="project" />
        </RevealOnScroll>
      </div>

      <RevealOnScroll v-if="canToggleMore" :delay="120">
        <div class="mt-10 text-center">
          <Button variant="secondary" @click="showAll = !showAll">
            {{ showAll ? 'Show fewer projects' : 'View all projects' }}
          </Button>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>