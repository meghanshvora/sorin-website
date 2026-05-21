import { useEffect, useMemo, useState } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import HeroSection from '@/components/HeroSection'
import InsightCard from '@/components/InsightCard'
import { getAllInsights } from '@/lib/insights'
import { looksLikeHtmlMarkup } from '@/lib/looksLikeHtml'
import type { InsightMeta } from '@/types/insight'

const DOCUMENT_TITLE = 'Insights | Sorin Investments'

const INSIGHTS_HERO_IMAGE =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/63f2fea8dc573d4d55a752da_insights-sorin.jpg'

const FEATURED_SLUG = 'why-we-invested-in-homerun'

function FeaturedExcerptRichText({ excerpt }: { excerpt: string }) {
  if (looksLikeHtmlMarkup(excerpt)) {
    return (
      <div className="w-richtext" dangerouslySetInnerHTML={{ __html: excerpt }} />
    )
  }
  const blocks = excerpt
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  return (
    <div className="w-richtext">
      {blocks.length > 0
        ? blocks.map((block, i) => <p key={i}>{block}</p>)
        : null}
    </div>
  )
}

function parsePublished(iso?: string): number {
  if (!iso) return 0
  const t = Date.parse(iso)
  return Number.isNaN(t) ? 0 : t
}

function sortInsightsNewestFirst(items: InsightMeta[]): InsightMeta[] {
  return [...items].sort(
    (a, b) => parsePublished(b.publishedAt) - parsePublished(a.publishedAt)
  )
}

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const { categories, featured, sorted } = useMemo(() => {
    const raw = getAllInsights()
    const ordered = sortInsightsNewestFirst(raw)
    const featuredInsight =
      ordered.find((i) => i.slug === FEATURED_SLUG) ?? ordered[0] ?? null
    const cats = Array.from(new Set(raw.map((i) => i.category))).sort((a, b) =>
      a.localeCompare(b)
    )
    return {
      categories: ['All', ...cats],
      featured: featuredInsight,
      sorted: ordered,
    }
  }, [])

  /** With "All", omit the featured card from the grid (it is shown above). Category tabs show every match including featured. */
  const filteredList = useMemo(() => {
    if (activeCategory === 'All') {
      if (!featured) return sorted
      return sorted.filter((i) => i.slug !== featured.slug)
    }
    return sorted.filter((i) => i.category === activeCategory)
  }, [activeCategory, sorted, featured])

  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <div className="section_header_insight w-full">
        <AnimateOnScroll className="w-full">
          <HeroSection
            as="div"
            heading="insights"
            align="center"
            backgroundImage={INSIGHTS_HERO_IMAGE}
            headingClassName="is-style-allcaps"
            className="min-h-[min(50vh,28rem)] max-[479px]:min-h-[20rem]"
          />
        </AnimateOnScroll>
      </div>

      {featured && activeCategory === 'All' ? (
        <section id="main-content-start" className="section_insight_featured">
          <div className="padding-global">
            <div className="container-large">
              <div className="padding-section-medium">
                <AnimateOnScroll>
                  <div className="text1 is-size-1-375 is-weight-700 is-style-allcaps">
                    Featured insights
                  </div>
                </AnimateOnScroll>
                <div className="padding-bottom padding-xlarge" />
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <AnimateOnScroll delay={0.04}>
                        <div className="insight_featured">
                          <InsightCard
                            featured
                            excerptBesideCard={Boolean(featured.excerpt)}
                            slug={featured.slug}
                            title={featured.title}
                            category={featured.category}
                            excerpt={featured.excerpt}
                            coverImage={featured.coverImage}
                            publishedAt={featured.publishedAt}
                            readTime={featured.readTime}
                          />
                          {featured.excerpt ? (
                            <div className="max-width-medium">
                              <FeaturedExcerptRichText excerpt={featured.excerpt} />
                            </div>
                          ) : null}
                        </div>
                      </AnimateOnScroll>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section
        id={featured && activeCategory === 'All' ? undefined : 'main-content-start'}
        className="section_insight_list"
        aria-label="Insights listing"
      >
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium is-top-0">
              <AnimateOnScroll>
                <div
                  className="flex flex-wrap gap-2 border-b border-slate-300 padding-bottom padding-small"
                  role="tablist"
                  aria-label="Filter by category"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`rounded-full px-4 py-2 text1 is-size-0-875 text-weight-semibold is-style-allcaps sm:px-5 ${
                        activeCategory === cat
                          ? 'bg-sorin-main text-color-white'
                          : 'bg-white text-color-blue ring-1 ring-slate-200 hover:bg-slate-100'
                      }`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </AnimateOnScroll>

              <div className="padding-bottom padding-large" />

              {filteredList.length === 0 ? (
                <AnimateOnScroll>
                  <p className="text-color-grey" role="status">
                    No articles in this category.
                  </p>
                </AnimateOnScroll>
              ) : (
                <div className="w-dyn-list">
                  <ul role="list" className="insight_list w-dyn-items">
                    {filteredList.map((ins, index) => (
                      <li key={ins.slug} className="w-dyn-item min-h-0 min-w-0">
                        <AnimateOnScroll delay={index * 0.08} className="h-full">
                          <InsightCard
                            slug={ins.slug}
                            title={ins.title}
                            category={ins.category}
                            excerpt={ins.excerpt}
                            coverImage={ins.coverImage}
                            publishedAt={ins.publishedAt}
                            readTime={ins.readTime}
                          />
                        </AnimateOnScroll>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
