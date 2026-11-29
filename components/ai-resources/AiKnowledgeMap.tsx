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
  return <div className={dashed ? 'line dash' : 'line'} aria-hidden="true" />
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
    <div className="share">
      <button className="copy-topic" type="button" onClick={copyLink}>
        <Link2 size={16} aria-hidden="true" />
        Copy topic link
      </button>
      <div className="meta" role="status">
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
        className={key === 'models' ? 'node models' : 'node'}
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
      className="map-layout"
      data-drawer-open={selected ? '' : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && selected) {
          event.preventDefault()
          closeTopic()
        }
      }}
    >
      <section aria-labelledby="ai-map-title">
        <header className="intro">
          <h1 id="ai-map-title">{t.mapTitle}</h1>
          <p>{t.intro}</p>
        </header>
        <nav className="map" ref={map} aria-label={t.mapNavigation}>
          <div className="trunk">
            {node('literacy')}
            <Line />
          </div>
          {aiReadingPaths.map((path) => (
            <section className="map-path" aria-label={path.title} key={path.title}>
              <h2>{path.title}</h2>
              <div className="includes">
                {path.lanes.map((lane) => (
                  <div className="lane map-path-lane" key={lane.title}>
                    <Line />
                    <p>{lane.title}</p>
                    {lane.topics.map((key, index) => (
                      <div className="map-path-node" key={key}>
                        {index > 0 && <Line />}
                        {node(key)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          ))}
          <div className="trunk">
            {node('models')}
            <Line />
            {node('context')}
            <Line />
          </div>
          <div className="includes">
            {branches.map(({ label, topics }) => (
              <div className={`lane ${label}`} key={label} role="group" aria-label={t[label]}>
                <Line />
                <p aria-hidden="true">{t[label]}</p>
                {node(topics[0])}
                <Line />
                {node(topics[1])}
                <Line dashed />
              </div>
            ))}
          </div>
          <div className="trunk">
            <Line dashed />
            {node('evaluation')}
            <Line />
            {node('responsible')}
          </div>
        </nav>
      </section>
      <aside
        className="focus"
        id="ai-topic-drawer"
        aria-labelledby={selected ? 'ai-drawer-title' : undefined}
        hidden={!selected}
      >
        {selected && topic && (
          <>
            <div className="drawer-header">
              <h2 id="ai-drawer-title" ref={drawerHeading} tabIndex={-1}>
                {aiCategories[selected]}
              </h2>
              <button
                type="button"
                className="drawer-close"
                aria-label={t.closeDrawer}
                onClick={closeTopic}
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <p className="lead">{topic.description}</p>
            {(selected === 'context' || selected === 'retrieval' || selected === 'evaluation') && (
              <Link className="browse-topic" href={retrievalTutorial.path}>
                Try the tutorial · {retrievalTutorial.title}
              </Link>
            )}
            <div className="focus-grid">
              <section aria-labelledby="ai-drawer-resources">
                <div className="resources-head">
                  <h3 id="ai-drawer-resources">{t.curated}</h3>
                </div>
                <ul className="resources">
                  {entries.slice(0, 4).map((resource) => {
                    const note = resource.notes[selected]
                    if (!note) return null
                    return (
                      <li key={resource.href}>
                        <p className="meta">{resource.provider}</p>
                        <Link href={resource.href}>{resource.title}</Link>
                        <p className="annotation">{note}</p>
                      </li>
                    )
                  })}
                </ul>
                <Link className="browse-topic" href={`${aiLibraryPath}?category=${selected}`}>
                  {t.browse}
                </Link>
                <CopyTopicLink key={selected} href={`${aiMapPath}?topic=${selected}`} />
              </section>
              <section className="related" aria-labelledby="ai-drawer-related">
                <h3 id="ai-drawer-related">{t.connected}</h3>
                <ul>
                  {(Object.keys(topic.related) as AiTopic[]).map((key) => (
                    <li key={key}>
                      <button type="button" onClick={() => openTopic(key)}>
                        <span className="related-title">{aiCategories[key]}</span>
                        <span className="meta">{topic.related[key]}</span>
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
