import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import { looksLikeHtmlMarkup } from '@/lib/looksLikeHtml'
import { getTeamMemberBySlug } from '@/lib/team'

const ICON_ARROW =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350c192778208f7d8956841_icon_arrow-button.svg'

/** Plain bios split on blank lines into `<p>` so `.w-richtext p` margins apply; HTML bios use one `w-richtext` + dSIH. */
function TeamBio({ bio }: { bio: string }) {
  if (looksLikeHtmlMarkup(bio)) {
    return (
      <div
        className="text-rich-text_team w-richtext"
        dangerouslySetInnerHTML={{ __html: bio }}
      />
    )
  }
  const blocks = bio
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  return (
    <div className="text-rich-text_team w-richtext">
      {blocks.map((block, i) => (
        <p key={i} className="whitespace-pre-line">
          {block}
        </p>
      ))}
    </div>
  )
}

export default function TeamMember() {
  const { slug } = useParams<{ slug: string }>()
  const member = slug ? getTeamMemberBySlug(slug) : undefined

  useEffect(() => {
    if (!member) return
    document.title = `${member.name} | Sorin Investments`
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [member])

  if (!member) {
    return <Navigate to="/team" replace />
  }

  return (
    <main className="main-wrapper w-full">
      <section className="section_content">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium is-top-0">
              <div className="content_component">
                <div className="team-details_title-wrap">
                  <AnimateOnScroll>
                    <h1
                      id="main-content-start"
                      className="text2 is-size-6-25 is-color-blue is-style-allcaps"
                    >
                      {member.name}
                    </h1>
                  </AnimateOnScroll>
                </div>

                <div className="show-mobile-landscape">
                  {member.photo ? (
                    <div className="team-details_photo">
                      <AnimateOnScroll delay={0.04}>
                        <img
                          src={member.photo}
                          alt=""
                          width={688}
                          height={688}
                          loading="eager"
                          className="image-fit-cover"
                        />
                      </AnimateOnScroll>
                    </div>
                  ) : null}
                  <div className="padding-bottom padding-medium" />
                  {member.linkedIn ? (
                    <div className="social-media_list">
                      <AnimateOnScroll delay={0.08}>
                        <a
                          href={member.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button is-small w-inline-block"
                        >
                          LinkedIn profile
                        </a>
                      </AnimateOnScroll>
                    </div>
                  ) : null}
                </div>

                <AnimateOnScroll delay={0.06}>
                  <h2 className="text2 is-size-3-75 is-color-blue is-style-allcaps">{member.role}</h2>
                </AnimateOnScroll>

                <div className="hide-mobile-landscape">
                  {member.photo ? (
                    <div className="team-details_photo">
                      <AnimateOnScroll delay={0.04}>
                        <img
                          src={member.photo}
                          alt=""
                          width={688}
                          height={688}
                          loading="eager"
                          className="image-fit-cover"
                        />
                      </AnimateOnScroll>
                    </div>
                  ) : null}
                  <div className="padding-bottom padding-medium" />
                  {member.linkedIn ? (
                    <div className="social-media_list">
                      <AnimateOnScroll delay={0.08}>
                        <a
                          href={member.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button is-small w-inline-block"
                        >
                          LinkedIn profile
                        </a>
                      </AnimateOnScroll>
                    </div>
                  ) : null}
                </div>

                {member.bio ? (
                  <AnimateOnScroll delay={0.1}>
                    <TeamBio bio={member.bio} />
                  </AnimateOnScroll>
                ) : null}
              </div>

              <div className="padding-bottom padding-xxhuge" />
              <div className="button-wrapper is-center">
                <AnimateOnScroll delay={0.12}>
                  <Link to="/team" className="button w-inline-block">
                    <img
                      src={ICON_ARROW}
                      alt=""
                      width={22}
                      height={22}
                      className="button_icon"
                      loading="lazy"
                    />
                    <div>Meet other team members and advisors</div>
                  </Link>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
