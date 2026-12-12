import { allBlogs } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'

const posts = allCoreContent(sortPosts(allBlogs))
export const currentPosts = posts.filter((post) => !post.archived)
export const archivedPosts = posts.filter((post) => post.archived)
