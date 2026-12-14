import type { AiCategory } from './aiCategories'

export type AiTopic = Exclude<AiCategory, 'general'>

// Positions express relationships, not a learning sequence. Coordinates use a 1000 × 850 canvas.
export const aiAgentNodes = [
  { topic: 'models', x: 180, y: 105 },
  { topic: 'context', x: 390, y: 65 },
  { topic: 'planning', x: 640, y: 115 },
  { topic: 'agents', x: 825, y: 70 },
  { topic: 'outputs', x: 80, y: 290 },
  { topic: 'context-engineering', x: 360, y: 225 },
  { topic: 'agent-loop', x: 580, y: 330 },
  { topic: 'sub-agents', x: 845, y: 260 },
  { topic: 'embeddings', x: 110, y: 470 },
  { topic: 'retrieval', x: 200, y: 345 },
  { topic: 'memory', x: 390, y: 425 },
  { topic: 'tools', x: 760, y: 425 },
  { topic: 'tool-systems', x: 900, y: 540 },
  { topic: 'verification', x: 170, y: 620 },
  { topic: 'loop-engineering', x: 380, y: 610 },
  { topic: 'harness', x: 590, y: 560 },
  { topic: 'security', x: 830, y: 720 },
  { topic: 'guardrails', x: 930, y: 370 },
  { topic: 'evaluation', x: 110, y: 785 },
  { topic: 'observability', x: 340, y: 785 },
  { topic: 'recovery', x: 565, y: 750 },
  { topic: 'automation', x: 730, y: 835 },
  { topic: 'human-review', x: 80, y: 180 },
] as const satisfies readonly { topic: AiTopic; x: number; y: number }[]

export const aiTopics: Record<
  AiTopic,
  { description: string; related: Partial<Record<AiTopic, string>> }
> = {
  planning: {
    description:
      'Break a goal into actions, track dependencies, and revise the plan as observations arrive. Distinguish a proposed plan from evidence of progress.',
    related: {
      'agent-loop': 'Observations help the agent revise its next action.',
      agents: 'Compare predefined workflows with model-directed plans.',
      verification: 'Check progress against the goal and acceptance criteria.',
      'sub-agents': 'Delegate bounded parts of a plan to other workers.',
    },
  },
  'human-review': {
    description:
      'Ask for clarification, review consequential actions, and hand work back to a person when judgment or authorization is needed.',
    related: {
      tools: 'Pause consequential tool actions for approval.',
      verification: 'Use human judgment when automated checks are insufficient.',
      recovery: 'Resume a paused run after a person responds.',
    },
  },
  security: {
    description:
      'Protect tools, data, and credentials. Treat retrieved text and tool results as untrusted input, limit permissions, and isolate code execution.',
    related: {
      'tool-systems': 'Apply least privilege to tool discovery and execution.',
      guardrails: 'Check for prompt injection and unsafe actions at boundaries.',
      harness: 'Enforce permissions and sandbox execution in the runtime.',
      retrieval: 'Preserve document access controls when retrieving evidence.',
    },
  },
  recovery: {
    description:
      'Persist checkpoints, resume interrupted work, and retry safely. Separate durable execution state from information remembered for future tasks.',
    related: {
      harness: 'The runtime stores checkpoints and resumes execution.',
      automation: 'Handle retries and duplicate events without repeating side effects.',
      memory: 'Keep execution state distinct from long-term knowledge.',
    },
  },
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
      'loop-engineering':
        'Expose test results, review feedback, and runtime evidence to the agent.',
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
  'forward-deployed-engineering': {
    description:
      'Work with customers to understand how a process runs, decide what to automate, and measure whether the deployment improves business outcomes.',
    related: {
      systems: 'Integrate with existing applications and data sources.',
      evaluation: 'Measure errors by their cost to the customer.',
      'human-review': 'Decide when a decision needs an employee’s judgment.',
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

// Each edge is stored once, even when both concepts describe the relationship.
const visibleTopics = new Set<AiTopic>(aiAgentNodes.map((node) => node.topic))
const seenEdges = new Set<string>()
export const aiAgentEdges = aiAgentNodes.flatMap(({ topic }) =>
  (Object.entries(aiTopics[topic].related) as [AiTopic, string][]).flatMap(
    ([target, description]) => {
      const key = [topic, target].sort().join(':')
      if (!visibleTopics.has(target) || seenEdges.has(key)) return []
      seenEdges.add(key)
      return [{ source: topic, target, description }]
    }
  )
)
