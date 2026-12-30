import type { Locale } from './index'
const en = {
  web3: {
    summary: 'Explore Web3 through a history timeline, glossary, and curated learning resources.',
    description:
      'Explore the history of Bitcoin, Ethereum, and other blockchain projects on an interactive timeline. Look up unfamiliar terms in the glossary and follow curated guides to learn how each technology works.',
  },
  ai: {
    summary: 'Explore an AI roadmap with courses, papers, and tools organized by topic.',
    description:
      'Follow a learning roadmap from language models to retrieval and AI agents. Each topic brings together courses, research papers, and tools, with a dictionary to help you make sense of new terms.',
  },
  plugin: {
    summary: 'Code review, Git workflows, and technical writing skills for Codex and Claude Code.',
    description:
      'Add skills to Codex and Claude Code for reviewing code, preparing commits, and writing technical guides. The dev plugin also formats files with Prettier and finds the checks defined in package.json.',
  },
  figx: {
    summary: 'TypeScript-first utilities for Figma plugins, colors, and more.',
    description:
      'Build Figma plugins with a collection of typed utilities for TypeScript. Convert colors between formats and use the API documentation and editor suggestions to see which values each function accepts.',
  },
  toolhub: {
    summary: 'Everyday tools for formatting JSON, compressing images, picking colors, and more.',
    description:
      'Format and inspect JSON, compress images, or extract text from screenshots. You can also generate QR codes, pick colors for a design, and check whether text stands out against its background.',
  },
}
const zh: typeof en = {
  web3: {
    summary: '通过时间线、术语表和精选学习资料了解 Web3。',
    description:
      '在交互式时间线上回顾比特币、以太坊等区块链项目的发展历程。遇到陌生概念时，可以查阅术语表，跟着精选指南了解背后的技术原理。',
  },
  ai: {
    summary: '沿着 AI 学习路线图，按主题查找课程、论文和工具。',
    description:
      '从语言模型到检索系统和 AI 智能体，沿着路线图逐步学习。每个主题都收录了相关课程、研究论文和工具，还可以随时在词典里查阅术语。',
  },
  plugin: {
    summary: '为 Codex 和 Claude Code 提供代码审查、Git 操作和技术写作技能。',
    description:
      '给 Codex 和 Claude Code 添加代码审查、准备提交和编写技术指南等技能。开发插件还能用 Prettier 格式化文件，并查找 package.json 中定义的检查命令。',
  },
  figx: {
    summary: '面向 TypeScript 的 Figma 插件开发和颜色处理工具集。',
    description:
      '使用带类型定义的工具函数开发 Figma 插件，在不同颜色格式之间转换。通过 API 文档和编辑器提示查看各个函数接受的参数。',
  },
  toolhub: {
    summary: '格式化 JSON、压缩图片、取色等日常工具。',
    description:
      '格式化并检查 JSON、压缩图片、从截图中提取文字，也可以生成二维码、为设计取色，或检查文字与背景的对比度。',
  },
}

export const projectMessages: Record<Locale, typeof en> = { en, 'zh-CN': zh }
