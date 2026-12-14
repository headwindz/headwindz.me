import type { AiCategory } from './aiCategories'
import type { AiTopic } from './aiRoadmap'

type AiResource = {
  title: string
  provider: string
  href: string
  category: AiCategory
  tags: AiTopic[]
}

const universityCourseHosts = new Set([
  'elementsofai.com',
  'cs50.harvard.edu',
  'cs336.stanford.edu',
  'cs329z.stanford.edu',
  'mse435.stanford.edu',
  'themodernsoftware.dev',
  'missing.csail.mit.edu',
])

export function resourceFormat({ href }: AiResource) {
  const host = new URL(href).hostname.replace(/^www\./, '')
  if (universityCourseHosts.has(host)) return 'University course'
  if (host === 'youtube.com' || host === 'youtu.be') return 'YouTube'
  if (host === 'x.com') return 'X post'
  if (host === 'github.com') return 'GitHub'
  if (host === 'arxiv.org' || host === 'proceedings.mlr.press') return 'Research paper'
  if (
    host === 'developers.openai.com' ||
    host === 'openai.github.io' ||
    host === 'modelcontextprotocol.io'
  ) {
    return 'Documentation'
  }
  return null
}

// Curated AI resources.
export const aiResources: AiResource[] = [
  {
    title: 'The next hard problems in software engineering',
    provider: 'Zach Lloyd',
    href: 'https://x.com/zachlloydtweets/status/2128190678521860411',
    category: 'agents',
    tags: ['agents', 'automation', 'verification', 'human-review', 'security', 'evaluation'],
  },
  {
    title: 'What We Look for When Hiring Forward-Deployed Engineers',
    provider: 'Josh (@joshcons0)',
    href: 'https://x.com/joshcons0/status/2130410738195857432',
    category: 'forward-deployed-engineering',
    tags: ['forward-deployed-engineering', 'systems', 'evaluation', 'human-review'],
  },
  {
    title: "Your Ambition is your Agent's Bottleneck.",
    provider: 'Addy Osmani',
    href: 'https://x.com/addyosmani/status/2128026328871952420',
    category: 'agents',
    tags: ['agents', 'planning', 'verification', 'human-review'],
  },
  {
    title: 'Agent Harness Engineering: Build an agent by wrapping an LLM with a harness',
    provider: 'DeepLearning.AI',
    href: 'https://www.deeplearning.ai/courses/agent-harness-engineering',
    category: 'general',
    tags: ['harness', 'agent-loop', 'tool-systems', 'guardrails', 'human-review', 'memory'],
  },
  {
    title: 'How Anthropic builds software in 2026 with Katelyn Lesse',
    provider: 'The Pragmatic Engineer',
    href: 'https://www.youtube.com/watch?v=9oNvKMd7xJo',
    category: 'agents',
    tags: ['agents', 'automation', 'verification'],
  },
  {
    title: 'Forward Deployed Engineer Roadmap',
    provider: 'Amit Shekhar',
    href: 'https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap',
    category: 'general',
    tags: [
      'forward-deployed-engineering',
      'systems',
      'ml',
      'models',
      'context-engineering',
      'retrieval',
      'agents',
      'evaluation',
      'observability',
      'security',
    ],
  },
  {
    title: 'AI Hero Learning Map',
    provider: 'AI Hero',
    href: 'https://www.aihero.dev/learn',
    category: 'general',
    tags: [
      'models',
      'agents',
      'context-engineering',
      'planning',
      'loop-engineering',
      'verification',
    ],
  },
  {
    title: 'The Rise of the AI Engineer',
    provider: 'Latent Space',
    href: 'https://latent.space/p/ai-engineer/',
    category: 'literacy',
    tags: ['literacy', 'models', 'systems'],
  },
  {
    title: 'Machine Learning Crash Course',
    provider: 'Google',
    href: 'https://developers.google.com/machine-learning/crash-course',
    category: 'general',
    tags: ['ml', 'deep'],
  },
  {
    title: 'Effective context engineering for AI agents',
    provider: 'Anthropic, 2025',
    href: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
    category: 'context',
    tags: ['context', 'retrieval', 'context-engineering', 'memory'],
  },
  {
    title: 'On context engineering',
    provider: 'Andrej Karpathy',
    href: 'https://x.com/karpathy/status/1937902205765607626',
    category: 'context',
    tags: ['context'],
  },
  {
    title: 'What is the Model Context Protocol (MCP)',
    provider: 'Model Context Protocol',
    href: 'https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro',
    category: 'tools',
    tags: ['tools'],
  },
  {
    title: 'Building effective AI agents',
    provider: 'Anthropic, 2024',
    href: 'https://www.anthropic.com/research/building-effective-agents',
    category: 'agents',
    tags: ['agents', 'agent-loop', 'sub-agents', 'loop-engineering', 'tool-systems'],
  },
  {
    title: 'Evaluation best practices',
    provider: 'OpenAI API docs',
    href: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
    category: 'evaluation',
    tags: ['evaluation'],
  },
  {
    title: 'CS50’s Introduction to Artificial Intelligence with Python',
    provider: 'Harvard',
    href: 'https://cs50.harvard.edu/ai/',
    category: 'general',
    tags: ['classical', 'ml', 'deep'],
  },
  {
    title: 'Your AI Product Needs Evals',
    provider: 'Hamel Husain',
    href: 'https://hamel.dev/blog/posts/evals/',
    category: 'evaluation',
    tags: ['evaluation', 'retrieval'],
  },
  {
    title: 'Holistic Evaluation of Language Models (HELM)',
    provider: 'Stanford CRFM',
    href: 'https://crfm.stanford.edu/2022/11/17/helm.html',
    category: 'evaluation',
    tags: ['evaluation'],
  },
  {
    title: '2026 AI Index Report',
    provider: 'Stanford HAI',
    href: 'https://hai.stanford.edu/ai-index/2026-ai-index-report',
    category: 'responsible',
    tags: ['responsible', 'evaluation'],
  },
  {
    title: 'Large Language Models Explained Briefly',
    provider: '3Blue1Brown',
    href: 'https://www.youtube.com/watch?v=LPZh9BOjkQs',
    category: 'literacy',
    tags: ['literacy', 'models'],
  },
  {
    title: 'Deep Dive into LLMs like ChatGPT',
    provider: 'Andrej Karpathy',
    href: 'https://www.youtube.com/watch?v=7xTGNNLPyMI',
    category: 'general',
    tags: ['literacy', 'models', 'training'],
  },
  {
    title: 'How I Use LLMs',
    provider: 'Andrej Karpathy',
    href: 'https://www.youtube.com/watch?v=EWvNQjAaOHw',
    category: 'general',
    tags: ['literacy', 'context'],
  },
  {
    title: 'Why Language Models Hallucinate',
    provider: 'Adam Kalai, Institute for Advanced Study',
    href: 'https://www.youtube.com/watch?v=0dRouBLcvMs',
    category: 'evaluation',
    tags: ['evaluation', 'literacy'],
  },
  {
    title: '2025 in LLMs, Illustrated by Pelicans on Bicycles',
    provider: 'Simon Willison, AI Engineer',
    href: 'https://www.youtube.com/watch?v=YpY83-kA7Bo',
    category: 'literacy',
    tags: ['literacy', 'evaluation'],
  },
  {
    title: 'Software Is Changing (Again)',
    provider: 'Andrej Karpathy, Y Combinator',
    href: 'https://www.youtube.com/watch?v=LCEmiRjPEtQ',
    category: 'literacy',
    tags: ['literacy', 'agents'],
  },
  {
    title: 'A Gentle Introduction to Machine Learning',
    provider: 'Josh Starmer, StatQuest',
    href: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI',
    category: 'ml',
    tags: ['ml'],
  },
  {
    title: 'Building Micrograd',
    provider: 'Andrej Karpathy',
    href: 'https://www.youtube.com/watch?v=VMj-3S1tku0',
    category: 'deep',
    tags: ['deep'],
  },
  {
    title: 'How We Build Effective Agents',
    provider: 'Barry Zhang, Anthropic, on AI Engineer',
    href: 'https://www.youtube.com/watch?v=D7_ipDqhtwk',
    category: 'agents',
    tags: ['agents'],
  },
  {
    title: 'The Model Context Protocol (MCP)',
    provider: 'Anthropic',
    href: 'https://www.youtube.com/watch?v=CQywdSdi5iA',
    category: 'tools',
    tags: ['tools'],
  },
  {
    title: 'LLM Evals: Common Mistakes',
    provider: 'Hamel Husain and Shreya Shankar',
    href: 'https://www.youtube.com/watch?v=GL0XhAj5LPE',
    category: 'evaluation',
    tags: ['evaluation'],
  },
  {
    title: 'How to Automate AI Evals (Correctly)',
    provider: 'Hamel Husain and Shreya Shankar',
    href: 'https://www.youtube.com/watch?v=tqUDjc1HzO4',
    category: 'evaluation',
    tags: ['evaluation'],
  },
  {
    title: 'Patterns for LLM products',
    provider: 'Eugene Yan',
    href: 'https://x.com/eugeneyan/status/1686531758701899776',
    category: 'retrieval',
    tags: ['retrieval', 'systems'],
  },
  {
    title: 'Tools and planning for agents',
    provider: 'Chip Huyen',
    href: 'https://x.com/chipro/status/1876681640505901266',
    category: 'tools',
    tags: ['tools', 'agents', 'agent-loop', 'tool-systems'],
  },
  {
    title: 'CS146S: The Modern Software Developer',
    provider: 'Stanford University',
    href: 'https://themodernsoftware.dev/',
    category: 'general',
    tags: ['systems', 'agents'],
  },
  {
    title: 'The Missing Semester of Your CS Education',
    provider: 'MIT',
    href: 'https://missing.csail.mit.edu/',
    category: 'general',
    tags: ['systems'],
  },
  {
    title: 'claude.dev',
    provider: 'claude.dev',
    href: 'https://claude.dev/',
    category: 'systems',
    tags: ['systems'],
  },
  {
    title: 'AI Agents for Beginners',
    provider: 'Microsoft',
    href: 'https://github.com/microsoft/ai-agents-for-beginners',
    category: 'general',
    tags: ['agents', 'tools', 'agent-loop'],
  },
  {
    title: 'MS&E 435: Economics of the AI Supercycle',
    provider: 'Stanford University',
    href: 'https://mse435.stanford.edu/',
    category: 'general',
    tags: ['literacy'],
  },
  {
    title: '深入理解 AI Agent：设计原理与工程实践',
    provider: '李博杰',
    href: 'https://github.com/bojieli/ai-agent-book',
    category: 'general',
    tags: ['agents', 'agent-loop', 'tool-systems'],
  },
  {
    title: 'CS329Z: Engineering AI Agents',
    provider: 'Stanford University',
    href: 'https://cs329z.stanford.edu/',
    category: 'general',
    tags: ['agents', 'evaluation', 'harness'],
  },
  {
    title: 'Loop Engineering: The Karpathy Method',
    provider: 'codila on X',
    href: 'https://x.com/0xCodila/status/2072329149520232639',
    category: 'agents',
    tags: ['agents'],
  },
  {
    title: 'How to Actually Code with AI (ft. Matt Pocock)',
    provider: 'YouTube',
    href: 'https://www.youtube.com/watch?v=mU8WKII1gpk',
    category: 'systems',
    tags: ['systems'],
  },
  {
    title: 'A Practical Guide to Shipping with Claude Code',
    provider: 'claude.dev',
    href: 'https://claude.dev/blog/the-work-after-you-open-a-pr/',
    category: 'systems',
    tags: ['systems'],
  },
  {
    title: 'OpenAI Academy',
    provider: 'OpenAI',
    href: 'https://academy.openai.com/home',
    category: 'general',
    tags: ['literacy', 'context'],
  },
  {
    title: 'DeepLearning.AI Courses',
    provider: 'DeepLearning.AI',
    href: 'https://www.deeplearning.ai/courses',
    category: 'general',
    tags: ['ml', 'deep', 'models', 'agents'],
  },
  {
    title: 'Effective harnesses for long-running agents',
    provider: 'Anthropic',
    href: 'https://www.anthropic.com/research/effective-harnesses-for-long-running-agents',
    category: 'harness',
    tags: ['harness', 'memory', 'verification', 'loop-engineering'],
  },
  {
    title: 'How we built our multi-agent research system',
    provider: 'Anthropic',
    href: 'https://www.anthropic.com/research/multi-agent-research-system',
    category: 'sub-agents',
    tags: ['sub-agents', 'harness'],
  },
  {
    title: 'Harness engineering: leveraging Codex in an agent-first world',
    provider: 'Ryan Lopopolo, OpenAI',
    href: 'https://openai.com/index/harness-engineering/',
    category: 'harness',
    tags: ['harness', 'context-engineering', 'loop-engineering', 'observability', 'verification'],
  },
]
