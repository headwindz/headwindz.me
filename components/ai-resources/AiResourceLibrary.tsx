'use client'
import { useLocale } from '@/components/LocaleProvider'
import { resourceMessages } from '@/data/i18n/resources'

import { Suspense, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight, ChevronDown, X } from 'lucide-react'
import Link from '@/components/Link'
import { aiCategories, isAiCategory, type AiCategory } from '@/data/aiCategories'
import type { AiTopic } from '@/data/aiRoadmap'
import { resourceFormat, aiResources } from '@/data/aiResources'
import { updateAiSearch } from '../../lib/ai-resources'

const categories = Object.keys(aiCategories) as AiCategory[]
const populatedCategories = categories.filter((category) =>
  aiResources.some((resource) => resource.category === category)
)

function ResourceTags({
  tags,
  active,
  onFilter,
}: {
  tags: readonly AiTopic[]
  active: AiTopic | ''
  onFilter: (tag: AiTopic | null) => void
}) {
  const t = resourceMessages(useLocale())
  const aiCategories = t.categories
  const [expanded, setExpanded] = useState(false)
  const limit = 3
  const visible = expanded ? tags : tags.slice(0, limit)
  const shown =
    active && !visible.includes(active) && tags.includes(active)
      ? [...visible.slice(0, limit - 1), active]
      : visible

  return (
    <>
      {shown.map((key) => (
        <button
          key={key}
          type="button"
          aria-label={t.filter + aiCategories[key]}
          aria-pressed={active === key}
          className="pointer-events-auto min-h-8 rounded-md border border-[var(--journal-rule)] px-2 text-left text-[var(--journal-muted)] hover:border-[var(--journal-muted)] hover:text-[var(--journal-accent)] aria-pressed:bg-[var(--notebook-note)] [@media(pointer:coarse)]:min-h-11"
          onClick={() => onFilter(active === key ? null : key)}
        >
          {aiCategories[key]}
        </button>
      ))}
      {tags.length > limit && (
        <button
          type="button"
          aria-expanded={expanded}
          className="pointer-events-auto min-h-8 rounded-md px-2 font-semibold text-[var(--journal-accent)] hover:bg-[var(--notebook-note)] [@media(pointer:coarse)]:min-h-11"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? t.less : t.more(tags.length - limit)}
        </button>
      )}
    </>
  )
}

function Library({ selected, tag = '' }: { selected: AiCategory | ''; tag?: AiTopic | '' }) {
  const t = resourceMessages(useLocale())
  const aiCategories = t.categories
  const resultsStatus = useRef<HTMLParagraphElement>(null)
  const matches = aiResources.filter((resource) =>
    tag ? resource.tags.includes(tag) : !selected || resource.category === selected
  )
  const visibleCategories = selected ? [selected] : categories
  const count = matches.length
  const countLabel = t.count(count)

  function filterByTag(nextTag: AiTopic | null) {
    updateAiSearch({ category: null, tag: nextTag }, true)
    resultsStatus.current?.focus()
  }

  return (
    <section className="px-4 py-5 sm:px-8 sm:py-7" aria-label={t.catalog}>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <label className="relative grid w-full max-w-72 gap-1 text-xs font-semibold text-[var(--journal-muted)]">
          {t.topics}
          <select
            className="min-h-11 w-full cursor-pointer appearance-none truncate rounded-lg border border-[var(--journal-rule)] bg-[var(--journal-card)] bg-none py-2 pr-9 pl-3 text-base font-medium text-[var(--journal-ink)] focus:ring-0"
            value={selected}
            onChange={(event) => updateAiSearch({ category: event.target.value, tag: null }, true)}
          >
            <option value="">{t.all}</option>
            {selected && !populatedCategories.includes(selected) && (
              <option value={selected}>{aiCategories[selected]}</option>
            )}
            {populatedCategories.map((category) => (
              <option key={category} value={category}>
                {aiCategories[category]}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 bottom-3.5"
            aria-hidden="true"
          />
        </label>
        {tag && (
          <button
            type="button"
            aria-label={t.remove + aiCategories[tag]}
            className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg border border-[var(--journal-rule)] bg-[var(--notebook-note)] px-3 text-left text-sm text-[var(--journal-ink)] hover:border-[var(--journal-accent)]"
            onClick={() => filterByTag(null)}
          >
            {t.tag}
            {aiCategories[tag]}
            <X size={15} className="shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
      <p
        ref={resultsStatus}
        tabIndex={-1}
        className="flex min-h-12 items-center text-sm text-[var(--journal-muted)]"
        role="status"
      >
        {countLabel}
      </p>
      {count === 0 && (
        <p className="border-t border-[var(--journal-rule)] py-4 text-sm text-[var(--journal-muted)]">
          {tag ? t.noTag : t.none}
        </p>
      )}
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
                              {t.format(format)}
                            </span>
                          )}
                          <ResourceTags tags={tags} active={tag} onFilter={filterByTag} />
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
  const tagParam = params.get('tag')
  const tag = isAiCategory(tagParam) && tagParam !== 'general' ? tagParam : ''
  return <Library selected={!tag && isAiCategory(category) ? category : ''} tag={tag} />
}

export default function AiResourceLibrary() {
  return (
    <Suspense fallback={<Library selected="" />}>
      <LinkedLibrary />
    </Suspense>
  )
}
