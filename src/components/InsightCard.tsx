import { useState } from 'react'
import { Link } from 'react-router-dom'

import { looksLikeHtmlMarkup } from '@/lib/looksLikeHtml'

const INSIGHT_ARROW_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/660fa5a5e65ca3c1c6ef8be6_Insights%20link%20arrow.png'

const CATEGORY_ACCENT_CLASSES = [
  'bg-[#fc96bb]',
  'bg-[#d4ba11]',
  'bg-[#7eb6d4]',
  'bg-[#b8e986]',
  'bg-[#c8b5e8]',
  'bg-[#ffb454]',
  'bg-[#9fd4c1]',
  'bg-[#f4a688]',
] as const

function accentClassForCategory(category: string): string {
  let n = 0
  for (let i = 0; i < category.length; i++) {
    n = (n + category.charCodeAt(i) * (i + 1)) % 997
  }
  return CATEGORY_ACCENT_CLASSES[n % CATEGORY_ACCENT_CLASSES.length]!
}

export interface InsightCardProps {
  slug: string
  title: string
  category: string
  excerpt: string
  coverImage?: string
  publishedAt?: string
  readTime?: string
  /** Larger type + `is-featured` layout (matches Webflow featured insight). */
  featured?: boolean
  /**
   * When `featured` is true, Webflow renders the excerpt beside the card inside
   * `max-width-medium` / `w-richtext` instead of inside the `insight_item` link.
   */
  excerptBesideCard?: boolean
}

export default function InsightCard({
  slug,
  title,
  category,
  excerpt,
  coverImage,
  publishedAt,
  readTime,
  featured = false,
  excerptBesideCard = false,
}: InsightCardProps) {
  const [failedCoverSrc, setFailedCoverSrc] = useState<string | null>(null)
  const coverFailed = Boolean(coverImage && failedCoverSrc === coverImage)

  const accent = accentClassForCategory(category)
  const showCover = Boolean(coverImage && !coverFailed)

  const itemClass = [
    'insight_item',
    'w-inline-block',
    featured ? 'is-featured' : 'listing',
  ]
    .filter(Boolean)
    .join(' ')

  const titleClass = featured
    ? 'text2 is-size-5-3 is-color-white is-style-allcaps'
    : 'text2 is-size-3 is-color-white is-style-allcaps'

  const dateWrapClass = ['insight_item_date', accent, featured ? 'is-featured' : '']
    .filter(Boolean)
    .join(' ')

  const iconWrapClass = ['insight_item_icon-wrap', featured ? 'is-featured' : '']
    .filter(Boolean)
    .join(' ')

  const iconClass = ['insight_item_icon', featured ? 'is-featured' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <Link to={`/insights/${slug}`} className={itemClass}>
      {coverImage && !coverFailed ? (
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
          <img
            src={coverImage}
            alt=""
            loading="lazy"
            width={960}
            height={540}
            className="image-fit-cover"
            onError={() => {
              if (coverImage) setFailedCoverSrc(coverImage)
            }}
          />
        </div>
      ) : null}

      {coverImage && coverFailed ? (
        <div
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center bg-sorin-main"
          aria-hidden
        >
          <span className="text1 is-size-0-875 is-weight-700 is-style-allcaps is-style-muted text-color-white">
            Insight
          </span>
        </div>
      ) : null}

      {showCover ? (
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-sorin-main from-[28%] via-sorin-main/80 to-transparent to-[72%]"
          aria-hidden
        />
      ) : null}

      <div className="relative z-[2] flex min-w-0 flex-1 flex-col justify-end">
        <p className={titleClass}>{title}</p>
        {excerpt && !(featured && excerptBesideCard) ? (
          <>
            <div className="padding-bottom padding-small" aria-hidden />
            {looksLikeHtmlMarkup(excerpt) ? (
              <div
                className="w-richtext line-clamp-3 text1 is-size-0-875 text-color-white"
                dangerouslySetInnerHTML={{ __html: excerpt }}
              />
            ) : (
              <div className="w-richtext">
                <p className="line-clamp-3 text1 is-size-0-875 text-color-white">{excerpt}</p>
              </div>
            )}
          </>
        ) : null}
      </div>

      <div className="insight_item_meta">
        <div className={dateWrapClass}>
          <span className="text1 is-size-1 is-weight-700 is-insight-meta-title is-color-white block">
            {category}
          </span>
          {publishedAt ? (
            <>
              <div className="padding-bottom padding-xxsmall" aria-hidden />
              <div className="text1 is-size-1 is-color-white">{publishedAt}</div>
            </>
          ) : null}
          {readTime ? (
            <>
              <div className="padding-bottom padding-xxsmall" aria-hidden />
              <div className="text1 is-size-0-875 is-color-white is-style-muted">
                {readTime}
              </div>
            </>
          ) : null}
        </div>
        <div className={iconWrapClass}>
          <img
            src={INSIGHT_ARROW_SRC}
            loading="lazy"
            alt=""
            className={`${iconClass} image-fit-contain`}
            height={24}
            width={24}
          />
        </div>
      </div>
    </Link>
  )
}
