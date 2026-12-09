import type { SkillCategory } from '~/types/portfolio'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'JavaScript', icon: 'simple-icons:javascript' },
      { name: 'TypeScript', icon: 'simple-icons:typescript' },
      { name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
      { name: 'Nuxt.js', icon: 'simple-icons:nuxtdotjs' },
      { name: 'React', icon: 'simple-icons:react' },
      { name: 'Next.js', icon: 'simple-icons:nextdotjs' },
      { name: 'HTML5', icon: 'simple-icons:html5' },
      { name: 'CSS3', icon: 'simple-icons:css3' },
      { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
      { name: 'Bootstrap', icon: 'simple-icons:bootstrap' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'PHP', icon: 'simple-icons:php' },
      { name: 'Laravel', icon: 'simple-icons:laravel' },
      { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
      { name: 'REST APIs', icon: 'lucide:plug' },
      { name: '.NET Web API', icon: 'simple-icons:dotnet' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
      { name: 'MySQL', icon: 'simple-icons:mysql' },
      { name: 'Supabase', icon: 'simple-icons:supabase' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    skills: [
      { name: 'Git', icon: 'simple-icons:git' },
      { name: 'GitHub', icon: 'simple-icons:github' },
      { name: 'Docker', icon: 'simple-icons:docker' },
      { name: 'VS Code', icon: 'simple-icons:visualstudiocode' },
      { name: 'Figma', icon: 'simple-icons:figma' },
      { name: 'Postman', icon: 'simple-icons:postman' },
    ],
  },
]