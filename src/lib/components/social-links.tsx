'use client'

import type { SocialLink } from '@/config/profile'
import { Icon, getBrandData } from '@/lib/components/icons'
import { motion } from 'framer-motion'

interface SocialLinksProps {
  socials: SocialLink[]
}

/**
 * Convert a hex colour to an rgba string.
 */
function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '')
  const r = Number.parseInt(clean.slice(0, 2), 16)
  const g = Number.parseInt(clean.slice(2, 4), 16)
  const b = Number.parseInt(clean.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function SocialLinks({ socials }: SocialLinksProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="flex flex-col items-center gap-3"
    >
      {/* Label */}
      <span className="text-[10px] uppercase tracking-[0.2em] text-portfolio-muted font-medium">
        Connect
      </span>

      {/* Social buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {socials.map((social, index) => {
          const brand = getBrandData(social.icon)
          const accent = brand ? `#${brand.hex}` : '#6366f1'

          return (
            <motion.a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-2 rounded-xl border px-3 py-2 text-portfolio-muted shadow-sm transition-all duration-200"
              style={{
                borderColor: `color-mix(in srgb, ${accent} 15%, var(--color-portfolio-border))`,
                backgroundColor: `color-mix(in srgb, ${accent} 4%, transparent)`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = `color-mix(in srgb, ${accent} 40%, transparent)`
                el.style.backgroundColor = hexToRgba(accent, 0.08)
                el.style.color = accent
                el.style.boxShadow = `0 4px 12px ${hexToRgba(accent, 0.12)}`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = `color-mix(in srgb, ${accent} 15%, var(--color-portfolio-border))`
                el.style.backgroundColor = `color-mix(in srgb, ${accent} 4%, transparent)`
                el.style.color = ''
                el.style.boxShadow = ''
              }}
            >
              <Icon name={social.icon} size={16} />
              <span className="text-xs font-medium">{social.label}</span>
            </motion.a>
          )
        })}
      </div>
    </motion.div>
  )
}
