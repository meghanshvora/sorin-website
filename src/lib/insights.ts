import fm from 'front-matter'
import { marked } from 'marked'

import insightsData from '@/data/insights.json'
import type { InsightFull, InsightMeta } from '@/types/insight'

export type { Insight, InsightFull, InsightMeta } from '@/types/insight'

// TODO(data/images): When adding `coverImage` in `src/data/insights.json`, prefer live
// `https://cdn.prod.website-files.com/...` URLs. Flag any `/images/placeholder`, empty,
// or broken relative paths in that file (JSON cannot contain comments).

const insightMetas = insightsData as InsightMeta[]

const insightMarkdownLoaders = import.meta.glob<string>('../content/insights/*.md', {
  query: '?raw',
  import: 'default',
})

function insightModulePath(slug: string): string {
  return `../content/insights/${slug}.md`
}

function toInsightMeta(
  attrs: Record<string, unknown>,
  slugFallback: string
): InsightMeta {
  return {
    slug: String(attrs.slug ?? slugFallback),
    title: String(attrs.title ?? ''),
    category: String(attrs.category ?? ''),
    excerpt: String(attrs.excerpt ?? ''),
    coverImage: attrs.coverImage != null ? String(attrs.coverImage) : undefined,
    publishedAt: attrs.publishedAt != null ? String(attrs.publishedAt) : undefined,
    readTime: attrs.readTime != null ? String(attrs.readTime) : undefined,
  }
}

export function getAllInsights(): InsightMeta[] {
  return insightMetas
}

export async function getInsightBySlug(slug: string): Promise<InsightFull | undefined> {
  const pathKey = insightModulePath(slug)
  const load = insightMarkdownLoaders[pathKey]
  if (!load) return undefined

  const raw = await load()
  const { attributes, body } = fm<Record<string, unknown>>(raw)
  const meta = toInsightMeta(attributes, slug)
  const bodyHtml = marked(body.trimEnd(), { async: false })

  return { ...meta, bodyHtml }
}
