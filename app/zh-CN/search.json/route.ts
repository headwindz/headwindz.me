import { postsFor } from 'lib/blog'
export const dynamic = 'force-static'
export function GET() {
  const { currentPosts, archivedPosts } = postsFor('zh-CN')
  return Response.json(
    [...currentPosts, ...archivedPosts]
      .filter((post) => !post.draft)
      .map(({ path, title, summary, tags, date }) => ({ path, title, summary, tags, date }))
  )
}
