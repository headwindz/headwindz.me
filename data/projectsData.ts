import { projectMessages } from './i18n/projects'
import type { Locale } from './i18n'
interface Project {
  id: keyof typeof projectMessages.en
  title: string
  href?: string
  imgSrc?: string
  thumbnailSrc?: string
}

const projectsData: Project[] = [
  {
    id: 'web3',
    title: 'Awesome web3',
    href: 'https://awesomeweb3.vercel.app/',
    imgSrc: '/static/projects/awesome-web3.webp',
    thumbnailSrc: '/static/projects/awesome-web3-thumbnail.webp',
  },
  {
    id: 'ai',
    title: 'Awesome AI',
    href: 'https://awesomeai.vercel.app/',
    imgSrc: '/static/projects/awesome-ai.webp',
  },
  {
    id: 'plugin',
    title: 'Headwindz Plugin Marketplace',
    href: 'https://github.com/headwindz/headwindz-plugin',
    imgSrc: '/static/projects/headwindz-plugin-integrations.webp',
  },
  {
    id: 'figx',
    title: 'Figx',
    href: 'https://github.com/headwindz/figx',
    imgSrc: '/static/projects/figx.webp',
  },
  {
    id: 'toolhub',
    title: 'Toolhub',
    href: 'https://toolhub.run',
    imgSrc: '/static/projects/toolhub.webp',
  },
]

export function projectsFor(lang: Locale) {
  return projectsData.map((project) => ({ ...project, ...projectMessages[lang][project.id] }))
}
