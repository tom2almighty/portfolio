import data from './profile.json'

export interface SocialLink {
  label: string
  url: string
  /** simple-icons slug, e.g. "github", "x", "bluesky" */
  icon: string
}

export interface ExternalLink {
  label: string
  url: string
  description?: string
  /** simple-icons slug or lucide icon name */
  icon: string
}

export interface ProfileConfig {
  avatarUrl: string
  name: string
  tagline: string
  bio: string
  location?: string
  links: ExternalLink[]
  socials: SocialLink[]
}

export default data as ProfileConfig
