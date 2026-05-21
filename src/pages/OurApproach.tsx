import { useEffect } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'

const CDN = 'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9'
const APPROACH_HEADER_IMAGE = `${CDN}/6362764b2bda9b6881c8aa80_image_header-approach%201%20(1).png`

const DOCUMENT_TITLE = 'Our Approach | Sorin Investments'

export default function OurApproach() {
  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <section className="section_header_approach">
        <div className="header_component">
          <div className="padding-global">
            <div className="container-large">
              <div className="z-index-1">
                <AnimateOnScroll>
                  <h1 className="text2 is-size-6-25 is-color-white is-style-allcaps">
                    Our Approach
                  </h1>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
          <img
            src={APPROACH_HEADER_IMAGE}
            loading="eager"
            width={961}
            alt=""
            className="image-absolute-background"
            sizes="(max-width: 991px) 100vw, 961px"
          />
        </div>
      </section>
      <section id="main-content-start" className="section_approach">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium">
              <div className="max-width-xlarge" />
              <div className="padding-bottom padding-xlarge" />
              <div className="approach_content">
                <p>
                  This page is under construction. Check back soon for Sorin&apos;s full
                  approach to partnering with founders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
