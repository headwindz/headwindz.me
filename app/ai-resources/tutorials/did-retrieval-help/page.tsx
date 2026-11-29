import { genPageMetadata } from 'app/seo'
import AiResourcesShell from '@/components/ai-resources/AiResourcesShell'
import RetrievalExercise from '@/components/ai-resources/RetrievalExercise'
import { retrievalTutorial } from 'lib/ai-resources'

const description =
  'Compare a fixed excerpt with a retrieved one, check each reply against its evidence, and see what happens when the answer is missing.'

export const metadata = genPageMetadata({
  title: retrievalTutorial.title,
  description,
  alternates: { canonical: retrievalTutorial.path },
})

export default function RetrievalTutorialPage() {
  return (
    <AiResourcesShell view="tutorial">
      <header className="intro">
        <h1>{retrievalTutorial.title}</h1>
        <p>{description}</p>
      </header>
      <RetrievalExercise />
    </AiResourcesShell>
  )
}
