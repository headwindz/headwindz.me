'use client'

import { useState } from 'react'
import { ArrowRight, Braces, Check, Layers, Sparkles } from 'lucide-react'

const nodePositions = [
  '[grid-area:model]',
  '[grid-area:tools]',
  '[grid-area:context]',
  '[grid-area:evaluate]',
]
const arrowPositions = [
  '[grid-area:right]',
  '[grid-area:down]',
  '[grid-area:left]',
  '[grid-area:up]',
]

const steps = [
  {
    name: 'Model',
    Icon: Sparkles,
    detail: 'Choose the next action from the goal and available context.',
  },
  {
    name: 'Tools',
    Icon: Braces,
    detail: 'Run a tool to read, build, or change something outside the model.',
  },
  {
    name: 'Context',
    Icon: Layers,
    detail: 'Bring the result back into context for the next decision.',
  },
  {
    name: 'Evaluate',
    Icon: Check,
    detail: 'Check the outcome. Continue the loop, or stop when the task is done.',
  },
]

export default function AgentLoop() {
  const [active, setActive] = useState(0)
  return (
    <div
      className="agent-lab min-w-0 text-[var(--journal-ink)]"
      aria-label="Interactive agent execution loop"
    >
      <div className="my-4 grid grid-cols-[1fr_2rem_1fr] grid-rows-[auto_1.5rem_auto] items-center [grid-template-areas:'model_right_tools'_'up_._down'_'evaluate_left_context']">
        {steps.map(({ name, Icon }, index) => (
          <button
            key={name}
            className={`agent-node flex min-h-10 cursor-pointer items-center justify-center gap-[0.35rem] [border-radius:5px_8px_6px_9px] bg-[var(--journal-paper)] text-[0.8rem] text-[var(--journal-ink)] [border:1px_solid_var(--journal-rule)] [transition:background-color_180ms_ease] hover:[border-color:var(--journal-ink)] max-[639.01px]:min-h-9 max-[639.01px]:text-xs max-[767.01px]:[&_svg]:hidden ${nodePositions[index]} ${active === index ? '[.agent-node&]:[border-color:var(--journal-accent)] [.agent-node&]:bg-[var(--notebook-mark)]' : ''}`}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{name}</span>
          </button>
        ))}
        {['→', '↓', '←', '↑'].map((arrow, i) => (
          <span
            key={arrow}
            aria-hidden="true"
            className={`text-center text-[var(--journal-muted)] ${arrowPositions[i]}`}
          >
            {arrow}
          </span>
        ))}
      </div>
      <div className="flex min-h-20 items-start justify-between gap-4 pt-3 text-xs leading-[1.6] [border-top:1px_dashed_var(--journal-rule)] max-[639.01px]:gap-2 [&_p]:max-w-[34ch] max-[639.01px]:[&_p]:max-w-[25ch]">
        <p aria-live="polite">
          <strong>{steps[active].name}.</strong> {steps[active].detail}
        </p>
        <button
          onClick={() => setActive((active + 1) % steps.length)}
          className="flex min-h-11 shrink-0 cursor-pointer items-center gap-[0.3rem] underline [text-underline-offset:4px]"
        >
          Next step <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
