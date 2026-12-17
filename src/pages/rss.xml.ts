import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { publishedPosts } from '../data/writing'
import { site } from '../data/site'

export async function GET(context: APIContext) {
  const posts = await publishedPosts()

  return rss({
    title: `${site.name} · 博客`,
    description: site.description,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
      categories: [...new Set([post.data.category, ...post.data.tags])],
    })),
    customData: '<language>zh-CN</language>',
  })
}