import { aiGuideResources } from './aiGuideResources'
export const aiCategories = {
  literacy: 'AI literacy',
  classical: 'Search and planning',
  ml: 'Machine learning',
  rl: 'Reinforcement learning',
  deep: 'Deep learning',
  vision: 'Computer vision and multimodal AI',
  generative: 'Diffusion and generative media',
  science: 'AI for science',
  interpretability: 'Interpretability',
  training: 'Training data and open models',
  systems: 'AI systems and deployment',
  responsible: 'Responsible AI',

  'agent-loop': 'Agent loop',
  'context-engineering': 'Context engineering',
  'tool-systems': 'Tool systems',
  'sub-agents': 'Sub-agents',
  harness: 'Agent harness',
  memory: 'Agent memory',
  automation: 'Automation',
  observability: 'Observability, traces, and logs',
  verification: 'Verification',
  'loop-engineering': 'Loop engineering',

  general: 'General courses',
  models: 'Language models',
  context: 'Prompting and context',
  retrieval: 'Retrieval and RAG',
  embeddings: 'Embeddings',
  tools: 'Tool calling',
  agents: 'Agent workflows',
  outputs: 'Structured outputs',
  guardrails: 'Guardrails',
  evaluation: 'Evaluation',
} as const

export type AiCategory = keyof typeof aiCategories
export type AiTopic = Exclude<AiCategory, 'general'>

export function isAiCategory(value: string | null): value is AiCategory {
  return value !== null && Object.hasOwn(aiCategories, value)
}

type AiResource = {
  title: string
  provider: string
  href: string
  notes: Partial<Record<AiCategory, string>>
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

const coreResources: AiResource[] = [
  {
    title: 'Elements of AI',
    provider: 'University of Helsinki',
    href: 'https://www.elementsofai.com/',
    notes: {
      general: 'A broad introduction to AI, with exercises for beginners.',
    },
  },
  {
    title: 'Machine Learning Crash Course',
    provider: 'Google for Developers',
    href: 'https://developers.google.com/machine-learning/crash-course',
    notes: {
      general: 'Hands-on modules from regression to neural networks.',
    },
  },
  {
    title: 'But what is a neural network?',
    provider: '3Blue1Brown',
    href: 'https://www.youtube.com/watch?v=aircAruvnKk',
    notes: {
      models: 'See how a network turns pixels into a prediction.',
    },
  },
  {
    title: 'LLM Course',
    provider: 'Hugging Face',
    href: 'https://huggingface.co/learn/llm-course/chapter1/1',
    notes: {
      models: 'Explore transformers and tokenizers with code you can run.',
    },
  },
  {
    title: 'Effective context engineering for AI agents',
    provider: 'Anthropic',
    href: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
    notes: {
      context: 'Decide what stays in the context window as a task gets longer.',
      retrieval:
        'Read the section on just-in-time retrieval to see how an agent fetches material as it needs it.',
    },
  },
  {
    title: 'On context engineering',
    provider: 'Andrej Karpathy',
    href: 'https://x.com/karpathy/status/1937902205765607626',
    notes: {
      context: 'A short framing of what goes into filling a context window.',
    },
  },
  {
    title: 'Retrieval guide',
    provider: 'OpenAI',
    href: 'https://developers.openai.com/api/docs/guides/retrieval',
    notes: {
      retrieval: 'See how semantic search finds relevant chunks of text.',
    },
  },
  {
    title: 'Vector embeddings',
    provider: 'OpenAI',
    href: 'https://developers.openai.com/api/docs/guides/embeddings',
    notes: {
      embeddings: 'See how embeddings are used for search and classification.',
    },
  },
  {
    title: 'Function calling',
    provider: 'OpenAI',
    href: 'https://developers.openai.com/api/docs/guides/function-calling',
    notes: {
      tools: 'Follow the exchange between a model and your application.',
    },
  },
  {
    title: 'MCP architecture overview',
    provider: 'Model Context Protocol',
    href: 'https://modelcontextprotocol.io/docs/learn/architecture',
    notes: {
      tools: 'Understand how hosts, clients, and servers share tools.',
    },
  },
  {
    title: 'Building effective AI agents',
    provider: 'Anthropic',
    href: 'https://www.anthropic.com/research/building-effective-agents',
    notes: {
      agents: 'Compare common workflow patterns and see when each is useful.',
    },
  },
  {
    title: 'Structured model outputs',
    provider: 'OpenAI',
    href: 'https://developers.openai.com/api/docs/guides/structured-outputs',
    notes: {
      outputs: 'Define and parse a predictable response shape.',
    },
  },
  {
    title: 'Guardrails',
    provider: 'OpenAI Agents SDK',
    href: 'https://openai.github.io/openai-agents-python/guardrails/',
    notes: {
      guardrails: 'See where checks run and how a failed check can stop execution.',
    },
  },
  {
    title: 'Evaluation best practices',
    provider: 'OpenAI',
    href: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
    notes: {
      evaluation: 'Choose test cases and decide what makes a result good enough.',
    },
  },
]

export const aiReadingPaths = [
  {
    title: 'Foundations',
    lanes: [
      { title: 'Problem solving', topics: ['classical', 'rl'] },
      { title: 'Learning from data', topics: ['ml', 'deep'] },
      { title: 'Perception and generation', topics: ['vision', 'generative'] },
    ],
  },
  {
    title: 'Models and systems',
    lanes: [
      { title: 'Model behavior', topics: ['interpretability'] },
      { title: 'Training and deployment', topics: ['training', 'systems'] },
      { title: 'Scientific applications', topics: ['science'] },
    ],
  },
  {
    title: 'Agent engineering',
    lanes: [
      { title: 'Execution and delegation', topics: ['agent-loop', 'tool-systems', 'sub-agents'] },
      { title: 'Context and runtime', topics: ['context-engineering', 'memory', 'harness'] },
      {
        title: 'Operations and feedback',
        topics: ['automation', 'observability', 'verification', 'loop-engineering'],
      },
    ],
  },
] as const satisfies readonly {
  title: string
  lanes: readonly { title: string; topics: readonly AiTopic[] }[]
}[]

const resourcesByUrl = new Map(coreResources.map((resource) => [resource.href, resource]))
for (const [title, provider, href, note, categories] of aiGuideResources) {
  const existing = resourcesByUrl.get(href)
  const notes: AiResource['notes'] = { ...existing?.notes }
  for (const category of categories) {
    notes[category] ??= note
  }
  resourcesByUrl.set(href, { title: existing?.title ?? title, provider, href, notes })
}

export const aiResources = [...resourcesByUrl.values()]

export const aiTopics: Record<
  AiTopic,
  { description: string; related: Partial<Record<AiTopic, string>> }
> = {
  'agent-loop': {
    description:
      'Follow a run from model decision to tool execution and observation. Learn what ends a run and how to bound its cost.',
    related: {
      agents: 'Compare fixed workflows with model-directed runs.',
      tools: 'See how a tool request becomes an observation.',
      'loop-engineering': 'Design what happens when a run stalls.',
    },
  },
  'context-engineering': {
    description:
      'Assemble the instructions, retrieved evidence, tool results, and state the model needs at each step. Decide what to load on demand or compact.',
    related: {
      context: 'Start with instructions and examples.',
      retrieval: 'Bring relevant evidence into the working context.',
      memory: 'Choose which durable information to recall.',
    },
  },
  'tool-systems': {
    description:
      'Design tool schemas, discovery, permissions, execution, and error handling. Use a protocol such as MCP when tools need a shared interface.',
    related: {
      tools: 'Understand the anatomy of one tool call.',
      guardrails: 'Constrain what a tool can do.',
      harness: 'See where tool execution and isolation live.',
    },
  },
  'sub-agents': {
    description:
      'Delegate bounded tasks with clear inputs and outputs. Decide when to use parallel workers, handoffs, or a single agent.',
    related: {
      'agent-loop': 'Each worker can run its own model and tool loop.',
      'context-engineering': 'Give each worker the context it needs.',
      verification: 'Check the evidence returned by workers.',
    },
  },
  harness: {
    description:
      'Build the runtime around the model. Manage permissions, tool execution, state, budgets, checkpoints, and recovery across runs.',
    related: {
      'tool-systems': 'Configure the capabilities the runtime exposes.',
      memory: 'Persist state across sessions.',
      automation: 'Decide how the runtime starts and resumes jobs.',
    },
  },
  memory: {
    description:
      'Distinguish short-lived conversation state from durable records. Decide what to write, retrieve, update, and expire.',
    related: {
      'context-engineering': 'Select which stored records reach the model.',
      embeddings: 'Find records by meaning when exact matches are insufficient.',
      harness: 'Resume from durable state and artifacts.',
    },
  },
  automation: {
    description:
      'Trigger jobs on a schedule or event. Handle retries, duplicate events, and approvals when jobs can change external state.',
    related: {
      harness: 'Start a run with explicit permissions and limits.',
      observability: 'Track a job across attempts.',
      verification: 'Gate completion on evidence that the job succeeded.',
    },
  },
  observability: {
    description:
      'Capture model calls, tool inputs and outcomes, errors, latency, and cost. Correlate events by run and control what sensitive data gets recorded.',
    related: {
      'agent-loop': 'Inspect the sequence of decisions and actions.',
      verification: 'Use traces to diagnose failed checks.',
      evaluation: 'Turn recurring failures into regression cases.',
    },
  },
  verification: {
    description:
      'Check an individual result before accepting it. Use tests, schema checks, source evidence, or human review as the task requires.',
    related: {
      outputs: 'Validate the shape of machine-readable output.',
      evaluation: 'Measure broader performance across representative cases.',
      'loop-engineering': 'Decide whether a failed check should trigger repair or escalation.',
    },
  },
  'loop-engineering': {
    description:
      'Design the feedback around execution: what to check, what to feed back, when to retry, and when to stop or escalate.',
    related: {
      'agent-loop': 'Start with the model–action–observation cycle.',
      verification: 'Define conditions that count as success.',
      observability: 'Inspect repeated failures and wasted steps.',
      evaluation: 'Test whether changes improve representative runs.',
    },
  },
  literacy: {
    description: 'Understand what AI systems can do and where their answers need checking.',
    related: {
      classical: 'Explore how search and planning work.',
      ml: 'Learn how a model fits examples.',
      models: 'See how a language model generates text.',
      responsible: 'Learn who can be affected by model errors.',
    },
  },
  classical: {
    description: 'Represent problems as states and actions, then search for a path or plan.',
    related: {
      rl: 'Compare planning with learning from rewards.',
      agents: 'See where planning fits into agent workflows.',
    },
  },
  ml: {
    description:
      'Train and validate models on examples using regression, classification, and held-out data.',
    related: {
      deep: 'Explore models that learn layered representations.',
      evaluation: 'Measure how well a model generalizes.',
    },
  },
  rl: {
    description: 'Learn how policies improve from interactions and rewards.',
    related: {
      classical: 'Compare reward-based learning with search.',
      training: 'See how feedback can shape model behavior.',
    },
  },
  deep: {
    description: 'Build intuition for neural networks, gradients, and learned representations.',
    related: {
      models: 'Apply neural networks to sequences of tokens.',
      vision: 'See how networks represent images.',
      interpretability: 'Investigate what a network learned.',
    },
  },
  vision: {
    description: 'Learn how models represent images, video, and visual inputs alongside text.',
    related: {
      deep: 'Start with layers and learned features.',
      generative: 'Explore how models generate images and video.',
      responsible: 'Compare visual system errors across groups.',
    },
  },
  generative: {
    description: 'Follow how generative models learn to turn noise into images and video.',
    related: {
      vision: 'Review how models represent visual information.',
      deep: 'Review how networks learn from examples.',
    },
  },
  science: {
    description:
      'Study how scientific models solve domain problems and how researchers validate predictions.',
    related: {
      evaluation: 'Check how predictions are benchmarked.',
      deep: 'Review neural networks and learned representations.',
    },
  },
  interpretability: {
    description: 'Trace what components inside a model compute and what the evidence supports.',
    related: {
      models: 'Understand attention and feed-forward layers.',
      deep: 'Review what neural networks learn.',
    },
  },
  training: {
    description:
      'Explore data selection, pretraining, post-training, and reproducible model releases.',
    related: {
      models: 'Connect tokenization and model architecture to training.',
      systems: 'Explore the hardware and tooling behind training.',
      responsible: 'Check how releases document data and limitations.',
    },
  },
  systems: {
    description:
      'Measure, deploy, and monitor models and applications across software and hardware.',
    related: {
      training: 'See how compilation and distributed training support models.',
      evaluation: 'Measure quality during deployment.',
    },
  },
  responsible: {
    description: 'Read evidence about bias, transparency, uncertainty, and risk.',
    related: {
      evaluation: 'Inspect the reliability of a benchmark.',
      guardrails: 'See how application checks address failure modes.',
      literacy: 'Recognize where human verification matters.',
    },
  },
  models: {
    description:
      'Build an intuition for neural networks, transformers, and what language models do with text.',
    related: {
      context: 'See how the model uses the text you give it.',
      outputs: 'Give responses a shape your app can read.',
    },
  },
  context: {
    description: 'Choose the instructions, examples, and information the model needs for a task.',
    related: {
      'context-engineering': 'Manage what the model sees as a run evolves.',
      models: 'Understand what fits into a model’s context.',
      retrieval: 'Bring relevant material into the prompt.',
      tools: 'Let the model ask for information or actions.',
    },
  },
  retrieval: {
    description: 'Find relevant material and put it in the model’s context before it answers.',
    related: {
      context: 'Decide what retrieved material belongs in context.',
      embeddings: 'Compare documents by meaning.',
      evaluation: 'Check whether retrieval found the right evidence.',
    },
  },
  embeddings: {
    description: 'Represent text as vectors so you can compare it by similarity.',
    related: {
      retrieval: 'Use vector similarity to find relevant documents.',
      evaluation: 'Measure where similarity search misses.',
    },
  },
  tools: {
    description: 'Let a model request actions that your application can execute and report back.',
    related: {
      'tool-systems': 'Design the interface and runtime around individual tool calls.',
      context: 'Describe which tools are available and when to use them.',
      agents: 'Use tool calls in a multi-step workflow.',
      outputs: 'Use structured arguments when calling tools.',
    },
  },
  agents: {
    description: 'Combine models and tools into workflows that can carry out multi-step tasks.',
    related: {
      'sub-agents': 'Explore when to delegate work to separate agents.',
      'agent-loop': 'Trace how one run proceeds from action to observation.',
      tools: 'See how a model requests one tool action.',
      guardrails: 'Check inputs and outputs at key boundaries.',
      evaluation: 'Test the actions an agent takes.',
    },
  },
  outputs: {
    description: 'Use a schema to make model responses easier for software to consume.',
    related: {
      tools: 'Apply schemas to tool arguments.',
      guardrails: 'Check content beyond the response shape.',
      evaluation: 'Test both structure and answer quality.',
    },
  },
  guardrails: {
    description: 'Check inputs, outputs, and tool activity at the boundaries of an application.',
    related: {
      agents: 'See where checks fit in an agent workflow.',
      outputs: 'Constrain the response before checking it.',
      evaluation: 'Measure which cases your checks catch.',
    },
  },
  evaluation: {
    description:
      'Measure whether prompts, retrieval, workflows, and outputs work on representative cases.',
    related: {
      'loop-engineering': 'Feed failures back into a controlled repair loop.',
      verification: 'Check whether an individual run met its acceptance criteria.',
      retrieval: 'Test whether the right evidence makes it into context.',
      agents: 'Check the sequence of actions an agent takes.',
      outputs: 'Validate the structure and usefulness of answers.',
    },
  },
}
