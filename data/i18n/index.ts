export const locales = ['en', 'zh-CN'] as const
export type Locale = (typeof locales)[number]
export type LocalePage = { params: Promise<{ lang: Locale }> }
export const languageNames = { en: 'English', 'zh-CN': '简体中文' }

export function unlocalized(path: string) {
  return path.replace(/^\/(en|zh-CN)(?=\/|$)/, '') || '/'
}

export function localized(path: string, lang: Locale) {
  const base = unlocalized(path)
  return lang === 'en' ? base : base === '/' ? '/zh-CN' : '/zh-CN' + base
}

export function alternates(path: string, lang: Locale) {
  return {
    canonical: localized(path, lang),
    languages: { en: localized(path, 'en'), 'zh-CN': localized(path, 'zh-CN') },
  }
}

export const messages = (lang: Locale) => {
  const t = (en: string, zh: string) => (lang === 'en' ? en : zh)
  return {
    dateLocale: t('en-US', 'zh-CN'),
    description: t(
      'Michael Zheng’s notes on software engineering, AI and Web3.',
      'Michael Zheng 的个人博客，记录软件工程、AI 和 Web3 的实践与思考。'
    ),
    nav: {
      home: t('Home', '首页'),
      blog: t('Blogs', '博客'),
      projects: t('Projects', '项目'),
      tags: t('Tags', '标签'),
      archive: t('Archive', '归档'),
      main: t('Main navigation', '主导航'),
      menu: t('Toggle Menu', '切换菜单'),
      close: t('Close menu', '关闭菜单'),
      language: t('Language', '语言'),
      current: t('English', '中文'),
      source: t('View Source', '查看源码'),
      search: t('Search', '搜索'),
      skip: t('Skip to content', '跳到正文'),
      top: t('Scroll To Top', '返回顶部'),
      comments: t('Scroll To Comment', '查看评论'),
      dark: t('Switch to dark mode', '切换到深色模式'),
      light: t('Switch to light mode', '切换到浅色模式'),
    },
    profile: {
      terminal: t('Interactive profile terminal', '个人介绍终端'),
      sections: t('Profile sections', '个人介绍栏目'),
      whoami: t('whoami', '关于我'),
      opensource: t('opensource', '开源'),
      projects: t('projects', '项目'),
      connect: t('connect', '联系我'),
      contact: t('Connect', '联系我'),
      command: t('Profile command', '终端命令'),
      placeholder: t('Type a command', '输入命令'),
      run: t('Run command', '运行命令'),
      complete: t('Tab to complete', '按 Tab 补全'),
      commands: t('Commands', '可用命令'),
      none: t('No matching command.', '没有匹配的命令。'),
      showing: (view: string) => t(`Showing ${view}.`, `正在显示 ${view}`),
      unknown: (value: string) => t(`Unknown command: ${value}.`, `未知命令：${value}`),
    },
    projects: {
      intro: t('Things I BUIDL!', '我参与开发的项目'),
      all: t('All projects', '全部项目'),
      view: t('View project', '查看项目'),
      close: t('Close image preview', '关闭图片预览'),
      preview: (name: string) => t(`Preview ${name} image`, `预览 ${name} 图片`),
      link: (name: string) => t(`Link to ${name}`, `访问 ${name}`),
    },
    posts: {
      featured: t('Featured posts', '精选文章'),
      all: t('All posts', '全部文章'),
      heading: t('All Posts', '全部文章'),
      hot: t('Hot', '热门'),
      empty: t('No featured posts.', '暂无精选文章。'),
      archive: t('No posts have been archived yet.', '暂无归档文章。'),
      noTags: t('No tags found.', '暂无标签。'),
      tagged: (tag: string, count: number) =>
        t(`View ${count} posts tagged ${tag}`, `查看标签 ${tag} 下的 ${count} 篇文章`),
      topic: t('Topic', '主题'),
      browse: t('Browse posts by topic', '按主题浏览文章'),
      pages: t('Pagination', '分页'),
      previous: t('Previous', '上一页'),
      next: t('Next', '下一页'),
      page: (n: number, total: number) => t(`${n} of ${total}`, `第 ${n} 页，共 ${total} 页`),
      published: t('Published on', '发布于'),
      updated: t('Updated', '更新于'),
      back: t('All blogs', '全部文章'),
      prevPost: t('Previous Post', '上一篇'),
      nextPost: t('Next Post', '下一篇'),
      toc: t('In this article', '文章目录'),
      sections: t('Article sections', '文章章节'),
      progress: t('Reading progress', '阅读进度'),
      duration: (time: { text: string; minutes: number }) =>
        t(time.text, `阅读约需 ${Math.ceil(time.minutes)} 分钟`),
    },
    code: {
      copy: t('Copy code', '复制代码'),
      copied: t('Copied!', '已复制'),
      snippet: t('Code snippet', '代码片段'),
      expand: t('Expand code', '展开代码'),
      collapse: t('Collapse code', '收起代码'),
      reset: t('Reset code', '重置代码'),
      expandDemo: t('Expand demo', '展开示例'),
      collapseDemo: t('Collapse demo', '收起示例'),
      demo: t('Interactive playground', '交互式示例'),
      edit: t('Edit TSX · updates automatically', '编辑 TSX · 自动更新'),
      editLabel: t('Edit demo code', '编辑示例代码'),
      preview: t('Preview', '预览'),
      updating: t('· updating…', '· 更新中…'),
      previewLabel: t('Live demo preview', '示例实时预览'),
      error: t('Could not run the demo.', '示例运行失败。'),
    },
    diagram: {
      name: t('Visual explainer', '图解'),
      download: t('Download', '下载'),
      expand: t('Expand', '展开'),
      zoomOut: t('Zoom out', '缩小'),
      reset: t('Reset zoom', '重置缩放'),
      zoomIn: t('Zoom in', '放大'),
      close: t('Close expanded diagram', '关闭图解'),
    },
    missing: {
      title: t("Sorry we couldn't find this page.", '找不到这个页面。'),
      body: t(
        "But don't worry, you can find plenty of other things on our homepage.",
        '可以回到首页浏览其他内容。'
      ),
      home: t('Back to homepage', '返回首页'),
    },
  }
}
