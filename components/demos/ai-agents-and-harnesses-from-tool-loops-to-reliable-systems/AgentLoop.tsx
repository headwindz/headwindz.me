'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState } from 'react'
import { ArrowRight, ShieldCheck, Sparkles, Wrench } from 'lucide-react'

const roles = [
  {
    name: 'Model',
    icon: Sparkles,
    position: 'left-[21%] top-7 -rotate-2 text-sky-700 dark:text-sky-300',
  },
  {
    name: 'Harness',
    icon: ShieldCheck,
    position: 'left-1/2 bottom-2 rotate-1 text-violet-700 dark:text-violet-300',
  },
  {
    name: 'Tools',
    icon: Wrench,
    position: 'left-[79%] top-7 rotate-2 text-emerald-700 dark:text-emerald-300',
  },
] as const

const steps = [
  {
    role: 'Model',
    action: 'Request',
    detail: 'The model uses the goal and context to propose a tool call.',
    path: 'M83 52 Q96 78 130 101 m-10 -1 10 1 -3 -10',
  },
  {
    role: 'Harness',
    action: 'Run',
    detail: 'The harness checks permissions and limits before it calls a tool.',
    path: 'M170 101 Q204 78 217 52 m-9 5 9 -5 1 10',
  },
  {
    role: 'Tools',
    action: 'Result',
    detail: 'A tool performs the action and returns a result or an error to the harness.',
    path: 'M248 52 Q248 103 203 121 m6 -9 -6 9 11 2',
  },
  {
    role: 'Harness',
    action: 'Feedback',
    detail:
      'The harness checks progress. It sends feedback to the model for another turn or stops the run.',
    path: 'M97 121 Q52 103 52 52 m-5 9 5 -9 6 8',
  },
] as const

export default function AgentLoop() {
  const t = previewText(useLocale())
  const [active, setActive] = useState(0)
  const step = steps[active]
  return (
    <figure
      aria-label={t('Agent harness')}
      className="post-cover col-start-1 mt-3 min-w-0 rounded-[9px] border border-[var(--journal-rule)] bg-[var(--journal-paper)] text-[0.8rem] text-[var(--journal-ink)] [&_button]:cursor-pointer [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[var(--journal-accent)]"
    >
      <div className="relative mx-auto h-[152px] max-w-xs">
        <svg
          aria-hidden="true"
          viewBox="0 0 300 152"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full fill-none stroke-[var(--journal-muted)]"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {steps.map(({ action, path }, index) => (
            <path
              key={action}
              d={path}
              className={
                active === index
                  ? 'stroke-[var(--journal-accent)] stroke-[2.5]'
                  : 'stroke-[1.4] opacity-60'
              }
            />
          ))}
        </svg>
        {roles.map(({ name, icon: Icon, position }, index) => (
          <button
            key={t(name)}
            type="button"
            aria-pressed={step.role === name}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(index)
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className={`absolute flex h-10 w-[34%] -translate-x-1/2 items-center justify-center gap-1 rounded-[10px_8px_11px_7px] border border-[var(--journal-rule)] bg-[var(--journal-card)] text-xs font-semibold shadow-[0_2px_0_var(--journal-rule)] aria-pressed:border-amber-700 aria-pressed:bg-amber-200 aria-pressed:text-amber-950 aria-pressed:shadow-[0_2px_0_#a66a19] ${name === 'Harness' ? '' : '-translate-y-1/2'} ${position}`}
          >
            <Icon aria-hidden="true" size={16} />
            <span className={step.role === name ? '' : 'text-[var(--journal-ink)]'}>{t(name)}</span>
          </button>
        ))}
        <span
          aria-hidden="true"
          className="absolute top-14 left-1/2 -translate-x-1/2 text-xs font-semibold text-[var(--journal-accent)]"
        >
          {t(step.action)}
        </span>
      </div>
      <figcaption className="mt-1 flex min-h-24 items-center gap-2 border-t border-dashed border-[var(--journal-rule)] px-3 py-2 leading-[1.4]">
        <p aria-live="polite" className="flex-1">
          {t(step.detail)}
        </p>
        <button
          type="button"
          aria-label={active === steps.length - 1 ? t('Restart walkthrough') : t('Next step')}
          onClick={() => setActive((active + 1) % steps.length)}
          className="flex min-h-11 items-center gap-1 text-xs font-semibold tabular-nums"
        >
          {active + 1}/{steps.length} <ArrowRight aria-hidden="true" size={16} />
        </button>
      </figcaption>
    </figure>
  )
}
