'use client'

import { Suspense, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight, ChevronDown, SlidersHorizontal } from 'lucide-react'
import Link from '@/components/Link'
import { aiCategories, isAiCategory, type AiCategory } from '@/data/aiCategories'
import type { AiTopic } from '@/data/aiRoadmap'
import { resourceFormat, aiResources } from '@/data/aiResources'
import { aiCopy, updateAiSearch } from '../../lib/ai-resources'

function Library({ selected, tag = '' }: { selected: AiCategory | ''; tag?: AiTopic | '' }) {
  const t = aiCopy
  const categories = Object.keys(aiCategories) as AiCategory[]
  const categorySelect = useRef<HTMLSelectElement>(null)
  const matches = aiResources.filter(
    (resource) =>
      (!selected || resource.category === selected) && (!tag || resource.tags.includes(tag))
  )
  const visibleCategories = selected ? [selected] : categories
  const count = matches.length
  const countLabel = `${count} ${count === 1 ? 'resource' : 'resources'}`

  return (
    <section className="px-4 py-5 sm:px-8 sm:py-7" aria-label="Resource catalog">
      <div className="border-b border-[var(--journal-rule)] pb-4">
        <label className="relative grid max-w-72 gap-1 text-xs font-semibold text-[var(--journal-muted)] [&>svg]:pointer-events-none [&>svg]:absolute [&>svg]:right-3 [&>svg]:bottom-3.5">
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal size={13} aria-hidden="true" />
            {t.category}
          </span>
          <select
            ref={categorySelect}
            className="min-h-11 w-full cursor-pointer appearance-none rounded-lg border border-[var(--journal-rule)] bg-[var(--journal-card)] bg-none py-2 pr-9 pl-3 text-sm font-medium text-[var(--journal-ink)] focus:ring-0"
            value={selected}
            onChange={(event) => updateAiSearch({ category: event.target.value })}
          >
            <option value="">{t.allCategories}</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {aiCategories[category]}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>
      </div>
      <div className="flex min-h-12 items-center justify-between gap-3">
        <p className="text-sm text-[var(--journal-muted)]" role="status">
          {countLabel}
          {tag ? ` tagged ${aiCategories[tag]}` : ''}
        </p>
        {(selected || tag) && (
          <button
            type="button"
            className="min-h-11 shrink-0 text-sm font-semibold text-[var(--journal-accent)] underline underline-offset-4"
            onClick={() => {
              updateAiSearch({ category: null, tag: null })
              categorySelect.current?.focus()
            }}
          >
            {t.clear}
          </button>
        )}
      </div>
      {visibleCategories.map((category) => {
        const entries = matches.filter((resource) => resource.category === category)
        if (!entries.length) return null
        const id = `ai-category-${category}`
        return (
          <section className="grid gap-3 pb-8 last:pb-0" key={category} aria-labelledby={id}>
            <div className="flex items-center gap-3 border-b border-[var(--journal-rule)] pb-2">
              <h2 id={id} className="text-xl font-semibold tracking-tight sm:text-2xl">
                {aiCategories[category]}
              </h2>
              <span className="font-mono text-xs text-[var(--journal-muted)]">
                {entries.length}
              </span>
            </div>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {entries.map((resource) => {
                const tags = resource.tags
                const format = resourceFormat(resource)
                return (
                  <li
                    className="group relative min-w-0 rounded-xl border border-[var(--journal-rule)] bg-[var(--journal-card)] transition-colors focus-within:border-[var(--journal-muted)] hover:border-[var(--journal-muted)] motion-reduce:transition-none"
                    key={resource.href}
                  >
                    <div className="flex h-full flex-col p-4 sm:p-5">
                      <p className="mb-2 pr-10 font-mono text-xs text-[var(--journal-muted)]">
                        {resource.provider}
                      </p>
                      <h3 className="pr-10 text-lg leading-tight font-semibold tracking-tight [overflow-wrap:anywhere]">
                        <Link
                          href={resource.href}
                          className="after:absolute after:inset-0 after:rounded-xl hover:text-[var(--journal-accent)] focus-visible:after:outline-2 focus-visible:after:outline-[var(--journal-accent)]"
                        >
                          {resource.title}
                          <span
                            className="absolute top-4 right-4 grid size-8 place-items-center rounded-md bg-[var(--notebook-note)] text-[var(--journal-accent)] transition-colors group-hover:bg-[var(--notebook-mark)] group-hover:text-[var(--journal-ink)] motion-reduce:transition-none"
                            aria-hidden="true"
                          >
                            <ArrowUpRight size={17} />
                          </span>
                        </Link>
                      </h3>
                      {(format || tags.length > 0) && (
                        <div className="pointer-events-none relative mt-auto flex flex-wrap items-center gap-1.5 pt-4 text-xs">
                          {format && (
                            <span className="inline-flex min-h-8 items-center rounded-md bg-[var(--notebook-note)] px-2 font-semibold text-[var(--journal-accent)]">
                              {format}
                            </span>
                          )}
                          {tags.map((key) => (
                            <button
                              key={key}
                              type="button"
                              aria-label={t.filterBy + aiCategories[key]}
                              aria-pressed={tag === key}
                              className="pointer-events-auto min-h-8 rounded-md border border-[var(--journal-rule)] px-2 text-left text-[var(--journal-muted)] hover:border-[var(--journal-muted)] hover:text-[var(--journal-accent)] aria-pressed:bg-[var(--notebook-note)] [@media(pointer:coarse)]:min-h-11"
                              onClick={() => {
                                updateAiSearch({ category: null, tag: key })
                                categorySelect.current?.focus()
                              }}
                            >
                              {aiCategories[key]}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </section>
  )
}

function LinkedLibrary() {
  const params = useSearchParams()
  const category = params.get('category')
  const tag = params.get('tag')
  return (
    <Library
      selected={isAiCategory(category) ? category : ''}
      tag={isAiCategory(tag) && tag !== 'general' ? tag : ''}
    />
  )
}

export default function AiResourceLibrary() {
  return (
    <Suspense fallback={<Library selected="" />}>
      <LinkedLibrary />
    </Suspense>
  )
}
