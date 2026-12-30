import AiResourceLibrary from '@/components/ai-resources/AiResourceLibrary'
import AiResourcesShell, { aiResourcesMetadata } from '@/components/ai-resources/AiResourcesShell'

import type { LocalePage } from '@/data/i18n'
export async function generateMetadata({ params }: LocalePage) {
  return aiResourcesMetadata('library', (await params).lang)
}

export default async function AiResourcesPage({ params }: LocalePage) {
  const { lang } = await params
  return (
    <AiResourcesShell lang={lang} view="library">
      <AiResourceLibrary />
    </AiResourcesShell>
  )
}
