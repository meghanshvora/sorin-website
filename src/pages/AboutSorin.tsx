import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

import AnimateOnScroll from '@/components/AnimateOnScroll'

const ICON_ARROW_DARK =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350c192778208f7d8956841_icon_arrow-button.svg'

const CORE_SECTOR_IMAGE =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/636271fdbf506245c6bafc22_image_core-sector%402x.png'

const SECTORS: { line: string; bold?: boolean }[] = [
  { line: 'fintech' },
  { line: 'health tech' },
  { line: 'D2C' },
  { line: 'Consumertech', bold: true },
  { line: 'b2b tech' },
  { line: 'AI / SaaS', bold: true },
]

function SafeImg({
  className = '',
  alt = '',
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-200 text-center text1 is-size-0-875 text-color-grey ${className}`}
        role="img"
        aria-label={alt || 'Image unavailable'}
      >
        Image unavailable
      </div>
    )
  }
  return (
    <img
      {...rest}
      alt={alt}
      loading="lazy"
      className={['image-fit-contain', className].filter(Boolean).join(' ')}
      onError={() => setFailed(true)}
    />
  )
}

/**
 * About page hero: two-tone single-scale headline (white + muted) with no CTA.
 */
function AboutHero() {
  return (
    <section className="section_header_about" aria-labelledby="about-hero-heading">
      <div className="header_component is-text-bottom">
        <div className="padding-global">
          <div className="container-large">
            <AnimateOnScroll>
              <h1 id="about-hero-heading" className="text2 is-size-13-5 is-color-grey-2">
                <span className="text-color-white">MAKING OUR MARK IN </span>
                INDIA&apos;S DYNAMIC STARTUP ECOSYSTEM
              </h1>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

function IntroSection() {
  return (
    <section
      id="main-content-start"
      className="section_intro_about"
      aria-labelledby="about-intro-heading"
    >
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-small">
            <div className="max-width-xlarge">
              <AnimateOnScroll>
                <h2
                  id="about-intro-heading"
                  className="text2 is-size-6-25 is-color-blue is-style-allcaps"
                >
                  WE&apos;RE A DIFFERENT KIND OF VENTURE CAPITAL FIRM
                </h2>
              </AnimateOnScroll>
            </div>
            <div className="padding-bottom padding-xlarge" />
            <div className="approach_content">
              <AnimateOnScroll delay={0.06}>
                <p>
                  Sorin is not your traditional venture capital firm. Our investment team
                  consists of professionals who have had a ringside seat to the journeys
                  of India&apos;s most prominent technology companies. Through seeing the
                  highs and lows of startups, we know what it takes to build successful
                  and enduring companies in India.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InvestmentFocusSection() {
  return (
    <section className="section_focus" aria-labelledby="about-focus-heading">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-small">
            <div className="text-align-center">
              <AnimateOnScroll>
                <h2
                  id="about-focus-heading"
                  className="text2 is-size-13-5 is-color-blue is-style-allcaps"
                >
                  Investment Focus
                </h2>
              </AnimateOnScroll>
            </div>
            <div className="padding-bottom padding-xlarge" />
            <AnimateOnScroll delay={0.06}>
              <div className="focus_list">
                <div className="list_item">
                  <div className="text2 is-size-6-25 is-color-white is-investment-focus">
                    SERIES A
                  </div>
                </div>
                <div className="list_item">
                  <div className="text2 is-size-6-25 is-color-white is-investment-focus">
                    SERIES b
                  </div>
                </div>
                <div className="focus_background" aria-hidden />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

function PortfolioSectorsSection() {
  return (
    <section className="section_portofolio_about" aria-labelledby="about-sectors-heading">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-small is-top-0 is-bottom-0">
            <div className="portofolio_component">
              <div className="hide-mobile-landscape">
                <div className="portofolio_details">
                  <div className="padding-bottom padding-xxlarge" />
                  <div className="max-width-large">
                    <AnimateOnScroll>
                      <SafeImg
                        src={CORE_SECTOR_IMAGE}
                        alt="Core sectors illustration"
                        width={688}
                        className="image-fit-contain"
                      />
                    </AnimateOnScroll>
                  </div>
                  <div className="show-mobile-landscape">
                    <div className="padding-bottom padding-xlarge" />
                    <AnimateOnScroll delay={0.08}>
                      <div className="button-wrapper">
                        <Link to="/portfolio" className="button w-inline-block">
                          <img
                            src={ICON_ARROW_DARK}
                            alt=""
                            width={22}
                            height={22}
                            className="button_icon image-fit-contain"
                            loading="lazy"
                          />
                          <div>Our portfolio</div>
                        </Link>
                      </div>
                    </AnimateOnScroll>
                  </div>
                </div>
              </div>
              <div className="portofolio_sectors">
                <AnimateOnScroll delay={0.06}>
                  <h3 id="about-sectors-heading" className="text1 is-size-1-125">
                    CORE SECTORS
                  </h3>
                  <div className="padding-bottom padding-medium" />
                  <ul role="list" className="sector_list">
                    {SECTORS.map(({ line, bold }) => (
                      <li key={line}>
                        <div className="text2 is-size-6-25 is-sector-seconday">
                          {bold ? <strong>{line}</strong> : line}
                        </div>
                      </li>
                    ))}
                  </ul>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const WHY_ITEMS: { title: string; body: string }[] = [
  {
    title: 'Founder-centric approach',
    body: 'Everything that we do revolves around founders. We win if they win. We are the support cast to the founders who are the main protagonists.',
  },
  {
    title: 'The Plus+\nFactor',
    body: 'We help companies on their growth journey – be it strategy brainstorming, hiring, investor connects, corporate governance, everything. Just consider us an extension of your team.',
  },
  {
    title: 'Sustainable\nPartnerships',
    body: 'Significant outcomes happen when different skill sets are brought together to work as one. We partner with conviction and pride ourselves in building lasting relationships.',
  },
  {
    title: 'Principles\nFirst',
    body: 'Transparent and authentic in our approach, we walk the talk. All our interactions with founders, co-investors and other stakeholders are centered around trust, integrity, and respect.',
  },
]

function WhyPartnerSection() {
  return (
    <section className="section_why" aria-labelledby="about-why-heading">
      <div className="padding-global">
        <div className="container-medium">
          <div className="padding-section-medium">
            <AnimateOnScroll>
              <h2
                id="about-why-heading"
                className="text1 is-size-1-375 is-weight-700 is-style-allcaps"
              >
                Why partner with Sorin?
              </h2>
            </AnimateOnScroll>
            <div className="padding-bottom padding-xlarge" />
            <ul role="list">
              {WHY_ITEMS.map((item, index) => (
                <li key={item.title}>
                  {index > 0 ? <div className="padding-bottom padding-xlarge" /> : null}
                  <AnimateOnScroll delay={index * 0.08}>
                    <div className="partner-reason_item">
                      <h3 className="text2 is-size-6-25 is-color-blue is-reason whitespace-pre-line">
                        {item.title}
                      </h3>
                      <p>{item.body}</p>
                    </div>
                  </AnimateOnScroll>
                  {index < WHY_ITEMS.length - 1 ? (
                    <>
                      <div className="padding-bottom padding-xlarge" />
                      <div className="divider" />
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutSorin() {
  useEffect(() => {
    document.title = 'About - Sorin Investments'
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <AboutHero />
      <IntroSection />
      <InvestmentFocusSection />
      <PortfolioSectorsSection />
      <WhyPartnerSection />
    </main>
  )
}
