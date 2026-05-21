/** Match Webflow `w--current` rules for primary nav + footer links. */
export function isActiveRoute(pathname: string, to: string): boolean {
  if (to === '/team') {
    return pathname === '/team' || pathname.startsWith('/team/')
  }
  if (to === '/insights') {
    return pathname === '/insights' || pathname.startsWith('/insights/')
  }
  return pathname === to
}
