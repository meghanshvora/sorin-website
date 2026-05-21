/** Metadata for an insight (matches `src/data/insights.json` rows). */
export interface InsightMeta {
  slug: string
  title: string
  category: string
  excerpt: string
  coverImage?: string
  publishedAt?: string
  readTime?: string
}

/** Full record including the article HTML fragment (e.g. from CMS or static parse). */
export interface InsightFull extends InsightMeta {
  bodyHtml: string
}

/** App-facing insight with Markdown body (e.g. from `.md` content files). */
export interface Insight extends InsightMeta {
  body: string
}
