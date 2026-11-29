import AiResourceLibrary from '@/components/ai-resources/AiResourceLibrary'
import AiResourcesShell, { aiResourcesMetadata } from '@/components/ai-resources/AiResourcesShell'

export const metadata = aiResourcesMetadata('library')

export default function AiResourcesPage() {
  return (
    <AiResourcesShell view="library">
      <AiResourceLibrary />
    </AiResourcesShell>
  )
}
