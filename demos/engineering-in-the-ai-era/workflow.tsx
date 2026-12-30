import { useState } from 'react'

const nodes = [
  ['Spec', 13, 20, -3, 'M5 2h10v16H5z M8 7h4 M8 11h4', '#0284c7'],
  ['Plan', 44, 20, 2, 'M2 2h6v6H2z M12 12h6v6h-6z M8 5h7v4 M5 8v7h4', '#9370db'],
  ['Implement', 81, 20, -2, 'M6 5l-5 5 5 5 M14 5l5 5-5 5 M12 2L8 18', '#d97706'],
  ['Review', 27, 80, 2, 'M14 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M13 13l5 5', '#0284c7'],
  ['E2E', 73, 80, -3, 'M3 10l5 5 9-10', '#059669'],
  [
    'PR',
    50,
    139,
    2,
    'M5 7v6 M3 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M3 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M13 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M15 13V8Q15 5 12 5H10l3-3 M10 5l3 3',
    '#9370db',
  ],
] as const

const connections = [
  [0, 1, 'M39 20 Q84 14 132 20'],
  [1, 2, 'M132 20 Q190 25 243 20'],
  [2, 3, 'M243 20 C243 58 80 37 81 80'],
  [2, 4, 'M243 20 Q247 56 219 80'],
  [3, 5, 'M81 80 Q78 130 150 139'],
  [4, 5, 'M219 80 Q222 130 150 139'],
] as const

export function Workflow({
  translate: t = (value) => value,
}: { translate?: (value: string) => string } = {}) {
  const [complexity, setComplexity] = useState('Complex')
  const [active, select] = useState(0)
  const start = complexity === 'Simple' ? 2 : 0
  const details =
    complexity === 'Simple'
      ? [
          '',
          '',
          'Skip the spec and plan. Fix the typo in the filter label.',
          'Check the diff for unintended changes to filter logic.',
          'Open the panel and apply a filter. Check the corrected label and results.',
          'Include the wording change and a screenshot in the pull request.',
        ]
      : [
          'Define how shared filters should work for two different users.',
          'Keep draft edits in the panel and applied filters in the URL.',
          'Update the URL on Apply and resolve “me” for each reader.',
          'Ask a second agent to check for a hard-coded user ID.',
          'Open the same link as two users. Each should see their own issues.',
          'Verify both checks and include the test results and risks in the pull request.',
        ]
  const rule = 'var(--journal-rule, #cbd5e1)'
  const accent = 'var(--journal-accent, #925c09)'
  return (
    <section
      aria-label={t('Engineering workflow')}
      style={{ fontSize: 13, lineHeight: 1.35, textAlign: 'center' }}
    >
      <div style={{ position: 'relative', height: 159, maxWidth: 380, margin: 'auto' }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 300 159"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          fill="none"
        >
          {connections.map(([from, to, path]) => {
            const skipped = from < start
            const lit = !skipped && (active === from || active === to)
            return (
              <path
                key={path}
                d={path}
                stroke={accent}
                opacity={skipped ? 0.25 : lit ? 1 : 0.65}
                strokeWidth={lit ? 2 : 1.3}
                strokeDasharray={skipped ? '3 5' : undefined}
                strokeLinecap="round"
              />
            )
          })}
        </svg>
        {nodes.map(([name, x, y, angle, icon, color], i) => {
          const selected = active === i
          return (
            <button
              key={t(name)}
              type="button"
              disabled={i < start}
              aria-pressed={selected}
              onPointerOver={(e) => {
                if (i >= start && e.pointerType === 'mouse') select(i)
              }}
              onFocus={() => select(i)}
              onClick={() => select(i)}
              style={{
                position: 'absolute',
                opacity: i < start ? 0.38 : 1,
                cursor: i < start ? 'default' : 'pointer',
                left: x + '%',
                top: y,
                transform: 'translate(-50%,-50%) rotate(' + angle + 'deg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                minHeight: 35,
                padding: '0 6px',
                fontSize: 12,
                fontWeight: 650,
                color: selected ? '#422006' : 'inherit',
                background: selected ? '#fde68a' : 'var(--journal-card, #f8fafc)',
                border: '1px solid ' + (selected ? '#b77916' : rule),
                borderRadius: '10px 8px 11px 7px',
                boxShadow: '0 2px ' + (selected ? '#b77916' : rule),
              }}
            >
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                stroke={selected ? 'currentColor' : color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={icon} />
              </svg>
              {t(name)}
            </button>
          )
        })}
      </div>
      <div
        role="group"
        aria-label={t('Task complexity')}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 6,
          marginTop: 8,
          borderTop: '1px dashed ' + rule,
          paddingTop: 8,
        }}
      >
        <strong>{t('Task complexity')}</strong>
        {['Simple', 'Complex'].map((value) => {
          const checked = complexity === value
          return (
            <button
              key={t(value)}
              type="button"
              aria-pressed={checked}
              onClick={() => {
                setComplexity(value)
                select(value === 'Simple' ? 2 : 0)
              }}
              style={{
                fontSize: 12,
                padding: '0 8px',
                height: 32,
                fontWeight: 600,
                border: '1px solid ' + (checked ? accent : rule),
                borderRadius: 8,
                background: checked ? accent : 'transparent',
                color: checked ? 'var(--journal-paper, white)' : 'inherit',
              }}
            >
              {t(value)}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" style={{ minHeight: 54, margin: '7px 4px 0' }}>
        <strong>{t(nodes[active][0])} · </strong>
        {t(details[active])}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div style={{ margin: -12, color: '#18344b' }}>
      <Workflow />
    </div>
  )
}
