import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import InsightCard from '@/components/InsightCard'
import TeamCard from '@/components/TeamCard'
import { getAllInsights } from '@/lib/insights'
import { getTeamMemberBySlug } from '@/lib/team'
import type { TeamMember } from '@/types/team'

/* -------------------------------------------------------------------------- */
/* External asset URLs (images + video) — copy into comment block at bottom */
/* -------------------------------------------------------------------------- */

const CDN = 'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9'

const ICON_ARROW_LIGHT = `${CDN}/6350ea93c11a7888e1434262_icon_arrow-button-light.svg`
const ICON_ARROW_LIGHT_HOVER = `${CDN}/63510494e9c6f818b12ec4fe_icon_arrow-button-blue.svg`
const ICON_ARROW_DARK = `${CDN}/6350c192778208f7d8956841_icon_arrow-button.svg`
const ICON_ARROW_PINK = `${CDN}/6350efbf6ee2b84ed4cea8ba_icon_arrow-button-pink.svg`

const HERO_SLIDES = [
  {
    id: 'founders',
    poster: `${CDN}/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-poster-00001.jpg`,
    mp4: `${CDN}/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-transcode.mp4`,
    webm: `${CDN}/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-transcode.webm`,
    heading: 'WE EXIST TO HELP FOUNDERS BUILD, SCALE, AND WIN',
    allCaps: false,
    ctaLabel: 'This is Sorin',
    ctaHref: '/about-sorin',
  },
  {
    id: 'fearless',
    poster: `${CDN}/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-poster-00001.jpg`,
    mp4: `${CDN}/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-transcode.mp4`,
    webm: `${CDN}/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-transcode.webm`,
    heading: 'WE BACK FEARLESS\nFOUNDERS SOLVING\nREAL WORLD PROBLEMS',
    allCaps: true,
    ctaLabel: 'OUR APPROACH TO INVESTING',
    ctaHref: '/our-approach',
  },
  {
    id: 'leaps',
    poster: `${CDN}/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-poster-00001.jpg`,
    mp4: `${CDN}/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-transcode.mp4`,
    webm: `${CDN}/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-transcode.webm`,
    heading: 'WE ENABLE GIANT\nLEAPS THROUGH\nSTEADFAST SUPPORT\nAND DEEP EXPERIENCE',
    allCaps: true,
    ctaLabel: 'MEET THE SORIN TEAM',
    ctaHref: '/team',
  },
] as const

const HOME_TEAM_SLUG_ORDER = [
  'rajat-srivastava',
  'sumedh-deshpande',
  'ruchita-jasani',
  'alok-anand-patra',
  'shree-vardhan',
  'abhishek-pathak',
  'subeer-monga',
  'ashima-setia',
  'sanjay-nayar',
  'angad-banga',
  'mandar-dandekar',
] as const

const SECTORS: { line: string; bold?: boolean }[] = [
  { line: 'fintech' },
  { line: 'health tech' },
  { line: 'D2C' },
  { line: 'Consumertech', bold: true },
  { line: 'b2b tech' },
  { line: 'AI / SaaS', bold: true },
]

const APPROACH_BODY =
  'A Sorin partnership is one based on the principle of generosity – a word that may seem obvious at the outset, but when examined at a very granular level it is entirely game-changing when it comes to the investor-founder experience. It reaches far beyond simply supporting companies. We are expansive in the way we think and generous in sharing our expertise and networks – and this manifests in how we help magnify a vision that is unique to every founder we partner with.'

const PORTFOLIO_LEDE =
  'We invest in founders who are early to emerging ideas, business models or technologies. We seek out founders who are looking to leverage technology to bring transformative change in different sectors. We help unlock potential by providing capital and practical support using our networks and expertise.\n\nOur growing portfolio consists of companies which combine ambitious visions with focus on business fundamentals.'

function homeTeamMembers(): TeamMember[] {
  return HOME_TEAM_SLUG_ORDER.map((slug) => getTeamMemberBySlug(slug)).filter(
    (m): m is TeamMember => m != null
  )
}

function ApproachSection() {
  return (
    <section
      id="main-content-start"
      className="section_approach"
      aria-labelledby="home-approach-heading"
    >
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-medium">
            <AnimateOnScroll>
              <div className="max-width-xlarge">
                <h2
                  id="home-approach-heading"
                  className="text2 is-size-13-5 is-color-grey-2"
                >
                  OUR APPROACH
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="padding-bottom padding-xlarge" />
            <AnimateOnScroll delay={0.06}>
              <div className="approach_content">
                <p>{APPROACH_BODY}</p>
                <div className="padding-bottom padding-xlarge" />
              </div>
            </AnimateOnScroll>
            <div className="approach_content is-button-wrap">
              <AnimateOnScroll delay={0.1}>
                <div className="button-wrapper">
                  <Link to="/our-approach" className="button w-inline-block">
                    <img
                      src={ICON_ARROW_DARK}
                      alt=""
                      className="button_icon"
                      loading="lazy"
                    />
                    <div>Our approach to investing</div>
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TeamSection({ members }: { members: TeamMember[] }) {
  return (
    <section className="section_team" aria-labelledby="home-team-heading">
      <div className="padding-global">
        <div className="container-medium">
          <div className="padding-section-medium">
            <div className="text-align-center">
              <AnimateOnScroll>
                <h2 id="home-team-heading" className="text2 is-size-13-5 is-color-white">
                  MEET OUR TEAM
                </h2>
              </AnimateOnScroll>
            </div>
            <div className="padding-bottom padding-huge" />
            <ul role="list" className="team_list">
              {members.map((m, index) => (
                <li key={m.slug} role="listitem" className="w-dyn-item">
                  <AnimateOnScroll delay={index * 0.08} className="h-full">
                    <TeamCard
                      slug={m.slug}
                      name={m.name}
                      role={m.role}
                      photo={m.photo ?? undefined}
                      linkedIn={m.linkedIn ?? undefined}
                      layout="marketing"
                    />
                  </AnimateOnScroll>
                </li>
              ))}
            </ul>
            <div className="padding-bottom padding-huge" />
            <AnimateOnScroll delay={0.08}>
              <div className="button-wrapper is-center">
                <Link to="/team" className="button is-light is-team w-inline-block">
                  <img
                    src={ICON_ARROW_LIGHT}
                    alt=""
                    className="button_icon"
                    loading="lazy"
                  />
                  <img
                    src={ICON_ARROW_LIGHT_HOVER}
                    alt=""
                    className="button_icon-hover"
                    loading="lazy"
                  />
                  <div>Meet all our team members and advisors</div>
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

function PortfolioSection() {
  return (
    <section className="section_portofolio" aria-labelledby="home-portfolio-heading">
      <div className="padding-global">
        <div className="container-medium">
          <div className="padding-section-medium">
            <AnimateOnScroll>
              <div className="max-width-xlarge">
                <h2
                  id="home-portfolio-heading"
                  className="text2 is-size-13-5 is-color-grey-2"
                >
                  OUR PORTFOLIO
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="padding-bottom padding-huge" />
            <div className="portofolio_component">
              <div className="portofolio_details">
                <div className="padding-bottom padding-xlarge" />
                <AnimateOnScroll delay={0.06}>
                  <div className="max-width-medium">
                    <p className="whitespace-pre-line">{PORTFOLIO_LEDE}</p>
                  </div>
                </AnimateOnScroll>
                <div className="show-mobile-landscape">
                  <div className="padding-bottom padding-xlarge" />
                  <AnimateOnScroll delay={0.1}>
                    <div className="button-wrapper">
                      <Link to="/portfolio" className="button w-inline-block">
                        <img
                          src={ICON_ARROW_DARK}
                          alt=""
                          className="button_icon"
                          loading="lazy"
                        />
                        <div>Our portfolio</div>
                      </Link>
                    </div>
                  </AnimateOnScroll>
                </div>
              </div>
              <div className="portofolio_sectors">
                <AnimateOnScroll delay={0.06}>
                  <div className="text1 is-size-1-125">CORE SECTORS</div>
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
                <div className="hide-mobile-landscape">
                  <div className="padding-bottom padding-xlarge" />
                  <AnimateOnScroll delay={0.1}>
                    <div className="button-wrapper">
                      <Link to="/portfolio" className="button w-inline-block">
                        <img
                          src={ICON_ARROW_DARK}
                          alt=""
                          className="button_icon"
                          loading="lazy"
                        />
                        <div>Our portfolio</div>
                      </Link>
                    </div>
                  </AnimateOnScroll>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InsightsPreviewSection() {
  const items = getAllInsights().slice(0, 3)
  if (items.length === 0) return null
  return (
    <section className="bg-white" aria-labelledby="home-insights-heading">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-medium">
            <AnimateOnScroll>
              <h2
                id="home-insights-heading"
                className="text2 is-size-13-5 is-color-grey-2"
              >
                INSIGHTS
              </h2>
            </AnimateOnScroll>
            <div className="padding-bottom padding-xlarge" />
            <ul
              role="list"
              className="grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3 md:gap-6"
            >
              {items.map((ins, index) => (
                <li key={ins.slug} className="min-h-0 min-w-0">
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
            <div className="padding-bottom padding-medium" />
            <div className="text-align-center">
              <AnimateOnScroll delay={0.08}>
                <Link to="/insights" className="footer_link">
                  View all insights
                </Link>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PitchCtaSection() {
  return (
    <aside className="section_cta" aria-labelledby="home-pitch-heading">
      <div className="padding-global">
        <div className="container-medium">
          <div className="padding-section-medium">
            <AnimateOnScroll>
              <div>
                <h2 id="home-pitch-heading" className="text2 is-size-7-5 is-color-pink">
                  IS THIS YOU?
                </h2>
              </div>
            </AnimateOnScroll>
            <div className="padding-bottom padding-xxlarge" />
            <AnimateOnScroll delay={0.06}>
              <p className="text2 is-size-7-5 is-color-white is-weight-700">
                SORIN IS ON A MISSION TO BACK FEARLESS FOUNDERS SOLVING REAL WORLD
                PROBLEMS.
              </p>
            </AnimateOnScroll>
            <div className="padding-bottom padding-xhuge" />
            <AnimateOnScroll delay={0.1}>
              <div className="button-wrapper is-center">
                <Link to="/contact#pitch-form" className="button is-pink w-inline-block">
                  <img
                    src={ICON_ARROW_PINK}
                    alt=""
                    className="button_icon"
                    loading="lazy"
                  />
                  <div className="text-color-pink">Pitch now</div>
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </aside>
  )
}

function HomeHeroCarousel() {
  const [slideIndex, setSlideIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const advance = useCallback(() => {
    setSlideIndex((i) => (i + 1) % HERO_SLIDES.length)
  }, [])

  const restartAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(advance, 5000)
  }, [advance])

  useEffect(() => {
    restartAutoplay()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [restartAutoplay])

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      v.muted = true
      if (userPaused) {
        v.pause()
        return
      }
      if (i === slideIndex) void v.play().catch(() => {})
      else v.pause()
    })
  }, [slideIndex, userPaused])

  return (
    <section
      className="section_header_home relative w-full overflow-hidden"
      aria-label="Home hero"
    >
      <div className="slider_component relative min-h-[85vh] w-full">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              i === slideIndex ? 'z-[1] opacity-100' : 'pointer-events-none z-0 opacity-0'
            }`}
            aria-hidden={i !== slideIndex}
          >
            <div className="header_component is-hero relative min-h-[85vh] w-full overflow-hidden">
              <div className="slider_video w-background-video w-background-video-atom">
                {i === 0 ? (
                  <img
                    src={slide.poster}
                    alt=""
                    loading="eager"
                    fetchPriority="high"
                    className="absolute inset-0 z-0 image-fit-cover"
                  />
                ) : null}
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el
                  }}
                  className="absolute inset-0 z-[1] image-fit-cover"
                  poster={i === 0 ? undefined : slide.poster}
                  muted
                  playsInline
                  loop
                  preload={i === 0 ? 'auto' : 'metadata'}
                >
                  <source src={slide.mp4} type="video/mp4" />
                  <source src={slide.webm} type="video/webm" />
                </video>
              </div>
              <div className="slider_video-filter" aria-hidden />
              <div className="slider_video-content">
                <div className="padding-global">
                  <div className="container-medium">
                    <div className="max-width-xxlarge">
                      <h1
                        className={`text2 is-size-6-25 is-color-white whitespace-pre-line${
                          slide.allCaps ? ' is-style-allcaps' : ''
                        }`}
                      >
                        {slide.heading}
                      </h1>
                    </div>
                    <div className="button-wrapper">
                      <Link to={slide.ctaHref} className="button is-light w-inline-block">
                        <img
                          src={ICON_ARROW_LIGHT}
                          alt=""
                          className="button_icon"
                          loading="lazy"
                        />
                        <img
                          src={ICON_ARROW_LIGHT_HOVER}
                          alt=""
                          className="button_icon-hover"
                          loading="lazy"
                        />
                        <div>{slide.ctaLabel}</div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="slider_dot w-slider-nav w-round pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center gap-2 px-4">
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === slideIndex}
              className={`pointer-events-auto h-3 w-3 rounded-full border border-white/50 transition ${
                i === slideIndex ? 'bg-white' : 'bg-white/25 hover:bg-white/60'
              }`}
              onClick={() => {
                setSlideIndex(i)
                restartAutoplay()
              }}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={userPaused ? 'Play hero videos' : 'Pause hero videos'}
          className="pointer-events-auto absolute bottom-8 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 max-[479px]:bottom-20"
          onClick={() => setUserPaused((p) => !p)}
        >
          {userPaused ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M21.4 9.35c2.12 1.15 2.12 3.15 0 4.3L8.6 21.6C6.54 22.74 4 21.28 4 19V5c0-2.28 2.54-3.74 4.6-2.55l12.8 7.9z" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          )}
        </button>

        <button
          type="button"
          aria-label="Next slide"
          className="pointer-events-auto absolute bottom-8 right-24 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white hover:bg-black/50 sm:flex max-[479px]:right-20"
          onClick={() => {
            advance()
            restartAutoplay()
          }}
        >
          <span className="sr-only">Next</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  )
}

export default function Home() {
  const team = homeTeamMembers()

  return (
    <div className="w-full">
      <HomeHeroCarousel />
      <ApproachSection />
      <TeamSection members={team} />
      <PortfolioSection />
      <InsightsPreviewSection />
      <PitchCtaSection />
    </div>
  )
}

/*
================================================================================
EXTERNAL IMAGE & MEDIA URLS (download into src/assets/ and swap imports)
================================================================================
Images / SVGs (Webflow CDN):
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350ea93c11a7888e1434262_icon_arrow-button-light.svg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/63510494e9c6f818b12ec4fe_icon_arrow-button-blue.svg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350c192778208f7d8956841_icon_arrow-button.svg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350efbf6ee2b84ed4cea8ba_icon_arrow-button-pink.svg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-poster-00001.jpg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-poster-00001.jpg
- https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-poster-00001.jpg

Video sources (same CDN path prefix …/6350ac60694e547dc66252a9/):
- …/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-transcode.mp4
- …/6350bdb4778208d06d954601_venture-capital-india-sorin-investments-transcode.webm
- …/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-transcode.mp4
- …/6350c434c3354e4cb3a8fb48_venture-capital-approach-india-sorin-investments-transcode.webm
- …/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-transcode.mp4
- …/6350c43f4d64e6ffbf64a2aa_venture-capital-team-india-sorin-investments-transcode.webm

Also pulled in via child components (for localisation):
- InsightCard arrow: …/660fa5a5e65ca3c1c6ef8be6_Insights%20link%20arrow.png
- TeamCard arrow: …/637304a8af84ba70499e21c1_arrow_black.svg
- HeroSection CTA arrows: same light + blue SVGs as above
- Team member photos: see src/data/team.json (6363ca911a49f47f44f6bcca/…)
- Insight covers: see src/data/insights.json

================================================================================
ANIMATIONS / MOTION — original index.html behaviour → Framer Motion candidates
================================================================================
1. Webflow hero slider: slide transition (ease ~500ms), infinite loop, arrow advance,
   dot navigation, autoplay every 5s. Currently CSS opacity cross-fade + interval.
   Framer: AnimatePresence + variants for slide direction; shared layout optional.
2. Webflow IX / scroll-based: none identified on homepage body beyond slider (w-slider
   used data-animation="slide"). Any future scroll reveals → Framer whileInView.
3. Mobile nav open/close: body overflow lock + menu panel (handled in Navbar, not Home).
   Framer: menu height / opacity if reimplemented.
4. Newsletter popup: fade in/out (not rebuilt on Home). Framer: AnimatePresence on modal.
5. PDF popup fades (site-wide scripts). Framer: opacity on overlay + panel.

================================================================================
THIRD-PARTY SCRIPTS REMOVED — replacement strategy
================================================================================
- Google Analytics / gtag (G-BLBRG4Y0WQ): replace with React-friendly pkg (e.g.
  react-ga4) or GTM snippet in index.html only, privacy banner gating as needed.
- Webflow.js + jQuery: removed; interactions reimplemented with React state / Framer.
- reCAPTCHA (invalid key placeholder in newsletter form): use official react-google-recaptcha
  or server-side Turnstile when newsletter UI is rebuilt.
- HTTrack / Mirrored comment headers: ignore in production build.

================================================================================
NOTE: Static sorininvestments.com index had no “Insights” grid on the homepage;
this file adds INSIGHTS + InsightCard between portfolio and CTA so InsightCard is used.
Remove InsightsPreviewSection if you want a 1:1 mirror of that HTML only.
================================================================================
*/
