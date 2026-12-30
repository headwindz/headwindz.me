'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState } from 'react'
import { Blocks, Code2, KeyRound, Layers, Network, ShieldCheck } from 'lucide-react'

const concepts = [
  {
    name: 'Ownership',
    Icon: KeyRound,
    mechanism: 'Keys authorize actions',
    detail:
      'A wallet lets you sign without a platform account. Control of a token does not automatically grant copyright or preserve an off-chain file.',
  },
  {
    name: 'Shared records',
    Icon: Blocks,
    mechanism: 'Nodes verify history',
    detail:
      'Hash-linked blocks expose changes. Consensus selects a shared history; proof of work and proof of stake make influence costly in different ways.',
  },
  {
    name: 'Applications',
    Icon: Code2,
    mechanism: 'Contracts apply rules',
    detail:
      'Programmable state enables stablecoins, DeFi, NFTs, and DAOs. Oracles, issuers, and upgrade keys can still affect the outcome.',
  },
  {
    name: 'Wallets',
    Icon: ShieldCheck,
    mechanism: 'Custody is a responsibility',
    detail:
      'Who holds the keys? What does a signature permit? Recovery, token approvals, and public transaction history matter as much as connecting an app.',
  },
  {
    name: 'Scaling',
    Icon: Layers,
    mechanism: 'Execute in batches, settle on L1',
    detail:
      'Rollups reduce per-transaction settlement costs. Compare data availability, proof or dispute timing, sequencer control, and bridge exits.',
  },
  {
    name: 'Trust boundaries',
    Icon: Network,
    mechanism: 'Trace what remains outside',
    detail:
      'Bridges, frontends, AI agents, and real-world claims add dependencies. Ask who can change the system and what survives if its operator disappears.',
  },
] as const

const accents = [
  '-rotate-1 text-sky-700 dark:text-sky-300',
  'rotate-1 text-violet-700 dark:text-violet-300',
  '-rotate-1 text-orange-700 dark:text-orange-300',
  'rotate-1 text-emerald-700 dark:text-emerald-300',
  '-rotate-1 text-rose-700 dark:text-rose-300',
  'rotate-1 text-indigo-700 dark:text-indigo-300',
]

export default function Web3Overview() {
  const t = previewText(useLocale())
  const [active, setActive] = useState(0)
  const concept = concepts[active]
  return (
    <figure
      className="post-cover col-start-1 mt-3 min-w-0 rounded-[9px] border border-[var(--journal-rule)] bg-[var(--journal-paper)] text-[0.8rem] text-[var(--journal-ink)]"
      aria-label={t('Explore the Web3 article overview')}
    >
      <div className="grid grid-cols-3 gap-2 p-3" role="group" aria-label={t('Article themes')}>
        {concepts.map(({ name, Icon }, index) => (
          <button
            key={t(name)}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px_8px_11px_7px] border px-1 py-2 text-center text-xs leading-tight font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--journal-accent)] ${active === index ? 'border-amber-700 bg-amber-200 text-amber-950 shadow-[0_2px_0_#a66a19]' : 'border-[var(--journal-rule)] bg-[var(--journal-card)] shadow-[0_2px_0_var(--journal-rule)] hover:border-[var(--journal-accent)] ' + accents[index]}`}
          >
            <Icon size={19} aria-hidden="true" />
            <span className={active === index ? '' : 'text-[var(--journal-ink)]'}>{t(name)}</span>
          </button>
        ))}
      </div>
      <figcaption
        className="min-h-32 border-t border-dashed border-[var(--journal-rule)] px-3 py-2.5 leading-[1.45]"
        aria-live="polite"
      >
        <strong>{t(concept.mechanism)}</strong>
        <p className="mt-1 text-[var(--journal-muted)]">{t(concept.detail)}</p>
      </figcaption>
    </figure>
  )
}
