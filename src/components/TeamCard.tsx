import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { TeamCardProps } from '@/types/team'

const TEAM_ARROW_LIGHT =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/6350e8957963e0421eac3457_icon_arrow-photo.svg'
const TEAM_ARROW_DARK =
  'https://cdn.prod.website-files.com/6350ac60694e547dc66252a9/637304a8af84ba70499e21c1_arrow_black.svg'

const INITIAL_BG_CLASSES = [
  'bg-sorin-main',
  'bg-[#0a4d8c]',
  'bg-[#1a5080]',
  'bg-[#2c5282]',
  'bg-[#1e4976]',
  'bg-[#153a5e]',
] as const

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) {
    const w = parts[0]!
    return w.length >= 2 ? (w[0]! + w[1]!).toUpperCase() : (w[0]! + w[0]!).toUpperCase()
  }
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase()
}

function initialCircleClass(name: string): string {
  let n = 0
  for (let i = 0; i < name.length; i++) {
    n = (n + name.charCodeAt(i) * (i + 1)) % 997
  }
  return INITIAL_BG_CLASSES[n % INITIAL_BG_CLASSES.length]!
}

export default function TeamCard({
  slug,
  name,
  role,
  photo,
  linkedIn,
  layout = 'default',
}: TeamCardProps) {
  const [failedPhotoSrc, setFailedPhotoSrc] = useState<string | null>(null)
  const photoFailed = Boolean(photo && failedPhotoSrc === photo)
  const showPhoto = Boolean(photo && !photoFailed)

  const initials = initialsFromName(name)
  const circleBg = initialCircleClass(name)
  const arrowSrc = layout === 'marketing' ? TEAM_ARROW_LIGHT : TEAM_ARROW_DARK

  if (layout === 'marketing') {
    return (
      <div className="min-w-0">
        <Link to={`/team/${slug}`} className="team_item w-inline-block">
          <div className="team_photo">
            {showPhoto ? (
              <img
                src={photo}
                alt={name}
                loading="lazy"
                width={405}
                height={342}
                className="image-fit-cover"
                onError={() => {
                  if (photo) setFailedPhotoSrc(photo)
                }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#0a2544]">
                <span
                  className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-full text2 is-size-2-25 is-weight-700 is-style-allcaps text-color-white ${circleBg}`}
                  aria-hidden
                >
                  {initials}
                </span>
              </div>
            )}
          </div>
          <div className="padding-bottom padding-medium" />
          <div className="team_bio">
            <div className="div">
              <p className="text1 is-size-1-75 is-color-white is-team-name">{name}</p>
              <p className="text-color-white">{role}</p>
            </div>
            <img
              src={arrowSrc}
              loading="lazy"
              alt=""
              className="team_bio-icon"
              width={24}
              height={24}
            />
          </div>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-w-0">
      <Link to={`/team/${slug}`} className="team_item w-inline-block">
        <div className="team_photo">
          {showPhoto ? (
            <img
              src={photo}
              alt={name}
              loading="lazy"
              width={405}
              height={342}
              className="image-fit-cover"
              onError={() => {
                if (photo) setFailedPhotoSrc(photo)
              }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-sorin-menu-bg">
              <span
                className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-full text2 is-size-2-25 is-weight-700 is-style-allcaps text-color-white ${circleBg}`}
                aria-hidden
              >
                {initials}
              </span>
            </div>
          )}
        </div>
        <div className="padding-bottom padding-medium" />

        <div className="team_bio">
          <div className="div">
            <p className="text1 is-size-1-75 is-team-name">{name}</p>
            <p>{role}</p>
          </div>
          <img
            src={arrowSrc}
            loading="lazy"
            alt=""
            className="team_bio-icon"
            width={24}
            height={24}
          />
        </div>
      </Link>

      {linkedIn ? (
        <div className="padding-top padding-small">
          <a
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text1 is-size-0-875 is-style-link text-color-blue hover:opacity-80"
          >
            LinkedIn
          </a>
        </div>
      ) : null}
    </div>
  )
}
