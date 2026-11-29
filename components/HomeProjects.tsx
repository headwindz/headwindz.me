import { ArrowUpRight } from 'lucide-react'
import projects from '@/data/projectsData'
import Image from './Image'
import Link from './Link'

export default function HomeProjects() {
  if (!projects.length) return null

  return (
    <section className="mt-8" aria-labelledby="home-projects-title">
      <div className="section-heading flex flex-wrap items-center justify-between gap-4 [padding:0_0_0.75rem] [&_>_a]:flex [&_>_a]:min-h-11 [&_>_a]:items-center [&_>_a]:gap-[0.4rem] [&_>_a]:text-sm [&_h2]:text-[1.6rem] [&_h2]:font-[650] [&_h2]:tracking-[-0.03em] max-[639.01px]:[&_h2]:text-[1.3rem]">
        <h2 id="home-projects-title">Projects</h2>
        <Link href={'/projects'}>
          All projects <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul className="home-project-grid grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-6 p-1 max-[767.01px]:grid-cols-[1fr] max-[767.01px]:gap-5 [&_>_li]:min-w-0">
        {projects.map((project) => (
          <li key={project.title}>
            <Link
              href={project.href || '/projects'}
              className="home-project-card flex h-full [transform:rotate(var(--project-tilt))] flex-col [border-radius:9px_13px_8px_12px] bg-[var(--journal-card)] [box-shadow:var(--notebook-shadow)] [--project-tilt:-0.6deg] [border:1px_solid_var(--journal-rule)] focus-visible:[border-color:var(--journal-muted)] focus-visible:[box-shadow:0_9px_20px_rgb(35_40_29_/_12%)] max-[767.01px]:[--project-tilt:-0.3deg] [.home-project-grid_>_li:nth-child(2)_&]:[--project-tilt:0.6deg] max-[767.01px]:[.home-project-grid_>_li:nth-child(2)_&]:[--project-tilt:0.3deg] [@media(hover:_hover)_and_(pointer:_fine)_and_(prefers-reduced-motion:_no-preference)]:[.home-project-grid_&:focus-visible]:[transform:translateY(-4px)_rotate(0deg)] [@media(hover:_hover)_and_(pointer:_fine)_and_(prefers-reduced-motion:_no-preference)]:[.home-project-grid_&:hover]:[transform:translateY(-4px)_rotate(0deg)]"
            >
              {project.imgSrc && (
                <div className="relative [margin:0.75rem_0.75rem_0] [aspect-ratio:16_/_9] shrink-0 overflow-hidden [border-radius:5px_8px_6px_9px] bg-[var(--journal-rule)] [&_img]:block [&_img]:[aspect-ratio:16/9] [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
                  <Image
                    src={project.imgSrc}
                    alt={`${project.title} preview`}
                    loading="eager"
                    unoptimized
                    width={544}
                    height={306}
                    sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1183px) 30vw, 357px"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 [&_h3]:text-[1.3rem] [&_h3]:leading-[1.35] [&_h3]:font-semibold [&_h3]:tracking-[-0.025em] [&_p]:[margin:0.75rem_0_1.25rem] [&_p]:text-sm [&_p]:leading-[1.8] [&_p]:text-[var(--journal-muted)]">
                <h3>{project.title}</h3>
                <p>{project.summary || project.description}</p>
                <span className="mt-[auto] flex items-center gap-[0.4rem] text-[0.8rem] underline [text-decoration-color:var(--journal-rule)] [text-underline-offset:5px]">
                  Visit project <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
