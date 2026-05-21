/** Full team member record (from profile HTML + optional fallbacks). */
export interface TeamMember {
  slug: string
  name: string
  role: string
  bio: string
  photo: string | null
  linkedIn: string | null
  twitter: string | null
  metaDescription: string | null
  /** True when the mirrored `team/{slug}.html` export was missing (subset of fields from `index.html` JSON-LD). */
  profilePageMissing?: boolean
}

export interface TeamCardProps {
  slug: string
  name: string
  role: string
  photo?: string
  linkedIn?: string
  /** Homepage / dark `section_team` layout (Webflow `team_item` pattern). */
  layout?: 'default' | 'marketing'
}
