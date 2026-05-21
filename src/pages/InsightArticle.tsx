import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import { getInsightBySlug } from '@/lib/insights'
import type { InsightFull } from '@/types/insight'

type ArticleHeroImageProps = {
  coverImage?: string
}

function ArticleHeroImage({ coverImage }: ArticleHeroImageProps) {
  if (!coverImage) return null
  return (
    <section className="section_header_insight">
      <div className="header_component is-text-bottom">
        <div className="padding-global">
          <div className="container-large" />
        </div>
        <img
          src={coverImage}
          alt=""
          width={960}
          height={411}
          loading="eager"
          className="image-absolute-background"
          sizes="(max-width: 991px) 100vw, 960px"
        />
      </div>
    </section>
  )
}

function LoadingSpinner() {
  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-sorin-main border-t-transparent"
        aria-hidden
      />
      <span className="sr-only">Loading article</span>
    </div>
  )
}

export default function InsightArticle() {
  const { slug } = useParams<{ slug: string }>()
  const [insight, setInsight] = useState<InsightFull | null | undefined>(undefined)

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    getInsightBySlug(slug).then((data) => {
      if (!cancelled) {
        setInsight(data ?? null)
      }
    })
    return () => {
      cancelled = true
    }
  }, [slug])

  const stale = slug != null && insight != null && insight.slug !== slug
  const loading = slug != null && (insight === undefined || stale)

  useEffect(() => {
    if (loading || insight === null || insight === undefined) return
    document.title = `${insight.title} | Sorin Investments`
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [insight, loading])

  if (!slug) {
    return <Navigate to="/insights" replace />
  }

  if (loading) {
    return (
      <main className="main-wrapper w-full">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium">
              <div className="max-width-xlarge align-center">
                <LoadingSpinner />
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (insight === null || insight === undefined) {
    return <Navigate to="/insights" replace />
  }

  const article = insight

  return (
    <main className="main-wrapper w-full">
      <ArticleHeroImage coverImage={article.coverImage} />

      <section className="section_content is-top-0">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium">
              <div className="content_component is-insight">
                <AnimateOnScroll className="w-full">
                  <div>
                    {article.category ? (
                      <>
                        <p className="text1 is-size-0-875 is-weight-700 is-style-allcaps text-color-blue">
                          {article.category}
                        </p>
                        <div className="padding-bottom padding-small" />
                      </>
                    ) : null}
                    <h1
                      id="main-content-start"
                      className="text2 is-size-5-3 is-color-blue is-insight-title"
                    >
                      {article.title}
                    </h1>
                    <div className="padding-bottom padding-xlarge" />
                    <div className="content_wrap">
                      {/* Webflow .w-richtext sets margins/typography for p, h2, h3, ul, ol, blockquote */}
                      <div
                        className="w-richtext text-rich-text-insight"
                        dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
                      />
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
