import { useEffect } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'

const CDN = 'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9'
const PORTFOLIO_HEADER_IMAGE = `${CDN}/63689e6777892408189efbce_image_portofolio%402x%20(1)%20(1).png`

const DOCUMENT_TITLE = 'Portfolio | Sorin Investments'

export default function Portfolio() {
  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <section className="section_header_approach">
        <div className="header_component is-text-bottom">
          <div className="padding-global">
            <div className="container-large">
              <div className="z-index-1">
                <AnimateOnScroll>
                  <h1 className="text2 is-size-13-5 is-color-white is-style-allcaps">
                    portfolio
                  </h1>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
          <img
            src={PORTFOLIO_HEADER_IMAGE}
            loading="eager"
            alt=""
            className="image-absolute-background"
            sizes="(max-width: 991px) 100vw, 961px"
          />
        </div>
      </section>
      <section id="main-content-start" className="section_portofolio-list">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium">
              <div className="portofolio-list_component">
                <p>
                  This page is under construction. Sorin&apos;s portfolio companies will be
                  listed here soon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
