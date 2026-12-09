export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export interface Profile {
  name: string
  firstName: string
  role: string
  tagline: string
  bio: string
  longBio: string
  philosophy: string
  strengths: string[]
  location: string
  availability: string
  email: string
  cvPath: string
  image: string
  heroImage: string
  aboutImage: string
  specialties: string[]
}

export interface Skill {
  name: string
  icon?: string
}

export interface SkillCategory {
  id: string
  title: string
  skills: Skill[]
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  featured: boolean
  technologies: string[]
  liveUrl: string
  sourceUrl: string
  image: string
  accent: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  description: string
  technologies: string[]
  current: boolean
}

export interface Client {
  id: string
  name: string
  slug: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  company: string
  avatar: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactFormStatus = 'idle' | 'loading' | 'success' | 'error'