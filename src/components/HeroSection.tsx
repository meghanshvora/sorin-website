import { Link } from 'react-router-dom'

const CTA_ICON_DEFAULT =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350ea93c11a7888e1434262_icon_arrow-button-light.svg'
const CTA_ICON_HOVER =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/63510494e9c6f818b12ec4fe_icon_arrow-button-blue.svg'

export interface HeroSectionProps {
  heading: string
  subheading?: string
  ctaLabel?: string
  ctaHref?: string
  backgroundImage?: string
  align?: 'left' | 'center'
  /** Use inside a parent `<section>` that provides video or imagery (e.g. home carousel). */
  as?: 'section' | 'div'
  /** Transparent root; parent supplies backdrop. Implies light foreground treatment. */
  overlay?: boolean
  className?: string
  headingClassName?: string
}

export default function HeroSection({
  heading,
  subheading,
  ctaLabel,
  ctaHref,
  backgroundImage,
  align = 'left',
  as = 'section',
  overlay = false,
  className = '',
  headingClassName = '',
}: HeroSectionProps) {
  const Root = as === 'div' ? 'div' : 'section'
  const textAlign = align === 'center' ? 'text-align-center' : 'text-align-left'
  const mxWrap = align === 'center' ? 'align-center' : ''

  const showCta = Boolean(ctaLabel && ctaHref)
  const ctaIsInternal = Boolean(ctaHref?.startsWith('/'))

  const hasBackdropImage = Boolean(backgroundImage && !overlay)

  const sectionMinH = overlay
    ? 'flex min-h-full w-full min-h-0 flex-1 flex-col'
    : backgroundImage
      ? 'min-h-[80vh] max-[479px]:min-h-[50rem]'
      : 'min-h-[91vh] max-[479px]:min-h-[60vh]'

  const subheadingWebflow =
    hasBackdropImage || overlay
      ? 'text2 is-size-1-5 is-color-grey-2'
      : 'text2 is-size-1-5 is-color-blue'

  const ctaInner = (
    <>
      <img src={CTA_ICON_DEFAULT} alt="" className="button_icon" loading="lazy" />
      <img src={CTA_ICON_HOVER} alt="" className="button_icon-hover" loading="lazy" />
      <div>{ctaLabel}</div>
    </>
  )

  const rootBg = overlay ? 'bg-transparent' : backgroundImage ? '' : 'bg-sorin-main'

  const rootClasses = [
    'relative z-[1] flex flex-col overflow-hidden',
    rootBg,
    sectionMinH,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Root className={rootClasses}>
      {hasBackdropImage ? (
        <>
          <div className="slider_video w-background-video w-background-video-atom">
            <img
              src={backgroundImage}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 z-0 image-fit-cover"
            />
          </div>
          <div className="slider_video-filter" aria-hidden />
        </>
      ) : null}

      <div
        className={`slider_video-content relative z-10 flex w-full flex-1 flex-col justify-end padding-global ${textAlign}`}
      >
        <div className={`container-large flex flex-1 flex-col justify-end ${textAlign}`}>
          <div className={`max-width-xxlarge w-full ${mxWrap}`}>
            <h1
              className={`text2 is-size-6-25 is-color-white whitespace-pre-line ${headingClassName}`.trim()}
            >
              {heading}
            </h1>

            {subheading ? (
              <>
                <div className="padding-bottom padding-medium" />
                <p
                  className={`max-width-large ${subheadingWebflow} ${textAlign} ${
                    align === 'center' ? 'align-center' : ''
                  }`.trim()}
                >
                  {subheading}
                </p>
              </>
            ) : null}

            {showCta ? (
              <>
                <div className="padding-bottom padding-large" />
                <div
                  className={`button-wrapper ${align === 'center' ? 'text-align-center' : ''}`}
                >
                  {ctaIsInternal ? (
                    <Link to={ctaHref!} className="button is-light w-inline-block">
                      {ctaInner}
                    </Link>
                  ) : (
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button is-light w-inline-block"
                    >
                      {ctaInner}
                    </a>
                  )}
                </div>
              </>
            ) : null}

            <div className="padding-bottom padding-xxlarge" />
          </div>
        </div>
      </div>
    </Root>
  )
}
