interface Project {
  title: string
  description: string
  summary?: string
  href?: string
  imgSrc?: string
  thumbnailSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Awesome web3',
    summary: 'Explore Web3 through a history timeline, glossary, and curated learning resources.',
    description:
      'Explore the history of Bitcoin, Ethereum, and other blockchain projects on an interactive timeline. Look up unfamiliar terms in the glossary and follow curated guides to learn how each technology works.',
    href: 'https://awesomeweb3.vercel.app/',
    imgSrc: '/static/projects/awesome-web3.webp',
    thumbnailSrc: '/static/projects/awesome-web3-thumbnail.webp',
  },
  {
    title: 'Awesome AI',
    summary: 'Explore an AI roadmap with courses, papers, and tools organized by topic.',
    description:
      'Follow a learning roadmap from language models to retrieval and AI agents. Each topic brings together courses, research papers, and tools, with a dictionary to help you make sense of new terms.',
    href: 'https://awesomeai.vercel.app/',
    imgSrc: '/static/projects/awesome-ai.webp',
  },
  {
    title: 'Headwindz Plugin Marketplace',
    summary: 'Code review, Git workflows, and technical writing skills for Codex and Claude Code.',
    description:
      'Add skills to Codex and Claude Code for reviewing code, preparing commits, and writing technical guides. The dev plugin also formats files with Prettier and finds the checks defined in package.json.',
    href: 'https://github.com/headwindz/headwindz-plugin',
    imgSrc: '/static/projects/headwindz-plugin-integrations.webp',
  },
  {
    title: 'Figx',
    summary: 'TypeScript-first utilities for Figma plugins, colors, and more.',
    description:
      'Build Figma plugins with a collection of typed utilities for TypeScript. Convert colors between formats and use the API documentation and editor suggestions to see which values each function accepts.',
    href: 'https://github.com/headwindz/figx',
    imgSrc: '/static/projects/figx.webp',
  },
  {
    title: 'Toolhub',
    summary: 'Everyday tools for formatting JSON, compressing images, picking colors, and more.',
    description:
      'Format and inspect JSON, compress images, or extract text from screenshots. You can also generate QR codes, pick colors for a design, and check whether text stands out against its background.',
    href: 'https://toolhub.run',
    imgSrc: '/static/projects/toolhub.webp',
  },
]

export default projectsData
