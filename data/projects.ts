import type { Project } from '~/types/portfolio'

export const projectCategories = ['All', 'Enterprise', 'Web App', 'E-commerce', 'Utility'] as const

export const projects: Project[] = [
  {
    id: 'hrms',
    title: 'HR Management System',
    description:
      'Enterprise HR application with employee records, leave management, and role-based workflows.',
    category: 'Enterprise',
    featured: true,
    technologies: ['Laravel', 'Vue.js', 'PostgreSQL'],
    liveUrl: '#',
    sourceUrl: '#',
    image: '/images/projects/hrms.svg',
    accent: 'from-violet-500/20 to-indigo-600/10',
  },
  {
    id: 'pos',
    title: 'Point of Sale System',
    description:
      'Inventory, sales tracking, and reporting for retail operations with real-time stock insights.',
    category: 'Enterprise',
    featured: true,
    technologies: ['Nuxt.js', 'Laravel', 'PostgreSQL'],
    liveUrl: '#',
    sourceUrl: '#',
    image: '/images/projects/pos.svg',
    accent: 'from-emerald-500/20 to-teal-600/10',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Platform',
    description:
      'Online shopping experience with product management, cart flows, and REST API integration.',
    category: 'E-commerce',
    featured: true,
    technologies: ['Nuxt.js', 'Tailwind CSS', 'REST API'],
    liveUrl: '#',
    sourceUrl: '#',
    image: '/images/projects/ecommerce.svg',
    accent: 'from-orange-500/20 to-amber-600/10',
  },
  {
    id: 'wifi-qr',
    title: 'WiFi QR Code Generator',
    description:
      'Generate and manage WiFi QR codes for homes and venues with exportable assets.',
    category: 'Utility',
    featured: false,
    technologies: ['Nuxt.js', 'Vue.js', 'Tailwind CSS'],
    liveUrl: '#',
    sourceUrl: '#',
    image: '/images/projects/wifi.svg',
    accent: 'from-cyan-500/20 to-blue-600/10',
  },
  {
    id: 'analytics',
    title: 'Analytics Dashboard',
    description:
      'Data visualization and business analytics with charts, filters, and API-driven metrics.',
    category: 'Web App',
    featured: false,
    technologies: ['Vue.js', 'Chart.js', 'API Integration'],
    liveUrl: '#',
    sourceUrl: '#',
    image: '/images/projects/analytics.svg',
    accent: 'from-rose-500/20 to-pink-600/10',
  },
]