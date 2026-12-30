'use client'
import { useMessages } from './LocaleProvider'

import Image from './Image'
import Link from './Link'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { ArrowRight, X } from 'lucide-react'
import { useState } from 'react'

const Card = ({ title, description, imgSrc, href }) => {
  const t = useMessages().projects
  const [isImageOpen, setIsImageOpen] = useState(false)

  return (
    <div className="flex flex-col items-start sm:flex-row">
      <div className={imgSrc ? 'relative w-48 shrink-0 sm:w-3/10 sm:max-w-72' : 'hidden'}>
        {imgSrc && (
          <>
            <button
              onClick={() => setIsImageOpen(true)}
              className="notebook-project-image relative block aspect-video w-full [transform:rotate(-0.6deg)] cursor-pointer overflow-hidden rounded-lg [box-shadow:var(--notebook-shadow)] [border:1px_solid_var(--journal-rule)]"
              aria-label={t.preview(title)}
            >
              <Image
                alt={title}
                src={imgSrc}
                className="h-full w-full object-cover transition-opacity hover:opacity-90"
                width={544}
                height={306}
              />
            </button>
            <Dialog
              open={isImageOpen}
              onClose={() => setIsImageOpen(false)}
              className="relative z-70"
            >
              <div className="fixed inset-0 bg-black/85" aria-hidden="true" />
              <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4 sm:p-8">
                <DialogPanel className="relative max-w-6xl">
                  <DialogTitle className="sr-only">{t.preview(title)}</DialogTitle>
                  <button
                    className="absolute top-2 right-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-gray-950 text-white hover:bg-gray-800"
                    onClick={() => setIsImageOpen(false)}
                    aria-label={t.close}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <Image
                    alt={title}
                    src={imgSrc}
                    className="max-h-[85dvh] w-auto rounded-lg object-contain"
                    width={1920}
                    height={1080}
                  />
                </DialogPanel>
              </div>
            </Dialog>
          </>
        )}
      </div>
      <div
        className={`flex min-w-0 flex-1 flex-col justify-between gap-2 ${imgSrc ? 'pt-3 sm:pt-0 sm:pl-6' : ''}`}
      >
        <div className="space-y-2">
          <h2 className="font-sans text-[clamp(1.6rem,_3vw,_2rem)] leading-[1.3] font-semibold tracking-[-0.025em] text-gray-900 dark:text-gray-100">
            {href ? (
              <Link href={href} aria-label={t.link(title)}>
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>
          <p className="line-clamp-3 max-w-[40rem] text-base leading-7 text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
        {href && (
          <Link
            href={href}
            className="group inline-flex w-fit items-center gap-1 text-sm font-medium text-(--journal-accent) underline underline-offset-4 hover:decoration-2 focus-visible:decoration-2"
            aria-label={t.link(title)}
          >
            {t.view}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  )
}

export default Card
