import { messages, alternates, type LocalePage } from '@/data/i18n'
import HomeCommand from '@/components/HomeCommand'
import { projectsFor } from '@/data/projectsData'
import Card from '@/components/ProjectCard'
import { genPageMetadata } from 'app/seo'

export async function generateMetadata({ params }: LocalePage) {
  const { lang } = await params
  return genPageMetadata({
    title: messages(lang).nav.projects,
    alternates: alternates('/projects', lang),
    lang,
  })
}

export default async function Page({ params }: LocalePage) {
  const { lang } = await params
  const t = messages(lang)
  return (
    <div className="mx-auto">
      <div className="space-y-4 pt-3">
        <div className="space-y-2">
          <h1 className="journal-page-title">{t.nav.projects}</h1>
          <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">{t.projects.intro}</p>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {projectsFor(lang).map((project) => (
            <div key={project.title} className="py-4 first:pt-0 last:pb-0">
              <Card
                title={project.title}
                description={project.description}
                imgSrc={project.imgSrc}
                href={project.href}
              />
            </div>
          ))}
        </div>
      </div>
      <HomeCommand className="-mx-2 mt-6 px-2 text-base text-(--journal-accent) transition-colors hover:bg-current/10 focus-visible:bg-current/10" />
    </div>
  )
}
