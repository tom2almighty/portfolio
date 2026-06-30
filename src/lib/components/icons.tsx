'use client'

import { brandIcons, lucideMap } from 'virtual:portfolio-icons'
import { ExternalLink } from 'lucide-react'
import type { CSSProperties } from 'react'

export interface BrandIconData {
  path: string
  hex: string
  title: string
}

/** Look up brand data (path + hex) by simple-icons slug */
export function getBrandData(name: string): BrandIconData | undefined {
  return brandIcons[name]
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
