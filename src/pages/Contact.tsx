import { useEffect } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'

const DOCUMENT_TITLE = 'Contact | Sorin Investments'

export default function Contact() {
  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  return (
    <main className="main-wrapper w-full">
      <section className="section_header_contact">
        <div className="header_component is-text-bottom">
          <div className="padding-global">
            <div className="container-large">
              <AnimateOnScroll>
                <h1 className="text2 is-size-13-5 is-color-grey-2 is-style-allcaps">
                  <span className="text-color-white">Contact</span>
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
              <h2 className="text2 is-size-6-25 is-color-blue is-style-allcaps">
                We&apos;d love to hear from you!
              </h2>
              <div className="padding-bottom padding-medium" />
              <p>
                This page is under construction. For inquiries, please use the channels
                listed on the original site until this section is wired up.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
