import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { isActiveRoute } from '@/lib/navActive'

const LOGO_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350b8356ec0132bf216d658_logo_sorin.svg'
const ICON_OPEN_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6351fd126fee755577555ff0_icon_open.svg'
const ICON_CLOSE_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6351fd1290bf13b9b1f37133_icon_close.svg'
const LINKEDIN_SRC =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350f2877f762944f401b8ce_logo_linkedin%402x.png'

const PRIMARY_LINKS = [
  { to: '/about-sorin', label: 'About' },
  { to: '/our-approach', label: 'Approach' },
  { to: '/team', label: 'Team' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'insights' },
  { to: '/media', label: 'media' },
] as const

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/terms-of-use', label: 'Terms of use' },
  { to: '/cookies', label: 'Cookies policy' },
] as const

export default function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close drawer on navigation
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const contactActive = pathname === '/contact'
  const homeLogoCurrent = pathname === '/'

  return (
    <header className="header">
      <div className="w-embed">
        <a
          href="#main-content-start"
          className="skip-link"
          onClick={(e) => {
            e.preventDefault()
            document
              .getElementById('main-content-start')
              ?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Skip to main content
        </a>
      </div>

      <div className="padding-global is-navbar">
        <div className="container-large">
          <nav id="primary-navigation" aria-label="Primary" className="navbar">
            <Link
              to="/"
              aria-label="Sorin Investments homepage"
              aria-current={homeLogoCurrent ? 'page' : undefined}
              className={`navbar_logo-wrap w-inline-block${homeLogoCurrent ? ' w--current' : ''}`}
            >
              <img
                src={LOGO_SRC}
                loading="eager"
                alt="Sorin Investments logo"
                className="navbar_logo image-fit-contain"
              />
            </Link>

            <div className="navbar_desktop">
              <ul role="list" className="navbar_list">
                {PRIMARY_LINKS.map(({ to, label }) => {
                  const active = isActiveRoute(pathname, to)
                  return (
                    <li key={to}>
                      <Link
                        to={to}
                        aria-current={active ? 'page' : undefined}
                        className={`navbar_item${active ? ' w--current' : ''}`}
                      >
                        {label}
                      </Link>
                    </li>
                  )
                })}
                <li>
                  <Link
                    to="/contact"
                    aria-current={contactActive ? 'page' : undefined}
                    className="navbar_item-contact w-inline-block"
                  >
                    <div
                      className={`navbar_item is-contact${contactActive ? ' w--current' : ''}`}
                    >
                      Contact
                    </div>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="navbar_icons">
              <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="navbar-mobile-panel"
                className="cursor-pointer border-0 bg-transparent p-0"
                onClick={() => setMenuOpen(true)}
              >
                <img
                  src={ICON_OPEN_SRC}
                  loading="eager"
                  alt="hamburger icon"
                  width={32}
                  height={32}
                  className="navbar_icons_open image-fit-contain"
                />
              </button>
            </div>
          </nav>

          <div
            id="navbar-mobile-panel"
            className={`navbar_mobile${menuOpen ? ' navbar_mobile--open' : ''}`}
            aria-hidden={!menuOpen}
          >
            <div className="padding-global is-navbar">
              <div className="navbar">
                <Link
                  to="/"
                  aria-label="Sorin Investments homepage"
                  aria-current={homeLogoCurrent ? 'page' : undefined}
                  className={`link-block-3 w-inline-block${homeLogoCurrent ? ' w--current' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <img
                    src={LOGO_SRC}
                    loading="eager"
                    alt="Sorin Investments homepage"
                    className="navbar_logo image-fit-contain"
                  />
                </Link>
                <div className="navbar_icons">
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="cursor-pointer border-0 bg-transparent p-0"
                    onClick={() => setMenuOpen(false)}
                  >
                    <img
                      src={ICON_CLOSE_SRC}
                      loading="eager"
                      alt="close icon"
                      width={32}
                      height={32}
                      className="navbar_icons_close image-fit-contain"
                    />
                  </button>
                </div>
              </div>

              <div className="padding-bottom padding-huge" />

              <ul role="list" className="navbar_list">
                {PRIMARY_LINKS.map(({ to, label }) => {
                  const active = isActiveRoute(pathname, to)
                  return (
                    <li key={to}>
                      <Link
                        to={to}
                        aria-current={active ? 'page' : undefined}
                        className={`navbar_item${active ? ' w--current' : ''}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {label}
                      </Link>
                    </li>
                  )
                })}
                <li>
                  <Link
                    to="/contact"
                    aria-current={contactActive ? 'page' : undefined}
                    className="navbar_item-contact w-inline-block"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div
                      className={`navbar_item is-contact${contactActive ? ' w--current' : ''}`}
                    >
                      Contact
                    </div>
                  </Link>
                </li>
              </ul>

              <div className="padding-bottom padding-huge" />

              <ul
                id="u-id"
                role="list"
                className="w-node-_928a7254-7d93-fddc-7d1f-a3af0e5d1401-0e5d13f0"
              >
                {LEGAL_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="footer_link"
                      onClick={() => setMenuOpen(false)}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="padding-bottom padding-medium" />

              <a
                rel="noopener noreferrer"
                href="https://www.linkedin.com/company/sorin-investments/"
                target="_blank"
                className="w-inline-block"
              >
                <img
                  src={LINKEDIN_SRC}
                  loading="lazy"
                  width={51}
                  height={51}
                  alt="linkedin icon"
                  className="image-fit-contain"
                />
              </a>

              <div className="padding-bottom padding-small" />

              <div className="text1 is-size-0-75">(c) 2022 Sorin Investments</div>

              <div className="padding-bottom padding-large" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
