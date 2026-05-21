import { useEffect, useMemo, useState } from 'react'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import TeamCard from '@/components/TeamCard'
import { getAllTeamMembers } from '@/lib/team'
import type { TeamMember } from '@/types/team'

const DOCUMENT_TITLE = 'Team | Sorin Investments'

/** Order of investment-team cards on sorininvestments.com/team (advisors excluded). */
const INVESTMENT_ORDER = [
  'sanjay-nayar',
  'angad-banga',
  'mandar-dandekar',
  'subeer-monga',
  'ruchita-jasani',
  'ashima-setia',
  'shree-vardhan',
  'sumedh-deshpande',
  'abhishek-pathak',
  'alok-anand-patra',
] as const

/** Order of advisor cards on the same page. */
const ADVISOR_ORDER = [
  'mittu-sridhara',
  'paul-yang',
  'lucian-schoenefelder',
  'rajesh-magow',
  'vibhav-dhawan',
] as const

type TeamFilter = 'all' | 'investment' | 'advisors'

function sortBySlugOrder(members: TeamMember[], order: readonly string[]): TeamMember[] {
  const rank = (slug: string) => {
    const i = order.indexOf(slug)
    return i === -1 ? 1000 : i
  }
  return [...members].sort((a, b) => {
    const d = rank(a.slug) - rank(b.slug)
    if (d !== 0) return d
    return a.name.localeCompare(b.name)
  })
}

function TeamHero() {
  return (
    <section className="section_header_team" aria-labelledby="team-hero-heading">
      <div className="header_component is-text-bottom">
        <div className="padding-global">
          <div className="container-large">
            <AnimateOnScroll>
              <h1
                id="team-hero-heading"
                className="text2 is-size-13-5 is-color-white is-style-allcaps"
              >
                meet our team
              </h1>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return (
      <p className="text-color-grey" role="status">
        No team members in this view.
      </p>
    )
  }
  return (
    <div className="w-dyn-list">
      <ul role="list" className="team_list w-dyn-items">
        {members.map((m, index) => (
          <li key={m.slug} className="w-dyn-item min-w-0">
            <AnimateOnScroll delay={index * 0.08} className="h-full">
              <TeamCard
                slug={m.slug}
                name={m.name}
                role={m.role}
                photo={m.photo ?? undefined}
                linkedIn={m.linkedIn ?? undefined}
              />
            </AnimateOnScroll>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Team() {
  const [filter, setFilter] = useState<TeamFilter>('all')

  const { investment, advisors } = useMemo(() => {
    const all = getAllTeamMembers()
    const inv = sortBySlugOrder(
      all.filter((m) => m.role !== 'Advisor'),
      INVESTMENT_ORDER
    )
    const adv = sortBySlugOrder(
      all.filter((m) => m.role === 'Advisor'),
      ADVISOR_ORDER
    )
    return { investment: inv, advisors: adv }
  }, [])

  useEffect(() => {
    document.title = DOCUMENT_TITLE
    return () => {
      document.title = 'Sorin Investments'
    }
  }, [])

  const tabs: { id: TeamFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'investment', label: 'Investment team' },
    { id: 'advisors', label: 'Advisors' },
  ]

  return (
    <main className="main-wrapper w-full">
      <TeamHero />

      <section
        id="main-content-start"
        className="section_team_list"
        aria-label="Team directory"
      >
        <div className="padding-global">
          <div className="container-medium">
            <div className="padding-section-medium">
              <AnimateOnScroll>
                <div
                  className="flex flex-wrap gap-2 border-b border-slate-300 padding-bottom padding-small"
                  role="tablist"
                  aria-label="Filter team by group"
                >
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={filter === t.id}
                      className={`rounded-full px-5 py-2 text1 is-size-0-875 text-weight-semibold is-style-allcaps transition ${
                        filter === t.id
                          ? 'bg-sorin-main text-color-white'
                          : 'bg-white text-color-blue ring-1 ring-slate-200 hover:bg-slate-100'
                      }`}
                      onClick={() => setFilter(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </AnimateOnScroll>

              <div className="padding-bottom padding-large" />

              {filter === 'all' ? (
                <>
                  <div className="padding-bottom padding-xxlarge">
                    <TeamGrid members={investment} />
                  </div>
                  <AnimateOnScroll>
                    <h2 className="text2 is-size-6-25 is-color-blue is-style-allcaps">
                      meet our advisors
                    </h2>
                  </AnimateOnScroll>
                  <div className="padding-bottom padding-large" />
                  <TeamGrid members={advisors} />
                </>
              ) : null}

              {filter === 'investment' ? <TeamGrid members={investment} /> : null}
              {filter === 'advisors' ? <TeamGrid members={advisors} /> : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
