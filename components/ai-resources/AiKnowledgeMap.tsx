'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Link2, X } from 'lucide-react'
import Link from '@/components/Link'
import {
  aiCategories,
  aiReadingPaths,
  aiResources,
  aiTopics,
  isAiCategory,
  type AiTopic,
} from '@/data/aiResources'
import {
  aiCopy,
  aiLibraryPath,
  aiMapPath,
  retrievalTutorial,
  updateAiSearch,
} from '../../lib/ai-resources'

const branches = [
  { label: 'grounding', topics: ['retrieval', 'embeddings'] },
  { label: 'actions', topics: ['tools', 'agents'] },
  { label: 'outputs', topics: ['outputs', 'guardrails'] },
] as const

function Line({ dashed = false }: { dashed?: boolean }) {
  return (
    <div
      className={
        dashed
          ? '[.ai-resources_&]:h-4 [.ai-resources_&]:w-0 [.ai-resources_&]:[justify-self:center] [.ai-resources_&]:[background:none] [.ai-resources_&]:[border-left:1px_dashed_var(--wire)] [.ai-resources_.lane_&]:h-full [.ai-resources_.map-path-node_&]:h-3'
          : '[.ai-resources_&]:h-4 [.ai-resources_&]:w-[1px] [.ai-resources_&]:[justify-self:center] [.ai-resources_&]:bg-[var(--wire)] [.ai-resources_.lane_&]:h-full [.ai-resources_.map-path-node_&]:h-3'
      }
      aria-hidden="true"
    />
  )
}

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
  const entries = selected ? aiResources.filter((resource) => resource.notes[selected]) : []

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

  function node(key: AiTopic) {
    return (
      <button
        type="button"
        data-topic={key}
        className={`node [.ai-resources_&]:grid [.ai-resources_&]:min-h-[46px] [.ai-resources_&]:min-w-0 [.ai-resources_&]:place-items-center [.ai-resources_&]:[border-radius:8px_11px_7px_10px] [.ai-resources_&]:[padding:0.5rem_0.35rem] [.ai-resources_&]:text-center [.ai-resources_&]:text-[clamp(0.76rem,_1.6vw,_1rem)] [.ai-resources_&]:leading-[1.25] [.ai-resources_&]:font-[670] [.ai-resources_&]:[overflow-wrap:anywhere] [.ai-resources_&]:text-[var(--ink)] [.ai-resources_&]:[background:var(--node-paper,_var(--surface))] [.ai-resources_&]:[border:1px_solid_var(--wire)] [.ai-resources_&]:[transition:background-color_160ms_ease,_border-color_160ms_ease] motion-reduce:[.ai-resources_&]:transition-none [.ai-resources_&:hover]:[border-color:var(--ink)] [.ai-resources_&:hover]:bg-[var(--mark)] [.ai-resources_&:hover]:text-[#242517] [.ai-resources_&[aria-pressed='true']]:[border-color:#665524] [.ai-resources_&[aria-pressed='true']]:bg-[var(--mark)] [.ai-resources_&[aria-pressed='true']]:text-[#242517] max-[375.01px]:[.ai-resources_.lane_&]:px-[0.18rem] max-[375.01px]:[.ai-resources_.lane_&]:text-[0.72rem] [.ai-resources_.trunk_&]:[width:min(85%,_14rem)] ${key === 'models' ? "[.ai-resources_.node&]:[border-color:var(--ink)] [.ai-resources_.node&]:bg-[var(--ink)] [.ai-resources_.node&]:text-[var(--paper)] [.ai-resources_.node&:hover]:bg-[var(--mark)] [.ai-resources_.node&:hover]:text-[#242517] [.ai-resources_.node&[aria-pressed='true']]:[border-color:#665524] [.ai-resources_.node&[aria-pressed='true']]:bg-[var(--mark)] [.ai-resources_.node&[aria-pressed='true']]:text-[#242517]" : ''}`}
        aria-controls="ai-topic-drawer"
        aria-pressed={selected === key}
        onClick={() => openTopic(key)}
      >
        {aiCategories[key]}
      </button>
    )
  }

  return (
    <div
      className="map-layout [.ai-resources_&_>_section]:min-w-0 min-[760px]:[.ai-resources_&[data-drawer-open]]:grid min-[760px]:[.ai-resources_&[data-drawer-open]]:grid-cols-[minmax(0,_1.55fr)_minmax(17rem,_1fr)]"
      data-drawer-open={selected ? '' : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && selected) {
          event.preventDefault()
          closeTopic()
        }
      }}
    >
      <section aria-labelledby="ai-map-title">
        <header className="intro [.ai-resources_&]:[padding:clamp(1.1rem,_4%,_2.3rem)_clamp(0.9rem,_4%,_2.2rem)_0.5rem] [.ai-resources_&_h1]:text-[clamp(2rem,_5.4vw,_3.6rem)] [.ai-resources_&_h1]:leading-[1.06] [.ai-resources_&_h1]:font-[710] [.ai-resources_&_h1]:tracking-[-0.04em] [.ai-resources_&_h1]:text-balance [.ai-resources_&_p]:mt-[0.6rem] [.ai-resources_&_p]:max-w-[52ch] [.ai-resources_&_p]:text-[var(--quiet)] [.ai-resources[data-view='tutorial']_&]:mx-auto [.ai-resources[data-view='tutorial']_&]:[width:min(100%,_53rem)] [.ai-resources[data-view='tutorial']_&]:[padding-inline:clamp(1rem,_5%,_3rem)]">
          <h1 id="ai-map-title">{t.mapTitle}</h1>
          <p>{t.intro}</p>
        </header>
        <nav
          className="map [.ai-resources_&]:[margin:1.1rem_clamp(0.55rem,_3.25%,_2rem)] [.ai-resources_&]:[background-image:radial-gradient(circle,_var(--rule)_0.9px,_transparent_1.05px)] [.ai-resources_&]:[background-size:17px_17px] [.ai-resources_&]:[padding:0.8rem_clamp(0.35rem,_2.5%,_1.5rem)_1.2rem] max-[375.01px]:[.ai-resources_&]:mx-[0.35rem] max-[375.01px]:[.ai-resources_&]:px-[0.2rem]"
          ref={map}
          aria-label={t.mapNavigation}
        >
          <div className="trunk [.ai-resources_&]:grid [.ai-resources_&]:[justify-items:center]">
            {node('literacy')}
            <Line />
          </div>
          {aiReadingPaths.map((path) => (
            <section
              className="map-path [.ai-resources_&]:[margin-block:0.75rem_1.25rem] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] [.ai-resources_&]:[padding-block-start:0.6rem] [.ai-resources_&_h2]:mb-[0.65rem] [.ai-resources_&_h2]:text-center [.ai-resources_&_h2]:text-[0.9rem] [.ai-resources_&_h2]:font-[680] [.ai-resources_&_h2]:text-[var(--quiet)]"
              aria-label={path.title}
              key={path.title}
            >
              <h2>{path.title}</h2>
              <div className="includes [.ai-resources_&]:relative [.ai-resources_&]:grid [.ai-resources_&]:grid-cols-[repeat(3,_minmax(0,_1fr))] [.ai-resources_&::after]:absolute [.ai-resources_&::after]:[inset-inline:16.6667%] [.ai-resources_&::after]:bottom-0 [.ai-resources_&::after]:[content:''] [.ai-resources_&::after]:[border-top:1px_dashed_var(--wire)] [.ai-resources_&::before]:absolute [.ai-resources_&::before]:[inset-inline:16.6667%] [.ai-resources_&::before]:top-0 [.ai-resources_&::before]:[content:''] [.ai-resources_&::before]:[border-top:1px_solid_var(--wire)] [.ai-resources_.map-path_&::after]:[content:none]">
                {path.lanes.map((lane) => (
                  <div
                    className="lane [.ai-resources_&]:grid [.ai-resources_&]:min-w-0 [.ai-resources_&]:[grid-auto-rows:max-content] [.ai-resources_&]:grid-rows-[1rem_auto] [.ai-resources_&]:[padding-inline:clamp(0.12rem,_1.1vw,_0.65rem)] max-[375.01px]:[.ai-resources_&]:px-[0.18rem] [.ai-resources_&_p]:[margin:0_0_0.35rem] [.ai-resources_&_p]:[justify-self:center] [.ai-resources_&_p]:bg-[var(--paper)] [.ai-resources_&_p]:[padding:0_0.3rem] [.ai-resources_&_p]:text-center [.ai-resources_&_p]:text-[0.77rem] [.ai-resources_&_p]:font-[650] [.ai-resources_&_p]:text-[var(--quiet)]"
                    key={lane.title}
                  >
                    <Line />
                    <p>{lane.title}</p>
                    {lane.topics.map((key, index) => (
                      <div className="map-path-node [.ai-resources_&]:grid" key={key}>
                        {index > 0 && <Line />}
                        {node(key)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}
          <div className="trunk [.ai-resources_&]:grid [.ai-resources_&]:[justify-items:center]">
            {node('models')}
            <Line />
            {node('context')}
            <Line />
          </div>
          <div className="includes [.ai-resources_&]:relative [.ai-resources_&]:grid [.ai-resources_&]:grid-cols-[repeat(3,_minmax(0,_1fr))] [.ai-resources_&::after]:absolute [.ai-resources_&::after]:[inset-inline:16.6667%] [.ai-resources_&::after]:bottom-0 [.ai-resources_&::after]:[content:''] [.ai-resources_&::after]:[border-top:1px_dashed_var(--wire)] [.ai-resources_&::before]:absolute [.ai-resources_&::before]:[inset-inline:16.6667%] [.ai-resources_&::before]:top-0 [.ai-resources_&::before]:[content:''] [.ai-resources_&::before]:[border-top:1px_solid_var(--wire)] [.ai-resources_.map-path_&::after]:[content:none]">
            {branches.map(({ label, topics }) => (
              <div
                className={`lane [.ai-resources_&]:grid [.ai-resources_&]:min-w-0 [.ai-resources_&]:grid-rows-[1rem_auto_1fr_0.75rem_1fr_1rem] [.ai-resources_&]:[padding-inline:clamp(0.12rem,_1.1vw,_0.65rem)] max-[375.01px]:[.ai-resources_&]:px-[0.18rem] [.ai-resources_&_p]:[margin:0_0_0.35rem] [.ai-resources_&_p]:[justify-self:center] [.ai-resources_&_p]:bg-[var(--paper)] [.ai-resources_&_p]:[padding:0_0.3rem] [.ai-resources_&_p]:text-center [.ai-resources_&_p]:text-[0.77rem] [.ai-resources_&_p]:font-[650] [.ai-resources_&_p]:text-[var(--quiet)] ${label}`}
                key={label}
                role="group"
                aria-label={t[label]}
              >
                <Line />
                <p aria-hidden="true">{t[label]}</p>
                {node(topics[0])}
                <Line />
                {node(topics[1])}
                <Line dashed />
              </div>
            ))}
          </div>
          <div className="trunk [.ai-resources_&]:grid [.ai-resources_&]:[justify-items:center]">
            <Line dashed />
            {node('evaluation')}
            <Line />
            {node('responsible')}
          </div>
        </nav>
      </section>
      <aside
        className="focus [.ai-resources_&]:min-w-0 [.ai-resources_&]:[animation:ai-drawer-up_210ms_cubic-bezier(0.2,_0.7,_0.3,_1)] [.ai-resources_&]:bg-[var(--surface)] [.ai-resources_&]:[padding:clamp(1rem,_3%,_1.55rem)] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] motion-reduce:[.ai-resources_.map-layout[data-drawer-open]_&]:animate-none min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:border-t-0 min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[animation-name:ai-drawer-side] min-[760px]:[.ai-resources_.map-layout[data-drawer-open]_&]:[border-left:1px_solid_var(--rule)]"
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
                className="[.ai-resources_&]:min-h-11 [.ai-resources_&]:[flex:none] [.ai-resources_&]:rounded-[7px] [.ai-resources_&]:bg-transparent [.ai-resources_&]:[padding:0.28rem_0.55rem] [.ai-resources_&]:text-[0.83rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:[border:1px_solid_var(--rule)] [.ai-resources_&:hover]:[border-color:var(--wire)] [.ai-resources:lang(en)_&]:grid [.ai-resources:lang(en)_&]:w-11 [.ai-resources:lang(en)_&]:place-items-center [.ai-resources:lang(en)_&]:p-0"
                aria-label={t.closeDrawer}
                onClick={closeTopic}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="lead [.ai-resources_&]:mt-[0.6rem] [.ai-resources_&]:max-w-[52ch] [.ai-resources_&]:text-[var(--quiet)]">
              {topic.description}
            </p>
            {(selected === 'context' || selected === 'retrieval' || selected === 'evaluation') && (
              <Link
                className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:border-0 [.ai-resources_&]:bg-transparent [.ai-resources_&]:[padding:0.25rem_0] [.ai-resources_&]:text-left [.ai-resources_&]:text-[0.88rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:underline [.ai-resources_&]:[text-underline-offset:0.16em]"
                href={retrievalTutorial.path}
              >
                Try the tutorial · {retrievalTutorial.title}
              </Link>
            )}
            <div className="[.ai-resources_&]:mt-[1.15rem] [.ai-resources_&]:grid [.ai-resources_&]:gap-[1.2rem]">
              <section aria-labelledby="ai-drawer-resources">
                <div className="[.ai-resources_&]:[margin:0_0_0.55rem] [.ai-resources_&]:flex [.ai-resources_&]:flex-wrap [.ai-resources_&]:items-center [.ai-resources_&]:justify-between [.ai-resources_&]:[gap:0.4rem_0.8rem]">
                  <h3 id="ai-drawer-resources">{t.curated}</h3>
                </div>
                <ul className="[.ai-resources_&_a]:font-[690] [.ai-resources_&_a]:[overflow-wrap:anywhere] [.ai-resources_&_li]:[padding:0.8rem_0] [.ai-resources_&_li]:[border-top:1px_solid_var(--rule)]">
                  {entries.slice(0, 4).map((resource) => {
                    const note = resource.notes[selected]
                    if (!note) return null
                    return (
                      <li key={resource.href}>
                        <p className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                          {resource.provider}
                        </p>
                        <Link href={resource.href}>{resource.title}</Link>
                        <p className="[.ai-resources_&]:[margin:0.2rem_0_0] [.ai-resources_&]:text-[0.91rem] [.ai-resources_&]:text-[var(--quiet)] [.ai-resources_.card-body_&]:mt-[0.45rem] [.ai-resources_.card-body_&]:max-w-[47ch]">
                          {note}
                        </p>
                      </li>
                    )
                  })}
                </ul>
                <Link
                  className="[.ai-resources_&]:inline-flex [.ai-resources_&]:min-h-11 [.ai-resources_&]:items-center [.ai-resources_&]:border-0 [.ai-resources_&]:bg-transparent [.ai-resources_&]:[padding:0.25rem_0] [.ai-resources_&]:text-left [.ai-resources_&]:text-[0.88rem] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_&]:underline [.ai-resources_&]:[text-underline-offset:0.16em]"
                  href={`${aiLibraryPath}?category=${selected}`}
                >
                  {t.browse}
                </Link>
                <CopyTopicLink key={selected} href={`${aiMapPath}?topic=${selected}`} />
              </section>
              <section
                className="related [.ai-resources_&]:pt-[0.9rem] [.ai-resources_&]:[border-top:1px_solid_var(--rule)] [.ai-resources_&_button]:block [.ai-resources_&_button]:min-h-11 [.ai-resources_&_button]:w-full [.ai-resources_&_button]:border-0 [.ai-resources_&_button]:bg-transparent [.ai-resources_&_button]:[padding:0.65rem_0] [.ai-resources_&_button]:text-left [.ai-resources_&_button]:[border-top:1px_solid_var(--rule)] [.ai-resources_&_h3]:mb-[0.4rem]"
                aria-labelledby="ai-drawer-related"
              >
                <h3 id="ai-drawer-related">{t.connected}</h3>
                <ul>
                  {(Object.keys(topic.related) as AiTopic[]).map((key) => (
                    <li key={key}>
                      <button type="button" onClick={() => openTopic(key)}>
                        <span className="[.ai-resources_&]:block [.ai-resources_&]:font-[680] [.ai-resources_&]:text-[var(--forest)] [.ai-resources_.related_button:hover_&]:underline">
                          {aiCategories[key]}
                        </span>
                        <span className="[.ai-resources_&]:block [.ai-resources_&]:text-[0.81rem] [.ai-resources_&]:text-[var(--quiet)]">
                          {topic.related[key]}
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
