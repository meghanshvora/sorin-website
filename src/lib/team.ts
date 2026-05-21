import teamData from '@/data/team.json'
import type { TeamMember } from '@/types/team'

export type { TeamCardProps, TeamMember } from '@/types/team'

// TODO(data/images): When adding `photo` URLs in `src/data/team.json`, prefer live
// `https://cdn.prod.website-files.com/...` URLs. Flag any `/images/placeholder`, empty,
// or broken relative paths in this file (JSON cannot contain comments).

const members = teamData as TeamMember[]

export function getAllTeamMembers(): TeamMember[] {
  return members
}

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return members.find((m) => m.slug === slug)
}
