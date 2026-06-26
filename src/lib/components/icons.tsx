'use client'

import {
  siGithub,
  siX,
  siBluesky,
  siYoutube,
  siHashnode,
  siDribbble,
  siLighthouse,
  siMaildotru,
  siOpensourceinitiative,
  siBilibili,
  siHugo,
  siQq,
  siWechat,
} from 'simple-icons'
import { Globe, LayoutDashboard, BookOpen, ExternalLink, type LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'

// ─── Brand icon registry ──────────────────────────────
// Add new icons here — one line per icon is all you need.
// The slug is what you write in profile.ts `icon` field.

export interface BrandIconData {
  path: string
  hex: string
  title: string
}

const BRAND_ENTRIES = [
  ['github', siGithub],
  ['x', siX],
  ['bluesky', siBluesky],
  ['youtube', siYoutube],
  ['hashnode', siHashnode],
  ['dribbble', siDribbble],
  ['lighthouse', siLighthouse],
  ['maildotru', siMaildotru],
  ['opensourceinitiative', siOpensourceinitiative],
  ['bilibili', siBilibili],
  ['hugo', siHugo],
  ['qq', siQq],
  ['wechat', siWechat],
] as const

const brandIcons: Record<string, BrandIconData> = {}
for (const [slug, icon] of BRAND_ENTRIES) {
  brandIcons[slug] = { path: icon.path, hex: icon.hex, title: icon.title }
}

/** Look up brand data (path + hex) by simple-icons slug */
export function getBrandData(name: string): BrandIconData | undefined {
  return brandIcons[name]
}

// ─── Lucide generic icons ────────────────────────────

const lucideMap: Record<string, LucideIcon> = {
  globe: Globe,
  'layout-dashboard': LayoutDashboard,
  'book-open': BookOpen,
  'external-link': ExternalLink,
}

// ─── Shared props ────────────────────────────────────

interface DynamicIconProps {
  name: string
  size?: number
  className?: string
  style?: CSSProperties
}

/**
 * Renders an icon by name.
 * - Brand icons → inline SVG from simple-icons
 * - Generic icons → lucide-react
 */
export function Icon({ name, size = 20, className, style }: DynamicIconProps) {
  const brand = brandIcons[name]
  if (brand) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={style}
      >
        <path d={brand.path} />
      </svg>
    )
  }

  const LucideIcon = lucideMap[name] ?? ExternalLink
  return <LucideIcon size={size} className={className} style={style} />
}
