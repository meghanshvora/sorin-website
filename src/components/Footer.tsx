import { Link, useLocation } from 'react-router-dom'

import { isActiveRoute } from '@/lib/navActive'

const LOGO_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350b8356ec0132bf216d658_logo_sorin.svg'
const LINKEDIN_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350f2877f762944f401b8ce_logo_linkedin%402x.png'

const PRIMARY_LINKS = [
  { to: '/about-sorin', label: 'About' },
  { to: '/our-approach', label: 'Approach' },
  { to: '/team', label: 'Team' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'Insights' },
  { to: '/media', label: 'Media' },
  { to: '/contact', label: 'Contact' },
] as const

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/terms-of-use', label: 'Terms of use' },
  { to: '/cookies', label: 'Cookies policy' },
] as const

const AIF_LINES = [
  'AIF Name: Sorin Trust',
  'Scheme Name: Sorin Investment Fund',
  'AIF Category: Category II',
  'SEBI Reg. No.: IN/AIF2/21-22/1015',
  'Manager Name: Sorin Advisors LLP',
] as const

export default function Footer() {
  const { pathname } = useLocation()
  const homeLogoCurrent = pathname === '/'
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-section-small">
            <nav aria-label="Footer" className="footer_compnent">
              <Link
                to="/"
                aria-label="Sorin Investments homepage"
                aria-current={homeLogoCurrent ? 'page' : undefined}
                className={`link-block-3 w-inline-block${homeLogoCurrent ? ' w--current' : ''}`}
              >
                <img
                  src={LOGO_SRC}
                  loading="eager"
                  alt="Sorin Investments homepage"
                  className="navbar_logo image-fit-contain"
                />
              </Link>

              <div
                id="footer-list-wrapper"
                className="footer_list w-node-_134d8cdf-32a5-b244-0382-25e9d6df07dd-d6df07d7"
              >
                <ul id="footer-list" role="list">
                  {PRIMARY_LINKS.map(({ to, label }) => {
                    const active = isActiveRoute(pathname, to)
                    return (
                      <li key={to}>
                        <Link
                          to={to}
                          aria-current={active ? 'page' : undefined}
                          className={`footer_link${active ? ' w--current' : ''}`}
                        >
                          {label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
                <ul
                  id="w-node-_31238e1a-1c27-1261-028c-23b2b72e221d-b72e221d"
                  role="list"
                >
                  {LEGAL_LINKS.map(({ to, label }) => {
                    const active = pathname === to
                    return (
                      <li key={to}>
                        <Link
                          to={to}
                          aria-current={active ? 'page' : undefined}
                          className={`footer_link${active ? ' w--current' : ''}`}
                        >
                          {label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div id="w-node-_134d8cdf-32a5-b244-0382-25e9d6df07ef-d6df07d7">
                <div className="footer_link is-not-clickable text-weight-semibold">
                  AIF Details
                </div>
                {AIF_LINES.map((line) => (
                  <div key={line} className="footer_link is-not-clickable sebi_item">
                    {line}
                  </div>
                ))}
              </div>

              <div
                id="w-node-d9ba8331-4eb2-eaac-abc4-83b3235e7390-d6df07d7"
                className="footer_copyrigth"
              >
                <div className="footer_link is-not-clickable">
                  (c) <span id="year">{year}</span> Sorin Investments
                </div>
                <div className="padding-bottom padding-medium" />
                <a
                  rel="nofollow noopener noreferrer"
                  href="https://www.linkedin.com/company/sorin-investments/"
                  target="_blank"
                  className="w-inline-block"
                >
                  <img
                    src={LINKEDIN_SRC}
                    loading="lazy"
                    alt="Sorin Investments on LinkedIn"
                    width={51}
                    height={51}
                    className="image-fit-contain"
                  />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
