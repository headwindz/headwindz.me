'use client'

import { Suspense, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Link from '@/components/Link'
import {
  aiCategories,
  resourceFormat,
  aiResources,
  isAiCategory,
  type AiCategory,
} from '@/data/aiResources'
import { aiCopy, updateAiSearch } from '../../lib/ai-resources'

function Library({ selected }: { selected: AiCategory | '' }) {
  const t = aiCopy
  const categories = Object.keys(aiCategories) as AiCategory[]
  const categorySelect = useRef<HTMLSelectElement>(null)
  const matches = selected
    ? aiResources.filter((resource) => resource.notes[selected])
    : aiResources
  const visibleCategories = selected ? [selected] : categories
  const count = matches.length
  const countLabel = `${count} ${count === 1 ? 'resource' : 'resources'}`

  return (
    <section className="library" aria-labelledby="ai-library-title">
      <h1 id="ai-library-title">{t.library}</h1>
      <div className="library-tools">
        <label className="category-select">
          {t.category}
          <select
            ref={categorySelect}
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
      <div className="filter-status">
        <p className="meta" role="status">
          {countLabel}
        </p>
        {selected && (
          <button
            type="button"
            className="clear-filters"
            onClick={() => {
              updateAiSearch({ category: null })
              categorySelect.current?.focus()
            }}
          >
            {t.clear}
          </button>
        )}
      </div>
      {visibleCategories.map((category) => {
        const entries = matches.filter((resource) => resource.notes[category])
        if (!entries.length) return null
        const id = `ai-category-${category}`
        return (
          <section className="category-group" key={category} aria-labelledby={id}>
            <h2 id={id}>{aiCategories[category]}</h2>
            <ul>
              {entries.map((resource) => {
                const cardCategories = categories.filter((key) => resource.notes[key])
                const format = resourceFormat(resource)
                return (
                  <li className="resource-card" key={resource.href}>
                    <div className="card-body">
                      <p className="card-provider">{resource.provider}</p>
                      <h3>
                        <Link href={resource.href}>
                          {resource.title}
                          <span className="outbound" aria-hidden="true">
                            <ArrowUpRight size={17} />
                          </span>
                        </Link>
                      </h3>
                      <p className="annotation">{resource.notes[category]}</p>
                      {(format || cardCategories.length > 0) && (
                        <div className="topic-tags">
                          {format && <span className="resource-format">{format}</span>}
                          {cardCategories.map((key) => (
                            <button
                              key={key}
                              type="button"
                              aria-label={t.filterBy + aiCategories[key]}
                              onClick={() => {
                                updateAiSearch({ category: key })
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
  const category = useSearchParams().get('category')
  return <Library selected={isAiCategory(category) ? category : ''} />
}

export default function AiResourceLibrary() {
  return (
    <Suspense fallback={<Library selected="" />}>
      <LinkedLibrary />
    </Suspense>
  )
}
