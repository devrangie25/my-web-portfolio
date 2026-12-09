import type { Experience } from '~/types/portfolio'

export const experiences: Experience[] = [
  {
    id: 'senior-fs',
    role: 'Senior Full-Stack Developer',
    company: 'Sample Company Inc.',
    period: '2024 – Present',
    description:
      'Responsible for developing scalable web applications, implementing frontend and backend features, integrating APIs, and improving application performance.',
    technologies: ['Nuxt.js', 'Laravel', 'PostgreSQL', 'TypeScript'],
    current: true,
  },
  {
    id: 'frontend',
    role: 'Frontend Developer',
    company: 'Sample Digital Studio',
    period: '2022 – 2024',
    description:
      'Developed responsive web interfaces, reusable components, and user-friendly applications using modern frontend technologies.',
    technologies: ['Vue.js', 'React', 'Tailwind CSS', 'Figma'],
    current: false,
  },
  {
    id: 'junior',
    role: 'Junior Web Developer',
    company: 'Sample Tech Labs',
    period: '2021 – 2022',
    description:
      'Worked on web application development, API integration, debugging, and maintaining existing applications.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'Git'],
    current: false,
  },
]