import { useLayoutEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function cleanPathFromHtmlPathname(pathname: string): string | null {
  if (!pathname.endsWith('.html')) return null
  const withoutExt = pathname.slice(0, -5)
  if (withoutExt === '/insights7325' || withoutExt === '/insights603b') {
    return '/insights'
  }
  if (withoutExt === '' || withoutExt === '/') return '/'
  return withoutExt
}

export default function HtmlExtensionRedirect() {
  const location = useLocation()
  const navigate = useNavigate()

  useLayoutEffect(() => {
    const pathname = cleanPathFromHtmlPathname(location.pathname)
    if (pathname === null) return
    navigate(
      { pathname, search: location.search, hash: location.hash },
      { replace: true }
    )
  }, [location.pathname, location.search, location.hash, navigate])

  if (cleanPathFromHtmlPathname(location.pathname) !== null) {
    return null
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-24">
      <h1 className="text-2xl font-semibold">Page not found</h1>
    </main>
  )
}
