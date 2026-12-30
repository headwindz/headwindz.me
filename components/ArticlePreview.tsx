import WorkflowPreview from './demos/rethinking-software-engineering-in-the-ai-era/WorkflowPreview'
import WorkspacePreview from './demos/all-about-my-development/WorkspacePreview'
import DesignTokenPreview from './demos/building-enterprise-design-systems/DesignTokenPreview'
import ConceptsPreview from './demos/essential-ai-agent-glossary/ConceptsPreview'
import StablecoinPreview from './demos/web3-stablecoins/StablecoinPreview'
import Web3Overview from './demos/introduction-to-web3/Web3Overview'
import AgentLoop from './demos/ai-agents-and-harnesses-from-tool-loops-to-reliable-systems/AgentLoop'

const previews = {
  'rethinking-software-engineering-in-the-ai-era': WorkflowPreview,
  'introduction-to-web3': Web3Overview,
  'all-about-my-development': WorkspacePreview,
  'building-enterprise-design-systems': DesignTokenPreview,
  'essential-ai-agent-glossary': ConceptsPreview,
  'web3-stablecoins': StablecoinPreview,
  'ai-agents-and-harnesses-from-tool-loops-to-reliable-systems': AgentLoop,
}

export default function ArticlePreview({ slug }: { slug: string }) {
  if (!Object.hasOwn(previews, slug)) {
    throw new Error(
      `Featured post "${slug}" needs a demo in components/demos/ registered in components/ArticlePreview.tsx.`
    )
  }

  const Preview = previews[slug as keyof typeof previews]
  return <Preview />
}
