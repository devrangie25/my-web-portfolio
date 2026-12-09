import { clients } from '~/data/clients'
import { experiences } from '~/data/experiences'
import { footerLinks, navigationLinks } from '~/data/navigation'
import { profile } from '~/data/profile'
import { projectCategories, projects } from '~/data/projects'
import { skillCategories } from '~/data/skills'
import { socialLinks } from '~/data/social'
import { showTestimonials, testimonials } from '~/data/testimonials'

export function usePortfolioData() {
  return {
    profile,
    navigationLinks,
    footerLinks,
    skillCategories,
    projects,
    projectCategories,
    experiences,
    clients,
    testimonials,
    showTestimonials,
    socialLinks,
  }
}