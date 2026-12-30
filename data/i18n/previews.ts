import type { Locale } from './index'

const zh: Record<string, string> = {
  Model: '模型',
  Tools: '工具',
  Harness: '运行框架',
  Request: '请求',
  Run: '执行',
  Result: '结果',
  Feedback: '反馈',
  'The model uses the goal and context to propose a tool call.':
    '模型根据目标和上下文，提出工具调用请求。',
  'The harness checks permissions and limits before it calls a tool.':
    '运行框架先检查权限和执行限制，再调用工具。',
  'A tool performs the action and returns a result or an error to the harness.':
    '工具执行操作，将结果或错误返回给运行框架。',
  'The harness checks progress. It sends feedback to the model for another turn or stops the run.':
    '运行框架检查进度，决定把反馈交给模型继续处理，还是结束任务。',
  'Agent harness': '智能体运行框架',
  'Restart walkthrough': '重新演示',
  'Next step': '下一步',
  Ownership: '所有权',
  'Keys authorize actions': '用密钥授权操作',
  'A wallet lets you sign without a platform account. Control of a token does not automatically grant copyright or preserve an off-chain file.':
    '钱包可以独立签名。持有代币并不自动获得版权，也不能保证链下文件永久保存。',
  'Shared records': '共享记录',
  'Nodes verify history': '节点验证历史记录',
  'Hash-linked blocks expose changes. Consensus selects a shared history; proof of work and proof of stake make influence costly in different ways.':
    '区块用哈希相连，改动可以被发现。共识机制确定共同历史，工作量证明和权益证明以不同方式提高干预成本。',
  Applications: '应用',
  'Contracts apply rules': '合约执行规则',
  'Programmable state enables stablecoins, DeFi, NFTs, and DAOs. Oracles, issuers, and upgrade keys can still affect the outcome.':
    '可编程状态支持稳定币、DeFi、NFT 和 DAO。预言机、发行方和升级密钥仍可能影响结果。',
  Wallets: '钱包',
  'Custody is a responsibility': '谁来保管密钥？',
  'Who holds the keys? What does a signature permit? Recovery, token approvals, and public transaction history matter as much as connecting an app.':
    '签名授权了什么操作？使用钱包时，还要考虑账户恢复、代币授权和公开的交易记录。',
  Scaling: '扩容',
  'Execute in batches, settle on L1': '批量执行，在一层网络结算',
  'Rollups reduce per-transaction settlement costs. Compare data availability, proof or dispute timing, sequencer control, and bridge exits.':
    'Rollup 降低了单笔交易的结算成本。还要比较数据可用性、证明或争议周期、排序器控制权和跨链桥退出机制。',
  'Trust boundaries': '信任边界',
  'Trace what remains outside': '追踪链下依赖',
  'Bridges, frontends, AI agents, and real-world claims add dependencies. Ask who can change the system and what survives if its operator disappears.':
    '跨链桥、前端、AI 智能体和现实资产凭证都会引入依赖。谁能修改系统？运营方消失后哪些功能仍能使用？',
  'Explore the Web3 article overview': 'Web3 入门概览',
  'Article themes': '文章主题',
  LLMs: '大模型',
  Context: '上下文',
  'AI agents': '智能体',
  Skills: '技能',
  Workflows: '工作流',
  Guardrails: '护栏',
  'A language model predicts the next token from context.': '语言模型根据上下文预测下一个词元。',
  'Context is the information a model sees on each call.': '上下文是模型在本次调用中能看到的信息。',
  'Tools let an agent take actions, like searching files.': '工具让智能体可以执行搜索文件等操作。',
  'An agent uses a model to choose what to do next.': '智能体借助模型决定下一步操作。',
  'Skills give an agent instructions for specific tasks.': '技能为智能体提供特定任务的操作指南。',
  'A workflow defines the steps a task can follow.': '工作流规定任务可以遵循的步骤。',
  'Guardrails limit what an agent can do or return.': '护栏限制智能体可执行的操作或可返回的内容。',
  'AI agent concepts': '智能体相关概念',
  'Simplified stablecoin mint and redeem illustration': '稳定币铸造与赎回示意',
  Reserve: '储备金',
  'Tokens issued': '已发行代币',
  'Illustrative 1:1 backing': '按 1:1 储备示例',
  'Redeem 100': '赎回 100 枚',
  'Mint 100': '铸造 100 枚',
  'Live design token preview': '设计令牌实时预览',
  Component: '组件',
  Continue: '继续',
  'Shared token': '共享令牌',
  'One token. Every component updates.': '修改一个令牌，所有组件同步更新。',
  accent: '强调色',
  'Use gold accent': '使用金色',
  'Use blue accent': '使用蓝色',
  'Use purple accent': '使用紫色',
  'Development workspace preview': '开发环境预览',
  Hardware: '硬件',
  'Skip the spec and plan. Fix the typo in the filter label.':
    '跳过规格和计划，直接修正筛选标签的错字。',
  'Check the diff for unintended changes to filter logic.': '检查改动是否意外影响了筛选逻辑。',
  'Open the panel and apply a filter. Check the corrected label and results.':
    '打开面板并应用筛选条件，确认标签和结果正确。',
  'Include the wording change and a screenshot in the pull request.':
    '在 PR 中附上文案修改和截图。',
  'Define how shared filters should work for two different users.':
    '明确不同用户打开同一筛选链接时应该看到什么。',
  'Keep draft edits in the panel and applied filters in the URL.':
    '草稿保存在面板中，已应用的条件写入 URL。',
  'Update the URL on Apply and resolve “me” for each reader.':
    '点击应用时更新 URL，按当前用户解析 me。',
  'Ask a second agent to check for a hard-coded user ID.': '请另一个智能体检查是否写死了用户 ID。',
  'Open the same link as two users. Each should see their own issues.':
    '用两个账号打开同一链接，各自应只看到自己的问题。',
  'Verify both checks and include the test results and risks in the pull request.':
    '确认审查和测试结果，在 PR 中说明验证结果和风险。',
  Spec: '规格',
  Plan: '计划',
  Implement: '实现',
  Review: '审查',
  Simple: '简单',
  Complex: '复杂',
  E2E: '端到端',
  PR: 'PR',
  'Engineering workflow': '工程流程',
  'Task complexity': '任务复杂度',
}

export function previewText(lang: Locale) {
  return (text: string) => (lang === 'zh-CN' ? (zh[text] ?? text) : text)
}
