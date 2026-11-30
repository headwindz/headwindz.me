'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Link2, X } from 'lucide-react'
import Link from '@/components/Link'
import AgentMapCanvas from './AgentMapCanvas'
import { aiCategories, isAiCategory } from '@/data/aiCategories'
import { aiAgentNodes, aiAgentEdges, aiTopics, type AiTopic } from '@/data/aiRoadmap'
import { aiResources } from '@/data/aiResources'
import { aiCopy, aiLibraryPath, aiMapPath, updateAiSearch } from '../../lib/ai-resources'

function CopyTopicLink({ href }: { href: string }) {
  const [feedback, setFeedback] = useState<'copied' | 'failed'>()

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.origin).href)
      setFeedback('copied')
    } catch {
      setFeedback('failed')
    }
  }

  return (
    <div className="[.ai-resources_&]:mt-[0.35rem] [.ai-resources_&]:text-[0.85rem] [.ai-resources_&]:text-[var(--quiet)] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] [.ai-resources_&_a]:block [.ai-resources_&_a]:pb-[0.65rem] [.ai-resources_&_a]:[overflow-wrap:anywhere] [.ai-resources_&_a]:text-[var(--ink)] [.ai-resources_&_summary]:min-h-11 [.ai-resources_&_summary]:[align-content:center]">
      <button
        className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:gap-[0.4rem] [.ai-resources_&]:bg-transparent [.ai-resources_&]:text-[0.88rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&:hover]:underline [.ai-resources_&:hover]:[text-underline-offset:0.18em]"
        type="button"
        onClick={copyLink}
      >
        <Link2 size={16} aria-hidden="true" />
        Copy topic link
      </button>
      <div
        className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]"
        role="status"
      >
        {feedback === 'copied' && 'Topic link copied.'}
        {feedback === 'failed' && (
          <Link href={href}>Open topic link to copy it from the address bar</Link>
        )}
      </div>
    </div>
  )
}

function MapContent({ selected }: { selected: AiTopic | null }) {
  const t = aiCopy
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
    destination?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  function openTopic(key: AiTopic) {
    if (selected === key) {
      drawerHeading.current?.focus()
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
      <section aria-label="AI agent knowledge map">
        <nav ref={map} aria-label="AI agent concept network">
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
                      className={`stroke-[var(--wire)] transition-opacity motion-reduce:transition-none ${selected && !active ? 'opacity-10' : active ? 'stroke-[var(--forest)] opacity-100' : 'opacity-40'}`}
                      strokeWidth={active ? 2 : 1}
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
                      className={`grid size-6 shrink-0 place-items-center rounded-full bg-[var(--paper)] ${active ? 'ring-2 ring-[var(--forest)] ring-offset-4 ring-offset-[var(--paper)]' : ''}`}
                    >
                      <span
                        className={`block rounded-full border-2 border-[var(--forest)] transition-colors group-hover:bg-[var(--mark)] motion-reduce:transition-none ${active ? 'size-4 bg-[var(--forest)]' : connected ? 'size-3 bg-[var(--mark)]' : 'size-3 bg-[var(--paper)]'}`}
                      />
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[13px] leading-tight text-[var(--ink)] ${active ? 'bg-[var(--mark)] font-bold text-[#20291f]' : 'bg-[var(--paper)] font-medium'}`}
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
        className="focus max-[759px]:fixed max-[759px]:inset-x-0 max-[759px]:bottom-0 max-[759px]:z-50 max-[759px]:max-h-[60dvh] max-[759px]:overflow-y-auto max-[759px]:overscroll-contain [.ai-resources_&]:min-w-0 [.ai-resources_&]:[animation:ai-drawer-up_210ms_cubic-bezier(0.2,_0.7,_0.3,_1)] [.ai-resources_&]:bg-[var(--surface)] [.ai-resources_&]:p-[clamp(1rem,3%,1.55rem)] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] min-[760px]:[.ai-resources_&]:fixed min-[760px]:[.ai-resources_&]:inset-y-0 min-[760px]:[.ai-resources_&]:right-0 min-[760px]:[.ai-resources_&]:z-50 min-[760px]:[.ai-resources_&]:w-[min(28rem,45vw)] min-[760px]:[.ai-resources_&]:overflow-y-auto min-[760px]:[.ai-resources_&]:overscroll-contain motion-reduce:[.ai-resources_.map-layout[data-drawer-open]_&]:animate-none min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:border-t-0 min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[animation-name:ai-drawer-side] min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[border-left:1px_solid_var(--rule)]"
        id="ai-topic-drawer"
        aria-labelledby={selected ? 'ai-drawer-title' : undefined}
        hidden={!selected}
      >
        {selected && topic && (
          <>
            <div className="[.ai-resources_&]:flex [.ai-resources_&]:items-start [.ai-resources_&]:justify-between [.ai-resources_&]:gap-[0.65rem] [.ai-resources_&_h2]:min-w-0 [.ai-resources_&_h2]:text-[clamp(1.6rem,_3.2vw,_2.35rem)] [.ai-resources_&_h2]:[text-wrap:initial] [.ai-resources_&_h2]:[overflow-wrap:anywhere]">
              <h2 id="ai-drawer-title" ref={drawerHeading} tabIndex={-1}>
                {aiCategories[selected]}
              </h2>
              <button
                type="button"
                className="[.ai-resources_&]:min-h-11 [.ai-resources_&]:[flex:none] [.ai-resources_&]:rounded-[7px] [.ai-resources_&]:bg-transparent [.ai-resources_&]:px-[0.55rem] [.ai-resources_&]:py-[0.28rem] [.ai-resources_&]:text-[0.83rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:[border:1px_solid_var(--rule)] [.ai-resources_&:hover]:[border-color:var(--wire)] [.ai-resources:lang(en)_&]:grid [.ai-resources:lang(en)_&]:w-11 [.ai-resources:lang(en)_&]:place-items-center [.ai-resources:lang(en)_&]:p-0"
                aria-label={t.closeDrawer}
                onClick={closeTopic}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="lead [.ai-resources_&]:mt-[0.6rem] [.ai-resources_&]:max-w-[52ch] [.ai-resources_&]:text-[var(--quiet)]">
              {topic.description}
            </p>
            <div className="[.ai-resources_&]:mt-[1.15rem] [.ai-resources_&]:grid [.ai-resources_&]:gap-[1.2rem]">
              <section aria-labelledby="ai-drawer-resources">
                <div className="[.ai-resources_&]:m-0 [.ai-resources_&]:mb-[0.55rem] [.ai-resources_&]:flex [.ai-resources_&]:flex-wrap [.ai-resources_&]:items-center [.ai-resources_&]:justify-between [.ai-resources_&]:[gap:0.4rem_0.8rem]">
                  <h3 id="ai-drawer-resources">{t.curated}</h3>
                </div>
                <ul className="[.ai-resources_&_a]:font-[690] [.ai-resources_&_a]:[overflow-wrap:anywhere] [.ai-resources_&_li]:px-0 [.ai-resources_&_li]:py-[0.8rem] [.ai-resources_&_li]:[border-top:1px_solid_var(--rule)]">
                  {entries.length === 0 && (
                    <li className="text-sm text-[var(--quiet)]">
                      Resources for this concept are still being curated. Explore its connections
                      below.
                    </li>
                  )}
                  {entries.slice(0, 4).map((resource) => {
                    return (
                      <li key={resource.href}>
                        <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                          {resource.provider}
                        </p>
                        <Link href={resource.href}>{resource.title}</Link>
                      </li>
                    )
                  })}
                </ul>
                <Link
                  className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:border-0 [.ai-resources_&]:bg-transparent [.ai-resources_&]:px-0 [.ai-resources_&]:py-1 [.ai-resources_&]:text-left [.ai-resources_&]:text-[0.88rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:underline [.ai-resources_&]:[text-underline-offset:0.16em]"
                  href={`${aiLibraryPath}?tag=${selected}`}
                >
                  {t.browse}
                </Link>
                <CopyTopicLink key={selected} href={`${aiMapPath}?topic=${selected}`} />
              </section>
              <section
                className="related [.ai-resources_&]:pt-[0.9rem] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] [.ai-resources_&_button]:block [.ai-resources_&_button]:min-h-11 [.ai-resources_&_button]:w-full [.ai-resources_&_button]:border-0 [.ai-resources_&_button]:bg-transparent [.ai-resources_&_button]:px-0 [.ai-resources_&_button]:py-[0.65rem] [.ai-resources_&_button]:text-left [.ai-resources_&_button]:[border-top:1px_solid_var(--rule)] [.ai-resources_&_h3]:mb-[0.4rem]"
                aria-labelledby="ai-drawer-related"
              >
                <h3 id="ai-drawer-related">{t.connected}</h3>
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
                      <button type="button" onClick={() => openTopic(key)}>
                        <span className="[.ai-resources_&]:block [.ai-resources_&]:font-[680] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_.related_button:hover_&]:underline">
                          {aiCategories[key]}
                        </span>
                        <span className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                          {description}
                        </span>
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
