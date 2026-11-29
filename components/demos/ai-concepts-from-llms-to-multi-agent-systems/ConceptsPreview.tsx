'use client'

import { useId, useState } from 'react'

const concepts = [
  {
    label: 'LLMs',
    topics: 'Large language models',
    detail: 'An LLM generates text or proposes actions using the context it receives.',
  },
  {
    label: 'Context',
    topics: 'Context engineering · Memory · RAG',
    detail:
      'Memory carries forward useful state. RAG retrieves evidence to include in the next model call.',
  },
  {
    label: 'Workflows & agents',
    topics: 'Workflows · Autonomous agents',
    detail:
      'A workflow defines the execution path. An agent chooses its next step based on feedback.',
  },
  {
    label: 'Tools & MCP',
    topics: 'Tools · MCP · Skills · Plugins',
    detail:
      'Tools perform operations, MCP exposes capabilities across hosts, skills supply instructions, and plugins package integrations.',
  },
  {
    label: 'Multi-agent systems',
    topics: 'Multi-agent systems · Orchestrators',
    detail:
      'Agents work in separate contexts while an orchestrator routes tasks and combines results.',
  },
  {
    label: 'Runtime & evaluation',
    topics: 'Hooks · Guardrails · Harnesses',
    detail:
      'Hooks intercept runtime events, guardrails enforce limits, and a harness runs or evaluates the system.',
  },
]

export default function ConceptsPreview() {
  const [active, setActive] = useState(0)
  const detailId = useId()
  const concept = concepts[active]

  return (
    <figure className="post-cover [grid-column:1] mt-3 min-w-0 overflow-hidden rounded-[9px] bg-[var(--journal-paper)] text-[0.8rem] text-[var(--journal-ink)] [border:1px_solid_var(--journal-rule)] [&_button]:min-h-10 [&_button]:cursor-pointer [&_figcaption]:[padding:0.8rem_1rem_0.55rem] [&_figcaption]:font-[650]">
      <figcaption>Explore the building blocks</figcaption>
      <div
        className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[0.35rem] [padding:0_1rem_0.85rem] [&_button]:min-h-11 [&_button]:[border-radius:5px_8px_6px_9px] [&_button]:bg-[var(--journal-card)] [&_button]:[padding:0.35rem_0.45rem] [&_button]:text-left [&_button]:leading-[1.25] [&_button]:font-semibold [&_button]:text-[var(--journal-ink)] [&_button]:[border:1px_solid_var(--journal-rule)] [&_button:focus-visible]:[outline:2px_solid_var(--journal-accent)] [&_button:focus-visible]:[outline-offset:2px] [&_button:hover]:[border-color:var(--journal-accent)] [&_button[aria-pressed='true']]:[border-color:var(--journal-accent)] [&_button[aria-pressed='true']]:bg-[var(--notebook-mark)]"
        role="group"
        aria-label="AI building blocks"
      >
        {concepts.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === active}
            aria-controls={detailId}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="concepts-note min-h-27 bg-[var(--journal-card)] [padding:0.7rem_1rem] leading-[1.45] text-[var(--journal-muted)] [border-top:1px_dashed_var(--journal-rule)] [&_p]:m-0"
        id={detailId}
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="[.concepts-note_&]:mb-[0.2rem] [.concepts-note_&]:font-[650] [.concepts-note_&]:text-[var(--journal-ink)]">
          {concept.topics}
        </p>
        <p>{concept.detail}</p>
      </div>
    </figure>
  )
}
