import { Instrument_Serif } from 'next/font/google'
import type { ReactNode } from 'react'
import Link from '@/components/Link'
import { aiCopy, aiLibraryPath, aiMapPath } from '../../lib/ai-resources'
import { genPageMetadata } from 'app/seo'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ai-serif',
})

type ResourceView = 'library' | 'map'

export function aiResourcesMetadata(view: ResourceView) {
  const path = view === 'library' ? aiLibraryPath : aiMapPath
  return genPageMetadata({
    title: view === 'library' ? aiCopy.brand : aiCopy.mapTitle,
    description: 'Curated resources for understanding AI and building with language models.',
    alternates: { canonical: path },
  })
}

export default function AiResourcesShell({
  view,
  children,
}: {
  view: ResourceView | 'tutorial'
  children: ReactNode
}) {
  const t = aiCopy
  return (
    <article
      className={`ai-resources overflow-clip rounded-[14px] bg-[var(--paper)] text-[var(--ink)] [color-scheme:light] [--actions:light-dark(#ede7f3,_#473d53)] [--forest:light-dark(#304c34,_#cee9c4)] [--grounding:light-dark(#e7efdf,_#364a37)] [--ink:light-dark(#20291f,_#f4f1e7)] [--mark:light-dark(#f3db80,_#aa8d42)] [--outputs:light-dark(#f6e9eb,_#503c43)] [--paper:light-dark(#faf8f0,_#1e241e)] [--quiet:light-dark(#55604f,_#bbc6b5)] [--rule:light-dark(#d7d9c9,_#4b584b)] [--surface:light-dark(#fffcf4,_#272e27)] [--wire:light-dark(#87937d,_#849681)] [border:1px_solid_var(--rule)] [font:1rem/1.5_var(--font-sans)] [&_*]:box-border [&_*::after]:box-border [&_*::before]:box-border [&_.actions]:[--node-paper:var(--actions)] [&_.grounding]:[--node-paper:var(--grounding)] [&_.outputs]:[--node-paper:var(--outputs)] [&_:is(button,_a,_input,_select,_summary):focus-visible]:[outline:2px_solid_var(--forest)] [&_:is(button,_a,_input,_select,_summary):focus-visible]:[outline-offset:3px] [&_:is(button,_input,_select)]:text-[inherit] [&_:is(button,_input,_select)]:[font:inherit] [&_:is(h1,_h2,_h3,_p,_ul)]:m-0 [&_:is(select,_input)]:min-h-11 [&_:is(select,_input)]:rounded-[7px] [&_:is(select,_input)]:bg-[var(--surface)] [&_:is(select,_input)]:[padding:0.35rem_0.55rem] [&_:is(select,_input)]:text-[var(--ink)] [&_:is(select,_input)]:[border:1px_solid_var(--wire)] [&_[hidden]]:hidden! [&_a]:text-[var(--forest)] [&_a]:[text-underline-offset:0.18em] [&_button]:cursor-pointer [&_h3]:text-[1.24rem] [&_h3]:leading-[1.18] [&_h3]:font-[690] [&_ul]:list-none [&_ul]:p-0 [&[data-view='library']]:[--forest:light-dark(#4a3da2,_#c8bcff)] [&[data-view='library']]:[--halo:light-dark(#eee9ff,_#36304b)] [&[data-view='library']]:[--ink:light-dark(#212028,_#f4f1ec)] [&[data-view='library']]:[--paper:light-dark(#f7f5ef,_#19191e)] [&[data-view='library']]:[--quiet:light-dark(#5f5b65,_#beb9c7)] [&[data-view='library']]:[--rule:light-dark(#e0dce1,_#3e3a45)] [&[data-view='library']]:[--surface:light-dark(#fffdf9,_#232329)] [&[data-view='library']]:[--wire:light-dark(#898094,_#8c839a)] [.dark_&]:[color-scheme:dark] ${instrumentSerif.variable}`}
      data-view={view}
    >
      <div className="masthead [.ai-resources_&]:flex [.ai-resources_&]:flex-wrap [.ai-resources_&]:items-center [.ai-resources_&]:justify-between [.ai-resources_&]:[gap:0.45rem_1rem] [.ai-resources_&]:[padding:0.65rem_clamp(0.9rem,_4%,_2.2rem)] [.ai-resources_&]:[border-bottom:1px_solid_var(--rule)] [.ai-resources_&_[aria-current='page']]:[border-color:var(--wire)] [.ai-resources_&_[aria-current='page']]:bg-[var(--surface)] [.ai-resources_&_[aria-current='page']]:font-bold [.ai-resources_&_a]:inline-flex [.ai-resources_&_a]:min-h-11 [.ai-resources_&_a]:items-center [.ai-resources_&_a]:rounded-[7px] [.ai-resources_&_a]:bg-transparent [.ai-resources_&_a]:[padding:0.3rem_0.65rem] [.ai-resources_&_a]:text-[0.88rem] [.ai-resources_&_a]:whitespace-nowrap [.ai-resources_&_a]:text-[var(--ink)] [.ai-resources_&_a]:[border:1px_solid_transparent] [.ai-resources_&_a:hover]:[border-color:var(--wire)] [.ai-resources_&_nav]:flex [.ai-resources_&_nav]:flex-wrap [.ai-resources_&_nav]:[gap:0.25rem_0.5rem] [.ai-resources[data-view='library']_&]:bg-[var(--surface)] [.ai-resources[data-view='library']_&_[aria-current='page']]:[border-color:transparent] [.ai-resources[data-view='library']_&_[aria-current='page']]:bg-[var(--halo)] [.ai-resources[data-view='library']_&_[aria-current='page']]:text-[var(--forest)]">
        <span className="[.ai-resources_.masthead_&]:text-[0.92rem] [.ai-resources_.masthead_&]:font-[750]">
          {t.brand}
        </span>
        <nav aria-label={t.navigation}>
          <Link href={aiMapPath} aria-current={view === 'map' ? 'page' : undefined}>
            {t.map}
          </Link>
          <Link href={aiLibraryPath} aria-current={view === 'library' ? 'page' : undefined}>
            {t.library}
          </Link>
        </nav>
      </div>
      {children}
    </article>
  )
}
