'use client'

import { Suspense, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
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
    <section
      className="library [.ai-resources_&]:mx-auto [.ai-resources_&]:max-w-264 [.ai-resources_&]:[padding:clamp(1.15rem,_4%,_2.6rem)_clamp(0.95rem,_4%,_2.4rem)_2.5rem] [.ai-resources_&_h1]:[font-family:var(--font-ai-serif),_Georgia,_serif] [.ai-resources_&_h1]:text-[clamp(3rem,_7vw,_5.4rem)] [.ai-resources_&_h1]:leading-[0.98] [.ai-resources_&_h1]:font-normal [.ai-resources_&_h1]:tracking-[-0.025em] [.ai-resources:lang(en)_&_h1]:font-sans [.ai-resources:lang(en)_&_h1]:text-[clamp(2.25rem,_5vw,_3.65rem)] [.ai-resources:lang(en)_&_h1]:leading-[1.08] [.ai-resources:lang(en)_&_h1]:font-bold"
      aria-labelledby="ai-library-title"
    >
      <h1 id="ai-library-title">{t.library}</h1>
      <div className="[.ai-resources_&]:mt-5 [.ai-resources_&]:[width:min(100%,_15rem)] [.ai-resources_&]:rounded-[10px] [.ai-resources_&]:bg-[var(--surface)] [.ai-resources_&]:[border:1px_solid_var(--rule)] [.ai-resources:lang(en)_&]:[width:min(100%,_18rem)] [.ai-resources:lang(en)_&]:border-0 [.ai-resources:lang(en)_&]:bg-transparent">
        <label className="[.ai-resources_&]:grid [.ai-resources_&]:gap-[0.2rem] [.ai-resources_&]:[padding:0.55rem_0.85rem_0.35rem] [.ai-resources_&]:text-[0.78rem] [.ai-resources_&]:font-[650] [.ai-resources_&_select]:min-h-11 [.ai-resources_&_select]:w-full [.ai-resources_&_select]:min-w-0 [.ai-resources_&_select]:[appearance:auto] [.ai-resources_&_select]:rounded-[3px] [.ai-resources_&_select]:border-0 [.ai-resources_&_select]:[padding:0_0.1rem] [.ai-resources_&_select]:text-base [.ai-resources_&_select]:font-normal [.ai-resources_&:focus-within]:[box-shadow:inset_0_-2px_var(--forest)] [.ai-resources:lang(en)_&]:relative [.ai-resources:lang(en)_&]:gap-[0.35rem] [.ai-resources:lang(en)_&]:p-0 [.ai-resources:lang(en)_&]:text-[var(--quiet)] [.ai-resources:lang(en)_&]:shadow-none [.ai-resources:lang(en)_&_select]:cursor-pointer [.ai-resources:lang(en)_&_select]:[appearance:none] [.ai-resources:lang(en)_&_select]:rounded-[8px] [.ai-resources:lang(en)_&_select]:bg-[var(--surface)] [.ai-resources:lang(en)_&_select]:[padding:0.55rem_2.65rem_0.55rem_0.85rem] [.ai-resources:lang(en)_&_select]:text-[var(--ink)] [.ai-resources:lang(en)_&_select]:[border:1px_solid_var(--rule)] [.ai-resources:lang(en)_&_select:focus]:[border-color:var(--wire)] [.ai-resources:lang(en)_&_select:focus]:shadow-none [.ai-resources:lang(en)_&_select:hover]:[border-color:var(--wire)] [.ai-resources:lang(en)_&_svg]:pointer-events-none [.ai-resources:lang(en)_&_svg]:absolute [.ai-resources:lang(en)_&_svg]:[inset-inline-end:0.85rem] [.ai-resources:lang(en)_&_svg]:bottom-[14px]">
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
      <div className="[.ai-resources_&]:flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:justify-between [.ai-resources_&]:[gap:0.5rem_1rem]">
        <p
          className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]"
          role="status"
        >
          {countLabel}
          {tag ? ` tagged ${aiCategories[tag]}` : ''}
        </p>
        {(selected || tag) && (
          <button
            type="button"
            className="[.ai-resources_&]:min-h-11 [.ai-resources_&]:border-0 [.ai-resources_&]:bg-transparent [.ai-resources_&]:[padding:0.25rem_0] [.ai-resources_&]:text-[0.85rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:underline [.ai-resources_&]:[text-underline-offset:0.18em]"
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
          <section
            className="[.ai-resources_&]:grid [.ai-resources_&]:gap-[0.8rem] [.ai-resources_&]:[padding:0.45rem_0_1.65rem] [.ai-resources_&_h2]:flex [.ai-resources_&_h2]:items-center [.ai-resources_&_h2]:gap-[0.85rem] [.ai-resources_&_h2]:[font-family:var(--font-ai-serif),_Georgia,_serif] [.ai-resources_&_h2]:text-[clamp(1.65rem,_3.3vw,_2.1rem)] [.ai-resources_&_h2]:leading-[1.05] [.ai-resources_&_h2]:font-normal [.ai-resources_&_h2::after]:h-[1px] [.ai-resources_&_h2::after]:[flex:1_0_1rem] [.ai-resources_&_h2::after]:bg-[var(--rule)] [.ai-resources_&_h2::after]:[content:''] [.ai-resources_&_ul]:grid [.ai-resources_&_ul]:grid-cols-[repeat(auto-fill,_minmax(min(100%,_21.5rem),_1fr))] [.ai-resources_&_ul]:gap-[0.8rem] [.ai-resources:lang(en)_&_h2]:font-sans [.ai-resources:lang(en)_&_h2]:text-[clamp(1.25rem,_3vw,_1.65rem)] [.ai-resources:lang(en)_&_h2]:leading-[1.25] [.ai-resources:lang(en)_&_h2]:font-[650]"
            key={category}
            aria-labelledby={id}
          >
            <h2 id={id}>{aiCategories[category]}</h2>
            <ul>
              {entries.map((resource) => {
                const tags = resource.tags
                const format = resourceFormat(resource)
                return (
                  <li
                    className="[.ai-resources_&]:relative [.ai-resources_&]:min-w-0 [.ai-resources_&]:rounded-[12px] [.ai-resources_&]:bg-[var(--surface)] [.ai-resources_&]:[border:1px_solid_var(--rule)] [.ai-resources_&_a]:font-[690] [.ai-resources_&_a]:[overflow-wrap:anywhere] [.ai-resources_&:is(:hover,_:focus-within)]:[border-color:var(--wire)]"
                    key={resource.href}
                  >
                    <div className="card-body [.ai-resources_&]:[padding:1rem_1.15rem] [.ai-resources_&_a]:text-[var(--ink)] [.ai-resources_&_a]:no-underline [.ai-resources_&_a::after]:absolute [.ai-resources_&_a::after]:inset-0 [.ai-resources_&_a::after]:rounded-[inherit] [.ai-resources_&_a::after]:[content:''] [.ai-resources_&_a:focus-visible::after]:rounded-[12px] [.ai-resources_&_a:focus-visible::after]:[outline:2px_solid_var(--forest)] [.ai-resources_&_a:focus-visible::after]:[outline-offset:2px] [.ai-resources_&_a:is(:focus-visible,_:hover)]:text-[var(--forest)] [.ai-resources_&_h3]:mr-[2.85rem] [.ai-resources_&_h3]:text-[clamp(1.04rem,_2vw,_1.25rem)] [.ai-resources_&_h3]:leading-[1.24] [.ai-resources_&_h3]:tracking-[-0.018em]">
                      <p className="[.ai-resources_&]:[margin:0_2.85rem_0.35rem_0] [.ai-resources_&]:text-[0.77rem] [.ai-resources_&]:font-semibold [.ai-resources_&]:text-[var(--quiet)]">
                        {resource.provider}
                      </p>
                      <h3>
                        <Link href={resource.href}>
                          {resource.title}
                          <span
                            className="[.ai-resources_&]:absolute [.ai-resources_&]:top-[0.9rem] [.ai-resources_&]:right-[0.95rem] [.ai-resources_&]:grid [.ai-resources_&]:h-[2.15rem] [.ai-resources_&]:w-[2.15rem] [.ai-resources_&]:place-items-center [.ai-resources_&]:rounded-full [.ai-resources_&]:bg-[var(--halo)] [.ai-resources_&]:text-[var(--forest)]"
                            aria-hidden="true"
                          >
                            <ArrowUpRight size={17} />
                          </span>
                        </Link>
                      </h3>
                      {(format || tags.length > 0) && (
                        <div className="[.ai-resources_&]:pointer-events-none [.ai-resources_&]:relative [.ai-resources_&]:mt-[0.3rem] [.ai-resources_&]:flex [.ai-resources_&]:flex-wrap [.ai-resources_&]:items-center [.ai-resources_&]:[gap:0_0.55rem] [.ai-resources_&]:text-xs [.ai-resources_&]:text-[var(--quiet)] [.ai-resources_&_button]:[pointer-events:auto] [.ai-resources_&_button]:min-h-7 [.ai-resources_&_button]:border-0 [.ai-resources_&_button]:bg-transparent [.ai-resources_&_button]:p-0 [.ai-resources_&_button]:text-left [.ai-resources_&_button]:text-[inherit] [.ai-resources_&_button]:text-[var(--forest)] [.ai-resources_&_button]:underline [.ai-resources_&_button]:[text-underline-offset:0.16em] [.ai-resources:lang(en)_&]:mt-[0.8rem] [.ai-resources:lang(en)_&]:gap-[0.35rem] [.ai-resources:lang(en)_&_button]:rounded-[7px] [.ai-resources:lang(en)_&_button]:bg-[var(--surface)] [.ai-resources:lang(en)_&_button]:px-[0.55rem] [.ai-resources:lang(en)_&_button]:no-underline [.ai-resources:lang(en)_&_button]:[border:1px_solid_var(--rule)] [.ai-resources:lang(en)_&_button:hover]:[border-color:var(--wire)] [.ai-resources:lang(en)_&_button:hover]:bg-[var(--halo)] [@media(pointer:_coarse)]:[.ai-resources_&_button]:min-h-11">
                          {format && (
                            <span className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-7 [.ai-resources_&]:items-center [.ai-resources_&]:rounded-[7px] [.ai-resources_&]:bg-[var(--halo)] [.ai-resources_&]:px-[0.55rem] [.ai-resources_&]:text-[var(--forest)]">
                              {format}
                            </span>
                          )}
                          {tags.map((key) => (
                            <button
                              key={key}
                              type="button"
                              aria-label={t.filterBy + aiCategories[key]}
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
