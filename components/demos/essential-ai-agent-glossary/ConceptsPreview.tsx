'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState } from 'react'

const concepts = [
  [
    'LLMs',
    'A language model predicts the next token from context.',
    'left-[28%] top-1/6 -rotate-3',
    'M3 4h14v10H9l-5 4v-4H3z M6 8h8 M6 11h5',
    'text-sky-700 dark:text-sky-300',
  ],
  [
    'Context',
    'Context is the information a model sees on each call.',
    'left-[72%] top-1/6 rotate-2',
    'M2 6l8-4 8 4-8 4z M2 10l8 4 8-4 M2 14l8 4 8-4',
    'text-violet-700 dark:text-violet-300',
  ],
  [
    'Tools',
    'Tools let an agent take actions, like searching files.',
    'left-[13%] top-1/2 rotate-2',
    'M17 3l-4 4-2-2 3-3a5 5 0 0 0-6 6l-6 7 3 3 7-7a5 5 0 0 0 5-8z',
    'text-orange-700 dark:text-orange-300',
  ],
  [
    'AI agents',
    'An agent uses a model to choose what to do next.',
    'left-1/2 top-1/2 -rotate-2',
    'M10 1Q11 9 18 10Q11 11 10 19Q9 11 2 10Q9 9 10 1Z M16 1v4 M14 3h4',
    'text-amber-700 dark:text-amber-300',
  ],
  [
    'Skills',
    'Skills give an agent instructions for specific tasks.',
    'left-[87%] top-1/2 -rotate-3',
    'M11 1L3 11h6l-1 8 9-11h-7z',
    'text-violet-700 dark:text-violet-300',
  ],
  [
    'Workflows',
    'A workflow defines the steps a task can follow.',
    'left-[28%] top-5/6 rotate-2',
    'M2 2h6v6H2z M12 12h6v6h-6z M8 5h7v4 M5 8v7h4',
    'text-sky-700 dark:text-sky-300',
  ],
  [
    'Guardrails',
    'Guardrails limit what an agent can do or return.',
    'left-[72%] top-5/6 -rotate-2',
    'M10 2l7 3v5q0 5-7 8-7-3-7-8V5z M7 10l2 2 4-5',
    'text-emerald-700 dark:text-emerald-300',
  ],
] as const satisfies readonly [string, string, string, string, string][]

export default function ConceptsPreview() {
  const t = previewText(useLocale())
  const [active, setActive] = useState(3)

  return (
    <figure
      aria-label={t('AI agent concepts')}
      className="post-cover col-start-1 mt-3 min-w-0 rounded-[9px] border border-[var(--journal-rule)] bg-[var(--journal-paper)] text-[var(--journal-ink)]"
    >
      <div className="relative mx-auto my-3 h-32 max-w-sm">
        <svg
          aria-hidden="true"
          viewBox="0 0 300 128"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full fill-none stroke-[var(--journal-muted)] opacity-70"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M84 21 Q111 46 150 64 Q183 48 216 21 M39 64 Q96 60 150 64 T261 64 M84 107 Q110 79 150 64 Q190 85 216 107" />
          <path
            strokeDasharray="3 5"
            d="M84 21 Q145 12 216 21 M39 64 Q42 91 84 107 M216 107 Q154 117 84 107 M261 64 Q254 37 216 21"
          />
        </svg>
        {concepts.map(([term, definition, position, icon, color], index) => (
          <button
            key={t(term)}
            type="button"
            aria-pressed={active === index}
            aria-label={`${t(term)}. ${t(definition)}`}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(index)
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className={`absolute flex h-10 min-w-11 -translate-1/2 cursor-pointer items-center justify-center rounded-lg text-[0.8rem] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--journal-accent)] ${position}`}
          >
            <span
              className={`flex items-center gap-1 rounded-[10px_8px_11px_7px] border px-2 py-1.5 leading-tight whitespace-nowrap motion-safe:transition-colors max-[365px]:px-1 ${active === index ? 'border-amber-700 bg-amber-200 text-amber-950 shadow-[0_2px_0_#a66a19] dark:border-amber-200 dark:bg-amber-300' : 'border-[var(--journal-rule)] bg-[var(--journal-card)] shadow-[0_2px_0_var(--journal-rule)]'} ${term === 'AI agents' ? 'text-sm font-bold' : ''}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`size-4 ${active === index ? 'text-amber-900' : color}`}
              >
                <path d={icon} />
              </svg>
              {t(term)}
            </span>
          </button>
        ))}
      </div>
      <figcaption
        aria-live="polite"
        className="grid min-h-12 place-items-center border-t border-dashed border-[var(--journal-rule)] px-3 py-1 text-center text-[0.8rem] leading-4 text-[var(--journal-muted)]"
      >
        {t(concepts[active][1])}
      </figcaption>
    </figure>
  )
}
