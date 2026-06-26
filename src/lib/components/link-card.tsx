'use client'

import { type ExternalLink } from '@/config/profile'
import { Icon, getBrandData } from '@/lib/components/icons'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useState } from 'react'

interface LinkCardProps {
  link: ExternalLink
  index: number
}

const BRAND_CACHE = new Map<string, string>()

function resolveAccent(link: ExternalLink): string {
  if (BRAND_CACHE.has(link.icon)) return BRAND_CACHE.get(link.icon)!
  const brand = getBrandData(link.icon)
  const hex = brand ? `#${brand.hex}` : '#6366f1'
  BRAND_CACHE.set(link.icon, hex)
  return hex
}

export function LinkCard({ link, index }: LinkCardProps) {
  const accent = resolveAccent(link)

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      className="group flex items-center gap-3.5 rounded-xl border border-portfolio-border/40 bg-portfolio-card/70 px-3.5 py-3 shadow-sm transition-colors duration-200 hover:border-portfolio-border/80 hover:shadow-md"
    >
      {/* ── Icon ─────────────────────────────────────────── */}
      <div
        className="flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
        style={{
          backgroundColor: `color-mix(in srgb, ${accent} 10%, transparent)`,
          color: accent,
        }}
      >
        <Icon name={link.icon} size={16} />
      </div>

      {/* ── Content ─────────────────────────────────────── */}
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-medium truncate transition-colors duration-200 group-hover:text-portfolio-foreground"
          style={{ color: `color-mix(in srgb, ${accent} 65%, var(--color-portfolio-foreground))` }}
        >
          {link.label}
        </p>
        {link.description && (
          <p className="text-xs text-portfolio-muted mt-0.5 truncate leading-relaxed">
            {link.description}
          </p>
        )}
      </div>

      {/* ── Arrow ───────────────────────────────────────── */}
      <div className="shrink-0 text-portfolio-muted-2 transition-all duration-200 group-hover:text-portfolio-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight size={13} />
      </div>
    </motion.a>
  )
}

// ─── "View all" panel ──────────────────────────────────────────────

interface LinkGridProps {
  links: ExternalLink[]
}

export function LinkGrid({ links }: LinkGridProps) {
  const [panelOpen, setPanelOpen] = useState(false)

  if (links.length === 0) return null

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.2em] text-portfolio-muted font-medium">
          Links
        </span>
        {links.length > 0 && (
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="group flex items-center gap-1 text-[11px] font-medium text-portfolio-muted/70 transition-colors duration-200 hover:text-portfolio-accent"
          >
            <span>View all ({links.length})</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </button>
        )}
      </div>

      {/* Visible cards — first 3 */}
      <div className="flex flex-col gap-1.5 mt-2">
        {links.slice(0, 3).map((link, index) => (
          <LinkCard key={link.url + (link.label)} link={link} index={index} />
        ))}
      </div>

      {/* ── Overlay panel ────────────────────────────────── */}
      <AnimatePresence>
        {panelOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
              onClick={() => setPanelOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-2xl border border-portfolio-border/20 bg-portfolio-card shadow-2xl"
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="h-1 w-10 rounded-full bg-portfolio-muted-2/50" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-portfolio-muted font-medium">
                    Links
                  </span>
                  <p className="text-sm font-semibold text-portfolio-foreground mt-0.5">
                    All {links.length} links
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="flex size-8 items-center justify-center rounded-full text-portfolio-muted transition-colors duration-200 hover:bg-portfolio-border/30 hover:text-portfolio-foreground"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Divider */}
              <div className="mx-5 h-px bg-portfolio-border/30" />

              {/* Scrollable list */}
              <div className="max-h-[60vh] overflow-y-auto px-5 py-4 space-y-1.5 overscroll-contain">
                {links.map((link, index) => (
                  <motion.a
                    key={link.url + (link.label)}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    whileHover={{ x: 2 }}
                    className="group flex items-center gap-3.5 rounded-xl border border-transparent px-3.5 py-3 transition-all duration-200 hover:border-portfolio-border/30 hover:bg-portfolio-bg/50"
                  >
                    <div
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${resolveAccent(link)} 10%, transparent)`,
                        color: resolveAccent(link),
                      }}
                    >
                      <Icon name={link.icon} size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-portfolio-foreground truncate">
                        {link.label}
                      </p>
                      {link.description && (
                        <p className="text-xs text-portfolio-muted mt-0.5 truncate">
                          {link.description}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight size={13} className="shrink-0 text-portfolio-muted-2 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                  </motion.a>
                ))}
              </div>

              {/* Bottom safe area */}
              <div className="h-4" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
