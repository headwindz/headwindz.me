'use client'
import { useLocale } from '@/components/LocaleProvider'
import { resourceMessages } from '@/data/i18n/resources'

import { Suspense, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { ChevronRight, X } from 'lucide-react'
import Link from '@/components/Link'
import AgentMapCanvas from './AgentMapCanvas'
import { isAiCategory } from '@/data/aiCategories'
import { aiAgentNodes, aiAgentEdges, aiTopics, type AiTopic } from '@/data/aiRoadmap'
import { aiResources } from '@/data/aiResources'
import { aiLibraryPath, updateAiSearch } from '../../lib/ai-resources'

function MapContent({ selected }: { selected: AiTopic | null }) {
  const t = resourceMessages(useLocale())
  const aiCategories = t.categories
  const drawerHeading = useRef<HTMLHeadingElement>(null)
  const map = useRef<HTMLElement>(null)
  const requestedFocus = useRef<AiTopic | 'drawer' | null>(null)
  const topic = selected ? aiTopics[selected] : null
  const entries = selected ? aiResources.filter((resource) => resource.tags.includes(selected)) : []

  useEffect(() => {
    if (!requestedFocus.current) return
    const destination =
      requestedFocus.current === 'drawer'
        ? drawerHeading.current
        : map.current?.querySelector<HTMLButtonElement>(`[data-topic="${requestedFocus.current}"]`)
    requestedFocus.current = null
    destination?.focus({ preventScroll: true })
    if (destination === drawerHeading.current) {
      destination?.closest('aside')?.scrollTo({ top: 0 })
    } else {
      destination?.scrollIntoView({ block: 'nearest' })
    }
  }, [selected])

  function openTopic(key: AiTopic) {
    if (selected === key) {
      drawerHeading.current?.focus({ preventScroll: true })
      drawerHeading.current?.closest('aside')?.scrollTo({ top: 0 })
      return
    }
    requestedFocus.current = 'drawer'
    updateAiSearch({ topic: key }, !selected)
  }

  function closeTopic() {
    requestedFocus.current = selected
    updateAiSearch({ topic: null })
  }

  const neighbors = new Set<AiTopic>()
  const connections = aiAgentEdges.filter((edge) => {
    if (edge.source !== selected && edge.target !== selected) return false
    neighbors.add(edge.source === selected ? edge.target : edge.source)
    return true
  })
  const visibleNodes = new Map<AiTopic, { x: number; y: number }>(
    aiAgentNodes.map(({ topic, x, y }) => [topic, { x, y }])
  )

  return (
    <div
      className="map-layout [.ai-resources_&_>_section]:min-w-0"
      data-drawer-open={selected ? '' : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && selected) {
          event.preventDefault()
          closeTopic()
        }
      }}
    >
      <section aria-label={t.knowledge}>
        <nav ref={map} aria-label={t.network}>
          <AgentMapCanvas>
            <div className="relative h-[920px] w-full min-w-[1000px]">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
                viewBox="0 0 1000 920"
                preserveAspectRatio="none"
              >
                {aiAgentEdges.map((edge) => {
                  const source = visibleNodes.get(edge.source)!
                  const target = visibleNodes.get(edge.target)!
                  const active = edge.source === selected || edge.target === selected
                  return (
                    <line
                      key={`${edge.source}:${edge.target}`}
                      x1={`${source.x / 10}%`}
                      y1={source.y}
                      x2={`${target.x / 10}%`}
                      y2={target.y}
                      className={`stroke-[var(--journal-muted)] transition-opacity motion-reduce:transition-none ${selected && !active ? 'opacity-10' : active ? 'stroke-[var(--journal-accent)] opacity-100' : 'opacity-40'}`}
                      strokeWidth={active ? 2.5 : 1.2}
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
              </svg>
              {aiAgentNodes.map(({ topic: key, x, y }) => {
                const active = selected === key
                const connected = neighbors.has(key)
                return (
                  <button
                    key={key}
                    type="button"
                    data-topic={key}
                    aria-controls="ai-topic-drawer"
                    aria-pressed={active}
                    onClick={() => openTopic(key)}
                    style={{ left: `${x / 10}%`, top: y }}
                    className={`group absolute flex min-h-11 w-[150px] -translate-x-1/2 -translate-y-3 flex-col items-center justify-start gap-1 rounded-lg px-1 pb-1 text-center transition-opacity focus-visible:opacity-100 motion-reduce:transition-none ${selected && !active && !connected ? 'opacity-40 hover:opacity-100' : 'opacity-100'}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-6 shrink-0 place-items-center rounded-full bg-[var(--journal-paper)] ${active ? 'ring-2 ring-[var(--journal-accent)] ring-offset-4 ring-offset-[var(--journal-paper)]' : ''}`}
                    >
                      <span
                        className={`block rounded-full border-2 border-[var(--journal-accent)] transition-colors group-hover:bg-[var(--notebook-mark)] motion-reduce:transition-none ${active ? 'size-4 bg-[var(--journal-accent)]' : connected ? 'size-3 bg-[var(--notebook-mark)]' : 'size-3 bg-[var(--journal-card)]'}`}
                      />
                    </span>
                    <span
                      className={`rounded-md border border-[var(--journal-rule)] px-1.5 py-0.5 text-[13px] leading-tight ${active ? 'bg-[var(--notebook-mark)] font-bold text-[var(--journal-ink)]' : 'bg-[var(--journal-card)] font-semibold text-[var(--journal-ink)]'}`}
                    >
                      {aiCategories[key]}
                    </span>
                  </button>
                )
              })}
            </div>
          </AgentMapCanvas>
        </nav>
      </section>
      <aside
        className="focus shadow-2xl max-[759px]:fixed max-[759px]:inset-x-4 max-[759px]:bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-[759px]:z-50 max-[759px]:max-h-[min(60dvh,32rem)] max-[759px]:scroll-pt-16 max-[759px]:overflow-y-auto max-[759px]:overscroll-contain max-[759px]:rounded-2xl max-[759px]:border max-[759px]:border-[var(--journal-rule)] [.ai-resources_&]:min-w-0 [.ai-resources_&]:[animation:ai-drawer-up_210ms_cubic-bezier(0.2,_0.7,_0.3,_1)] [.ai-resources_&]:bg-[var(--journal-card)] min-[760px]:[.ai-resources_&]:fixed min-[760px]:[.ai-resources_&]:inset-y-0 min-[760px]:[.ai-resources_&]:right-0 min-[760px]:[.ai-resources_&]:z-50 min-[760px]:[.ai-resources_&]:w-[min(28rem,45vw)] min-[760px]:[.ai-resources_&]:overflow-y-auto min-[760px]:[.ai-resources_&]:overscroll-contain min-[760px]:[.ai-resources_&]:p-[clamp(1rem,3%,1.55rem)] motion-reduce:[.ai-resources_.map-layout[data-drawer-open]_&]:animate-none min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[animation-name:ai-drawer-side] min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[border-left:1px_solid_var(--journal-rule)]"
        id="ai-topic-drawer"
        aria-labelledby={selected ? 'ai-drawer-title' : undefined}
        hidden={!selected}
      >
        {selected && topic && (
          <>
            <div className="max-[759px]:sticky max-[759px]:top-0 max-[759px]:z-10 max-[759px]:items-center max-[759px]:bg-[var(--journal-card)] max-[759px]:py-2 max-[759px]:pr-2 max-[759px]:pl-4 min-[760px]:items-start [.ai-resources_&]:flex [.ai-resources_&]:justify-between [.ai-resources_&]:gap-[0.65rem] [.ai-resources_&_h2]:min-w-0 [.ai-resources_&_h2]:text-xl [.ai-resources_&_h2]:font-semibold [.ai-resources_&_h2]:tracking-tight [.ai-resources_&_h2]:[text-wrap:initial] [.ai-resources_&_h2]:[overflow-wrap:anywhere] min-[760px]:[.ai-resources_&_h2]:text-[clamp(1.6rem,_3.2vw,_2.35rem)]">
              <h2 id="ai-drawer-title" ref={drawerHeading} tabIndex={-1}>
                {aiCategories[selected]}
              </h2>
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-lg text-[var(--journal-muted)] hover:bg-[var(--journal-paper)] hover:text-[var(--journal-ink)]"
                aria-label={t.closeDrawer}
                onClick={closeTopic}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="lead max-[759px]:px-4 max-[759px]:text-sm max-[759px]:leading-relaxed [.ai-resources_&]:mt-[0.6rem] [.ai-resources_&]:max-w-[52ch] [.ai-resources_&]:text-[var(--journal-muted)] max-[759px]:[.ai-resources_&]:mt-0">
              {t.descriptions?.[selected] ?? topic.description}
            </p>
            <div className="mt-5 grid gap-5 max-[759px]:mt-4 max-[759px]:px-4 max-[759px]:pb-4">
              <section
                aria-labelledby="ai-drawer-resources"
                className="min-[760px]:rounded-xl min-[760px]:bg-[var(--journal-paper)] min-[760px]:p-3"
              >
                <h3 id="ai-drawer-resources" className="mb-2 text-sm font-semibold">
                  {t.curated}
                </h3>
                <ul className="grid gap-2">
                  {entries.length === 0 && (
                    <li className="text-sm text-[var(--journal-muted)]">{t.empty}</li>
                  )}
                  {entries.slice(0, 4).map((resource) => {
                    return (
                      <li key={resource.href}>
                        <p className="block text-sm text-[var(--journal-muted)]">
                          {resource.provider}
                        </p>
                        <Link
                          href={resource.href}
                          className="font-semibold [overflow-wrap:anywhere] hover:underline max-[759px]:block max-[759px]:text-sm"
                        >
                          {resource.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <Link
                  className="inline-flex min-h-8 items-center text-sm text-[var(--journal-accent)] underline underline-offset-2 [@media(pointer:coarse)]:min-h-11"
                  href={`${aiLibraryPath}?tag=${selected}`}
                >
                  {t.browse}
                </Link>
              </section>
              <section aria-labelledby="ai-drawer-related">
                <h3 id="ai-drawer-related" className="mb-1 text-sm font-semibold">
                  {t.connected}
                </h3>
                <ul>
                  {(connections.length
                    ? connections.map((edge) => ({
                        key: edge.source === selected ? edge.target : edge.source,
                        description: edge.description,
                      }))
                    : (Object.keys(topic.related) as AiTopic[]).map((key) => ({
                        key,
                        description: topic.related[key],
                      }))
                  ).map(({ key, description }) => (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => openTopic(key)}
                        className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-lg py-1.5 text-left hover:bg-[var(--journal-paper)]"
                      >
                        <span>
                          <span className="block font-semibold text-[var(--journal-ink)] group-hover:text-[var(--journal-accent)]">
                            {aiCategories[key]}
                          </span>
                          <span className="block text-sm text-[var(--journal-muted)]">
                            {t.descriptions?.[key] ?? description}
                          </span>
                        </span>
                        <ChevronRight
                          size={16}
                          className="shrink-0 text-[var(--journal-muted)]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function LinkedMap() {
  const topic = useSearchParams().get('topic')
  return <MapContent selected={isAiCategory(topic) && topic !== 'general' ? topic : null} />
}

export default function AiKnowledgeMap() {
  return (
    <Suspense fallback={<MapContent selected={null} />}>
      <LinkedMap />
    </Suspense>
  )
}
