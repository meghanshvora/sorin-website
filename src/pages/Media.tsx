import { useEffect } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'

const DOCUMENT_TITLE = 'Media | Sorin Investments'

export default function Media() {
  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <section className="bg-sorin-main">
        <div className="header_component is-text-bottom">
          <div className="padding-global">
            <div className="container-large">
              <AnimateOnScroll>
                <h1 className="text2 is-size-13-5 is-color-white is-style-allcaps">
                  Media
                </h1>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>
      <section id="main-content-start" className="bg-sorin-menu-bg">
        <div className="padding-global">
          <div className="container-medium">
            <div className="padding-section-medium">
              <p>
                This page is under construction. Press and media coverage will appear here
                soon.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
