'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState, type CSSProperties } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function DesignTokenPreview() {
  const t = previewText(useLocale())
  const [active, setActive] = useState(0)
  const colorsLabel = ['Use gold accent', 'Use blue accent', 'Use purple accent'] as const
  const colors = ['#705618', '#336b80', '#77549a']
  return (
    <div
      className="post-cover [grid-column:1] mt-3 min-w-0 overflow-hidden rounded-[9px] bg-[var(--journal-card)] p-4 text-[0.8rem] [border:1px_solid_var(--journal-rule)] [&_button]:min-h-10 [&_button]:cursor-pointer [&_p]:text-xs [&_p]:text-[var(--journal-muted)]"
      style={{ '--sample-accent': colors[active] } as CSSProperties}
      aria-label={t('Live design token preview')}
    >
      <div className="flex items-center gap-[0.6rem] [&_>_span]:mr-[0.4rem] [&_>_span]:text-[var(--journal-muted)] [&_button]:grid [&_button]:w-10 [&_button]:place-items-center [&_button]:rounded-full [&_button]:text-white">
        <span>{t('accent')}</span>
        {colors.map((color, i) => (
          <button
            key={color}
            style={{ background: color }}
            aria-label={t(colorsLabel[i])}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            {active === i && <Check size={14} />}
          </button>
        ))}
      </div>
      <div className="my-4 flex flex-wrap items-center gap-3">
        <span className="rounded-[4px] bg-[#f8f8f5] [padding:0.3rem_0.5rem] text-[var(--sample-accent)] [border:1px_solid_var(--sample-accent)]">
          {t('Component')}
        </span>
        <span className="inline-flex items-center gap-2 rounded-[5px] bg-[var(--sample-accent)] [padding:0.5rem_0.75rem] text-white">
          {t('Continue')} <ArrowRight size={14} />
        </span>
        <span className="inline-flex items-center gap-[0.3rem] rounded-[5px] bg-[#f8f8f5] p-[0.35rem] text-[var(--sample-accent)]">
          <Check size={16} /> {t('Shared token')}
        </span>
      </div>
      <p>{t('One token. Every component updates.')}</p>
    </div>
  )
}
