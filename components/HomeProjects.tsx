'use client'
import { useLocale, useMessages } from './LocaleProvider'
import { ArrowUpRight } from 'lucide-react'
import { projectsFor } from '@/data/projectsData'
import Image from './Image'
import Link from './Link'

export default function HomeProjects() {
  const projects = projectsFor(useLocale())
  const t = useMessages()
  return (
    <>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="!mb-0">{t.nav.projects}</h2>
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 text-sm">
          {t.projects.all} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul className="!list-none divide-y divide-[#3d4a42] border-y border-[#3d4a42] !pl-0">
        {projects.slice(0, 4).map(({ title, href, imgSrc, thumbnailSrc, summary, description }) => (
          <li key={title} className="min-w-0 !p-0">
            <Link
              href={href || '/projects'}
              className="group flex items-center gap-3 rounded-sm px-1 py-3 !no-underline hover:bg-[#232d28] focus-visible:bg-[#232d28] sm:gap-5"
            >
              {imgSrc && (
                <Image
                  src={thumbnailSrc || imgSrc}
                  alt=""
                  width={544}
                  height={306}
                  unoptimized={Boolean(thumbnailSrc)}
                  sizes="(max-width: 639px) 80px, 128px"
                  className="aspect-video w-20 shrink-0 self-start rounded border border-[#485a4e] object-cover sm:w-32"
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-[#e6eee8] group-hover:underline">
                  {title}
                </h3>
                <p className="!mt-1 text-xs leading-snug! text-[#b1beb6] sm:text-sm">
                  {summary || description}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-[#b1beb6] group-hover:text-[#c0df99]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
