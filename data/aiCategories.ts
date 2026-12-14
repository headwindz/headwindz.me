export const aiCategories = {
  general: 'Courses',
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
  'forward-deployed-engineering': 'Forward-deployed engineering',
  responsible: 'Responsible AI',

  planning: 'Planning',
  'human-review': 'Human review',
  security: 'Security',
  recovery: 'Recovery and checkpoints',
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

export function isAiCategory(value: string | null): value is AiCategory {
  return value !== null && Object.hasOwn(aiCategories, value)
}
