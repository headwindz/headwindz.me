export const aiLibraryPath = '/ai-resources'
export const aiMapPath = '/ai-resources/map'

export function updateAiSearch(values: Record<string, string | null>, push = false) {
  const url = new URL(window.location.href)
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  if (url.href === window.location.href) return
  if (push) window.history.pushState(null, '', url)
  else window.history.replaceState(null, '', url)
}

export const aiCopy = {
  brand: 'AI Resources',
  navigation: 'AI resources navigation',
  library: 'Resources',
  map: 'Roadmap',
  intro:
    'Explore the concepts behind AI agents and how they connect, from context and tools to execution and feedback.',
  category: 'Category',
  allCategories: 'All categories',
  clear: 'Clear filter',
  filterBy: 'Filter by ',
  closeDrawer: 'Close topic drawer',
  curated: 'Curated resources',
  browse: 'Browse this topic in Resources',
  connected: 'Connected topics',
  mapNavigation: 'AI topics',
  grounding: 'Grounding',
  actions: 'Actions',
  outputs: 'Outputs',
} as const
