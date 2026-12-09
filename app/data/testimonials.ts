import type { Testimonial } from '~/types/portfolio'

/** Set to false to hide the testimonials section until real content is available. */
export const showTestimonials = true

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      'An excellent developer who consistently delivers clean, maintainable solutions and pays attention to detail.',
    author: 'Sample Client',
    role: 'Product Manager',
    company: 'Sample Organization',
    avatar: '/images/avatars/avatar-1.svg',
  },
  {
    id: '2',
    quote:
      'Communicates clearly, meets deadlines, and brings thoughtful UX awareness to every implementation.',
    author: 'Sample Collaborator',
    role: 'Design Lead',
    company: 'Sample Studio',
    avatar: '/images/avatars/avatar-2.svg',
  },
  {
    id: '3',
    quote:
      'Reliable partner for full-stack delivery—from architecture discussions to polished interface work.',
    author: 'Sample Stakeholder',
    role: 'Engineering Manager',
    company: 'Sample Company',
    avatar: '/images/avatars/avatar-3.svg',
  },
]