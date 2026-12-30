'use client'
import { useMessages } from './LocaleProvider'

import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

interface Heading {
  value: string
  url: string
  depth: number
}

export default function ArticleToc({ headings = [] }: { headings?: Heading[] }) {
  const t = useMessages().posts
  const depth = Math.min(...headings.map((heading) => heading.depth))
  const sections: { heading: Heading; children: Heading[] }[] = []
  for (const heading of headings) {
    if (heading.depth > depth + 1) continue
    const parent = sections[sections.length - 1]
    if (heading.depth === depth || !parent || parent.heading.depth !== depth) {
      sections.push({ heading, children: [] })
    } else {
      parent.children.push(heading)
    }
  }
  const menuButton = useRef<HTMLButtonElement>(null)
  const indexRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [percent, setPercent] = useState(0)
  const [currentSection, setCurrentSection] = useState<string>()
  const activeBranch =
    sections.find(
      ({ heading, children }) =>
        heading.url === currentSection || children.some((child) => child.url === currentSection)
    ) ?? sections[0]

  useEffect(() => {
    const body = document.getElementById('post-body')
    if (!body) return

    const targets = [...(navRef.current?.querySelectorAll('a') ?? [])]
      .flatMap((link) => {
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
        const href = link.getAttribute('href')
        return href && target && body.contains(target) ? [{ target, href }] : []
      })
      .reverse()
    let frame = 0

    const update = () => {
      frame = 0
      const rect = body.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      // A short post is complete when its final line is visible.
      const progress =
        distance <= 0
          ? Number(rect.bottom <= window.innerHeight)
          : Math.min(1, Math.max(0, -rect.top / distance))

      setPercent(progress === 1 ? 100 : Math.floor(progress * 100))

      const offset = targets.length
        ? parseFloat(getComputedStyle(targets[0].target).scrollMarginTop)
        : 0
      const section = targets.find(({ target }) => target.getBoundingClientRect().top <= offset + 2)
      setCurrentSection(section?.href)
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(body)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  useEffect(() => {
    const nav = navRef.current
    const link = nav?.querySelector('[aria-current="location"]')
    if (!nav || !link || nav.scrollHeight <= nav.clientHeight || !nav.clientHeight) return

    const bounds = nav.getBoundingClientRect()
    const row = link.getBoundingClientRect()
    if (row.top < bounds.top) nav.scrollTop += row.top - bounds.top
    if (row.bottom > bounds.bottom) nav.scrollTop += row.bottom - bounds.bottom
  }, [currentSection, expanded])

  useEffect(() => {
    if (!expanded) return

    function dismissOutside(event: MouseEvent) {
      if (event.target instanceof Node && !indexRef.current?.contains(event.target)) {
        setExpanded(false)
      }
    }

    document.addEventListener('click', dismissOutside, true)
    return () => document.removeEventListener('click', dismissOutside, true)
  }, [expanded])

  function dismissOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !expanded) return
    setExpanded(false)
    menuButton.current?.focus()
  }

  function renderHeadingLink(heading: Heading) {
    return (
      <a
        href={heading.url}
        aria-current={currentSection === heading.url ? 'location' : undefined}
        onKeyDown={dismissOnEscape}
        onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            setExpanded(false)
          }
        }}
      >
        {heading.value}
      </a>
    )
  }

  return (
    <aside
      ref={indexRef}
      className={`article-index [position:sticky] top-8 min-w-0 [align-self:start] text-sm leading-[1.4] text-[var(--journal-muted)] max-[1023.01px]:top-0 max-[1023.01px]:z-[20] max-[1023.01px]:grid max-[1023.01px]:grid-cols-[auto_minmax(0,_9rem)] max-[1023.01px]:items-center max-[1023.01px]:justify-between max-[1023.01px]:gap-3 max-[1023.01px]:[border-radius:6px_9px_7px_10px] max-[1023.01px]:bg-[var(--journal-card)] max-[1023.01px]:[padding:0.2rem_0.75rem] max-[1023.01px]:[border:1px_solid_var(--journal-rule)] [&_:is(a,_button):focus-visible]:[outline:2px_solid_var(--journal-accent)] [&_:is(a,_button):focus-visible]:[outline-offset:-2px] [&_li_a]:grid [&_li_a]:grid-cols-[0.5rem_minmax(0,_1fr)] [&_li_a]:gap-2 [&_li_a]:rounded-[4px] [&_li_a]:[padding:0.35rem_0.4rem] [&_li_a]:[overflow-wrap:anywhere] max-[1023.01px]:[&_li_a]:min-h-11 max-[1023.01px]:[&_li_a]:[align-content:center] max-[1023.01px]:[&_li_a]:px-[0.65rem] [&_li_a::before]:mt-[0.3rem] [&_li_a::before]:h-2 [&_li_a::before]:w-2 [&_li_a::before]:[align-self:start] [&_li_a::before]:[content:''] [&_li_a::before]:[border-bottom:1px_solid_currentColor] [&_li_a::before]:[border-inline-start:1px_solid_currentColor] [&_li_a:hover]:text-[var(--journal-ink)] [&_li_a:hover]:underline [&_li_a[aria-current='location']]:bg-[var(--notebook-note)] [&_li_a[aria-current='location']]:text-[var(--journal-accent)] [&_nav]:[max-height:min(36rem,_calc(100dvh_-_8rem))] [&_nav]:overflow-auto [&_nav]:[padding:0.2rem_0.35rem_0.2rem_0] [&_nav]:[scrollbar-color:var(--journal-rule)_transparent] [&_nav]:[scrollbar-gutter:stable] max-[1023.01px]:[&_nav]:absolute max-[1023.01px]:[&_nav]:[inset:calc(100%_+_0.25rem)_-1px_auto] max-[1023.01px]:[&_nav]:hidden max-[1023.01px]:[&_nav]:[max-height:min(24rem,_55dvh)] max-[1023.01px]:[&_nav]:[border-radius:6px_9px_7px_10px] max-[1023.01px]:[&_nav]:bg-[var(--journal-card)] max-[1023.01px]:[&_nav]:p-[0.35rem] max-[1023.01px]:[&_nav]:[box-shadow:var(--notebook-shadow)] max-[1023.01px]:[&_nav]:[border:1px_solid_var(--journal-rule)] [&_ol_ol]:[padding-inline-start:1rem] ${sections.length ? '' : 'article-index-progress-only max-[1023.01px]:min-h-13 max-[1023.01px]:grid-cols-[minmax(0,_1fr)]'}`}
    >
      {sections.length > 0 && (
        <>
          <p className="mb-2 font-[650] text-[var(--journal-ink)] max-[1023.01px]:hidden">
            {t.toc}
          </p>
          <button
            type="button"
            ref={menuButton}
            className="hidden max-[1023.01px]:flex max-[1023.01px]:min-h-11 max-[1023.01px]:cursor-pointer max-[1023.01px]:items-center max-[1023.01px]:gap-[0.4rem] max-[1023.01px]:font-semibold max-[1023.01px]:text-[var(--journal-ink)] max-[1023.01px]:[&_svg]:shrink-0 max-[1023.01px]:[&[aria-expanded='true']_svg]:[transform:rotate(180deg)]"
            aria-expanded={expanded}
            aria-controls="article-sections"
            onClick={() => setExpanded((open) => !open)}
            onKeyDown={dismissOnEscape}
          >
            {t.toc}
            <ChevronDown size={16} aria-hidden="true" />
          </button>
          <nav
            ref={navRef}
            id="article-sections"
            aria-label={t.sections}
            className={expanded ? 'max-[1023.01px]:[.article-index_nav&]:block' : undefined}
          >
            <ol>
              {sections.map((section) => (
                <li key={section.heading.url}>
                  {renderHeadingLink(section.heading)}
                  {section.children.length > 0 && (
                    <ol hidden={activeBranch !== section}>
                      {section.children.map((heading) => (
                        <li key={heading.url}>{renderHeadingLink(heading)}</li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </>
      )}
      <div
        className="mt-[0.85rem] flex items-center gap-[0.65rem] pt-[0.85rem] text-[var(--journal-ink)] tabular-nums [border-top:1px_dashed_var(--journal-rule)] [font:0.75rem_var(--font-mono)] max-[1023.01px]:m-0 max-[1023.01px]:border-0 max-[1023.01px]:p-0 [&_span]:min-w-[4ch] [&_span]:[text-align:end] [.article-index-progress-only_&]:mt-0"
        role="progressbar"
        aria-label={t.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-2 flex-1 overflow-hidden rounded-[2px] bg-[var(--journal-rule)]"
          aria-hidden="true"
        >
          <div className="h-full bg-[var(--journal-accent)]" style={{ width: `${percent}%` }} />
        </div>
        <span aria-hidden="true">{percent}%</span>
      </div>
    </aside>
  )
}
