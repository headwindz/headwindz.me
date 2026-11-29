import AiKnowledgeMap from '@/components/ai-resources/AiKnowledgeMap'
import AiResourcesShell, { aiResourcesMetadata } from '@/components/ai-resources/AiResourcesShell'

export const metadata = aiResourcesMetadata('map')

export default function AiKnowledgeMapPage() {
  return (
    <AiResourcesShell view="map">
      <AiKnowledgeMap />
    </AiResourcesShell>
  )
}
